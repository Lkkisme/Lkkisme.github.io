"use strict";
/* Clean embeddable controller for Kangkai Liang's DropletOptics WebGL2 ray tracer.
 * Removes redundant floating title pills and recomposes the default macro camera
 * so the sessile droplet, contact line, and PenTile OLED subpixel grid fill the frame. */
function mountDropletStage(canvas, opts) {
  if (!canvas || typeof DropletOptics === "undefined") return null;
  const DEG = Math.PI / 180;
  const TAN_HALF_FOV = Math.tan(8 * DEG);
  const HOME_DIST = (opts && opts.homeDist) || 17.5;
  const HOME_TARGET = (opts && opts.homeTarget) || [0, 0, 0.72];
  const REF_POLAR = ((opts && opts.initThetaDeg) || 62) * DEG;
  const REF_AZIMUTH = ((opts && opts.initPhiDeg) || -66) * DEG;
  const MAX_POLAR = 86 * DEG;
  const RESOLVE_LINES = 82;
  const EXPOSURE_TARGET = 0.477;
  const UNIFORMS = [
    "uResolution", "uCamPos", "uCamRight", "uCamUp", "uCamFwd",
    "uTanHalfFov", "uPixelConeRad", "uLensBlur", "uExposure", "uAmbient", "uDarkMode",
    "uDrop", "uPixel", "uMicrocavityLUT", "uSamples"
  ];

  const state = Object.assign({}, DropletOptics.DEFAULT_STATE, {
    ambientStrength: (opts && opts.ambientStrength !== undefined) ? opts.ambientStrength : 1.05,
  });
  let exposureScale = (opts && opts.exposureScale !== undefined) ? opts.exposureScale : 1.0;
  let darkMode = Boolean(opts && opts.darkMode);
  const cam = {
    theta: REF_POLAR,
    phi: REF_AZIMUTH,
    dist: HOME_DIST,
    target: HOME_TARGET.slice(),
  };

  let gl = null, uni = null, lut = DropletOptics.buildMicrocavityLUT(state);
  let raf = 0, fastFrame = false, refineTimer = 0;
  let dragging = false, lastX = 0, lastY = 0;
  let animRaf = 0;
  let hoverTiltPhi = 0, hoverTiltTheta = 0, basePhi = REF_AZIMUTH, baseTheta = REF_POLAR;
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const axpy = (a, s, b) => [a[0] + s * b[0], a[1] + s * b[1], a[2] + s * b[2]];
  const basis = () => {
    const st = Math.sin(cam.theta), ct = Math.cos(cam.theta);
    const sp = Math.sin(cam.phi), cp = Math.cos(cam.phi);
    return {
      pos: axpy(cam.target, cam.dist, [st * cp, st * sp, ct]),
      fwd: [-st * cp, -st * sp, -ct],
      right: [-sp, cp, 0],
      up: [-ct * cp, -ct * sp, st],
    };
  };
  const apertureWidthUm = () => state.pixelPitchUm * (2 * Math.SQRT2 * 0.108);
  const dryLumAt = (polarRad) => {
    const p = Math.min(polarRad, 84 * DEG);
    const dir = [0, Math.sin(p), -Math.cos(p)];
    const t = DropletOptics.traceDropletRayCPU(
      axpy([6, 0, 0], -10, dir), dir,
      Object.assign({}, state, { ambientStrength: 0, subpixelGrid: false }),
      lut
    );
    return DropletOptics.luminance(t.linearRGB);
  };
  const exposure = () => EXPOSURE_TARGET / Math.max(dryLumAt(Math.min(cam.theta, REF_POLAR)), 1e-4);

  const initGL = () => {
    gl = canvas.getContext("webgl2", {
      antialias: false, alpha: false, depth: false, stencil: false,
      powerPreference: "high-performance", preserveDrawingBuffer: true
    });
    if (!gl) return false;
    const prog = gl.createProgram();
    for (const [type, src] of [
      [gl.VERTEX_SHADER, DropletOptics.GLSL_VERT],
      [gl.FRAGMENT_SHADER, DropletOptics.GLSL_FRAG]
    ]) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    gl.bindVertexArray(gl.createVertexArray());
    uni = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(prog, n)]));
    return true;
  };

  const draw = (samples) => {
    if (!gl || !uni || gl.isContextLost()) return;
    const b = basis(), g = DropletOptics.dropletGeometry(state);
    const w = canvas.width, h = canvas.height;
    if (w < 2 || h < 2) return;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uni.uResolution, w, h);
    gl.uniform3fv(uni.uCamPos, b.pos);
    gl.uniform3fv(uni.uCamRight, b.right);
    gl.uniform3fv(uni.uCamUp, b.up);
    gl.uniform3fv(uni.uCamFwd, b.fwd);
    gl.uniform1f(uni.uTanHalfFov, TAN_HALF_FOV);
    gl.uniform1f(uni.uPixelConeRad, TAN_HALF_FOV / Math.min(w, h));
    gl.uniform1f(uni.uLensBlur, Math.max(1, Math.min(w, h) / RESOLVE_LINES));
    gl.uniform1f(uni.uExposure, exposure() * exposureScale);
    gl.uniform1f(uni.uAmbient, state.ambientStrength);
    if (uni.uDarkMode) gl.uniform1f(uni.uDarkMode, darkMode ? 1.0 : 0.0);
    gl.uniform4f(uni.uDrop, g.a, g.R, g.C[2], state.glassThicknessMm);
    gl.uniform4f(uni.uPixel, state.pdlDepthUm, apertureWidthUm(), state.pixelPitchUm, state.subpixelGrid ? 1 : 0);
    gl.uniform3fv(uni.uMicrocavityLUT, lut);
    gl.uniform1i(uni.uSamples, samples);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const render = (fast) => {
    fastFrame = Boolean(fast);
    if (refineTimer) { clearTimeout(refineTimer); refineTimer = 0; }
    if (!raf) {
      raf = requestAnimationFrame(() => {
        raf = 0;
        draw(fastFrame ? 1 : 4);
        if (fastFrame) refineTimer = setTimeout(() => { fastFrame = false; render(false); }, 110);
      });
    }
  };

  const notifyAngle = () => {
    if (opts && typeof opts.onAngleChange === "function") {
      opts.onAngleChange(cam.theta / DEG);
    }
  };

  const stopAnim = () => {
    if (animRaf) { cancelAnimationFrame(animRaf); animRaf = 0; }
  };

  const animateCameraTo = (goal, durationMs) => {
    stopAnim();
    if (prefersReduced || durationMs <= 0) {
      cam.theta = goal.theta;
      cam.phi = goal.phi;
      cam.dist = goal.dist;
      cam.target = goal.target.slice();
      baseTheta = cam.theta;
      basePhi = cam.phi;
      notifyAngle();
      draw(4);
      return;
    }
    const start = {
      theta: cam.theta,
      phi: cam.phi,
      dist: cam.dist,
      target: cam.target.slice(),
    };
    const t0 = performance.now();
    const step = (now) => {
      const u = clamp((now - t0) / durationMs, 0, 1);
      // Critically damped quintic ease-out (motorized optical goniometer feel)
      const e = 1 - Math.pow(1 - u, 5);
      cam.theta = start.theta + (goal.theta - start.theta) * e;
      cam.phi = start.phi + (goal.phi - start.phi) * e;
      cam.dist = start.dist + (goal.dist - start.dist) * e;
      cam.target[0] = start.target[0] + (goal.target[0] - start.target[0]) * e;
      cam.target[1] = start.target[1] + (goal.target[1] - start.target[1]) * e;
      cam.target[2] = start.target[2] + (goal.target[2] - start.target[2]) * e;
      baseTheta = cam.theta;
      basePhi = cam.phi;
      notifyAngle();
      if (u < 1) {
        draw(1);
        animRaf = requestAnimationFrame(step);
      } else {
        animRaf = 0;
        draw(4);
      }
    };
    animRaf = requestAnimationFrame(step);
  };

  canvas.addEventListener("pointerdown", (e) => {
    stopAnim();
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
  });
  canvas.addEventListener("pointermove", (e) => {
    if (dragging) {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      cam.theta = clamp(cam.theta - dy * 0.006, 0.01, MAX_POLAR);
      cam.phi -= dx * 0.006;
      baseTheta = cam.theta;
      basePhi = cam.phi;
      notifyAngle();
      render(true);
      return;
    }
    if (!prefersReduced && !animRaf) {
      const r = canvas.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const nx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1);
        const ny = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
        hoverTiltPhi = -nx * 3.0 * DEG;
        hoverTiltTheta = -ny * 1.6 * DEG;
        cam.phi = basePhi + hoverTiltPhi;
        cam.theta = clamp(baseTheta + hoverTiltTheta, 0.01, MAX_POLAR);
        render(true);
      }
    }
  });
  canvas.addEventListener("pointerleave", () => {
    if (dragging || prefersReduced || animRaf) return;
    if (Math.abs(hoverTiltPhi) > 1e-4 || Math.abs(hoverTiltTheta) > 1e-4) {
      hoverTiltPhi = 0; hoverTiltTheta = 0;
      animateCameraTo({ theta: baseTheta, phi: basePhi, dist: cam.dist, target: cam.target }, 320);
    }
  });
  const endDrag = () => { dragging = false; canvas.style.cursor = "grab"; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(2, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(2, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
    }
    render(false);
  };

  if (!initGL()) return null;
  new ResizeObserver(resize).observe(canvas);
  resize();
  // Pause WebGL refinement / animations cleanly when scrolled offscreen
  if (typeof IntersectionObserver !== "undefined") {
    const visIo = new IntersectionObserver((entries) => {
      if (entries[0] && !entries[0].isIntersecting) stopAnim();
    }, { threshold: 0.02 });
    visIo.observe(canvas);
  }
  // Single-play quiet arrival settle (0.00s already painted at near-home angle, smoothly settles 5 deg into 63 deg and locks 4x AA)
  if (!prefersReduced && !(opts && opts.noIntroGlide)) {
    cam.theta = clamp(REF_POLAR - 5.0 * DEG, 0.01, MAX_POLAR);
    cam.phi = REF_AZIMUTH - 6.0 * DEG;
    notifyAngle();
    draw(4);
    animateCameraTo({ theta: REF_POLAR, phi: REF_AZIMUTH, dist: HOME_DIST, target: HOME_TARGET }, 1050);
  } else {
    notifyAngle();
    draw(4);
  }

  return {
    setAngleDeg(deg, instant) {
      const targetTheta = clamp(deg * DEG, 0.01, MAX_POLAR);
      // Automatically ease camera back at steeper top-down angles so the circular droplet silhouette keeps museum headroom & base clearance
      const scale = deg <= 15 ? 1.32 : (deg <= 45 ? 1.28 : 1.0);
      const targetDist = HOME_DIST * scale;
      const targetCenter = deg <= 45 ? [0, 0, 0.24] : HOME_TARGET.slice();
      animateCameraTo(
        { theta: targetTheta, phi: basePhi, dist: targetDist, target: targetCenter },
        instant ? 0 : 540
      );
    },
    setMacroSubpixels() {
      const g = DropletOptics.dropletGeometry(state);
      const s = 0.42 * g.a, ca = Math.cos(REF_AZIMUTH), sa = Math.sin(REF_AZIMUTH);
      cam.theta = REF_POLAR;
      cam.phi = REF_AZIMUTH;
      cam.dist = 5.4;
      cam.target = [-s * ca, -s * sa, g.C[2] + Math.sqrt(g.R * g.R - s * s)];
      notifyAngle();
      draw(4);
    },
    setMode(mode) {
      state.cavityMode = mode;
      lut = DropletOptics.buildMicrocavityLUT(state);
      draw(4);
    },
    setThemeLighting(dark) {
      darkMode = Boolean(dark);
      state.ambientStrength = dark ? 0.32 : 1.12;
      exposureScale = dark ? 0.86 : 1.0;
      draw(4);
    },
    toggleSubpixels(on) {
      state.subpixelGrid = Boolean(on);
      draw(4);
    },
    setCamera(dist, thetaDeg, phiDeg, target) {
      cam.dist = dist;
      cam.theta = clamp(thetaDeg * DEG, 0.01, MAX_POLAR);
      cam.phi = phiDeg * DEG;
      if (target) cam.target = target.slice();
      notifyAngle();
      draw(4);
    },
    resize,
  };
}
