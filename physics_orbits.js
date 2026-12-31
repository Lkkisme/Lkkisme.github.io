"use strict";
/* Real-time RK4 Physics Canvas for Kangkai Liang's Homepage:
 * 1. Classical 3-Body Figure-8 Choreography (Moore 1993 / Chenciner-Montgomery 2000)
 * 2. Classical 3-Body Moth I Periodic Orbit (Suvakov-Dmitrasinovic, PRL 110, 114301, 2013, I.B.1)
 * 3. Black-Hole Chaotic Geodesic Divergence (EPJC 80, 745 (2020) / Chin. Phys. C 45, 023115 (2021))
 * Zero external dependencies, theme-aware Light/Dark palettes, offscreen IntersectionObserver pause,
 * prefers-reduced-motion static portrait mode, click-to-perturb interaction. */
(function () {
  function mountOrbitStage(canvas, opts) {
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onModeChange = opts && typeof opts.onModeChange === "function" ? opts.onModeChange : null;

    let mode = (opts && opts.initialMode) || "figure8";
    let visible = true;
    let raf = 0;
    let lastTs = 0;
    let perturbed = false;

    let bodies = [];
    let trails = [];
    let bhParticles = [];
    let bhTrails = [];
    let simTime = 0;

    const MOTH_PERIOD = 14.893911316958;

    function isDark() {
      return document.documentElement.getAttribute("data-theme") === "dark";
    }

    function isZh() {
      return document.documentElement.getAttribute("data-lang") === "zh";
    }

    function palette() {
      if (isDark()) {
        return {
          bg0: "#080f1d",
          bg1: "#0d1629",
          grid: "rgba(148, 179, 224, 0.08)",
          ring: "rgba(124, 174, 255, 0.28)",
          horizon: "#03050a",
          horizonGlow: "rgba(56, 189, 248, 0.40)",
          bodies: ["#60a5fa", "#38bdf8", "#f59e0b"],
          bhPair: ["#38bdf8", "#fb923c"],
          label: "rgba(203, 213, 225, 0.82)",
          labelMuted: "rgba(148, 163, 184, 0.70)"
        };
      }
      return {
        bg0: "#f7faff",
        bg1: "#eaf1fd",
        grid: "rgba(15, 34, 68, 0.115)",
        ring: "rgba(24, 73, 198, 0.34)",
        horizon: "#0a101d",
        horizonGlow: "rgba(24, 73, 198, 0.34)",
        bodies: ["#163fb5", "#0369a1", "#c2410c"],
        bhPair: ["#163fb5", "#c2410c"],
        label: "rgba(30, 41, 59, 0.84)",
        labelMuted: "rgba(71, 85, 105, 0.72)"
      };
    }

    function makeFigure8State() {
      const vx3 = -0.93240737, vy3 = -0.86473146;
      return [
        { x: 0.97000436, y: -0.24308753, vx: -vx3 / 2, vy: -vy3 / 2 },
        { x: -0.97000436, y: 0.24308753, vx: -vx3 / 2, vy: -vy3 / 2 },
        { x: 0.0, y: 0.0, vx: vx3, vy: vy3 }
      ];
    }

    function makeMothState() {
      // Exact published Suvakov & Dmitrasinovic (PRL 2013) Moth I (I.B.1)
      const vx = 0.46444523739896, vy = 0.39605997340392;
      return [
        { x: -1.0, y: 0.0, vx: vx, vy: vy },
        { x: 1.0, y: 0.0, vx: vx, vy: vy },
        { x: 0.0, y: 0.0, vx: -2 * vx, vy: -2 * vy }
      ];
    }

    function initMode(m) {
      mode = m;
      perturbed = false;
      simTime = 0;
      if (mode === "figure8") {
        bodies = makeFigure8State();
        trails = [[], [], []];
        // Pre-warm ~2.25 time units (~35% of T per body -> 3 bodies draw the complete luminous lemniscate on frame 0)
        for (let i = 0; i < 225; i++) stepThreeBody(0.01);
      } else if (mode === "moth") {
        bodies = makeMothState();
        trails = [[], [], []];
        for (let i = 0; i < 280; i++) stepThreeBody(0.014);
      } else {
        // Strictly conservative Paczynski-Wiita + quadrupolar relativistic Hamiltonian
        // Two initially adjacent trajectories (dr = 0.015) stay bounded forever while diverging chaotically
        bhParticles = [
          { x: 2.45, y: 0.0, vx: 0.0, vy: 0.60 },
          { x: 2.465, y: 0.0, vx: 0.0, vy: 0.60 }
        ];
        bhTrails = [[], []];
        for (let i = 0; i < 950; i++) stepBlackHole(0.016);
      }
      if (onModeChange) onModeChange(mode, perturbed);
      draw();
    }

    function threeBodyAcc(state) {
      const eps2 = 1e-8;
      const ax = [0, 0, 0], ay = [0, 0, 0];
      let minR2 = 1e9;
      for (let i = 0; i < 3; i++) {
        for (let j = i + 1; j < 3; j++) {
          const dx = state[j].x - state[i].x;
          const dy = state[j].y - state[i].y;
          const r2 = dx * dx + dy * dy + eps2;
          if (r2 < minR2) minR2 = r2;
          const invR3 = 1.0 / (r2 * Math.sqrt(r2));
          ax[i] += dx * invR3;
          ay[i] += dy * invR3;
          ax[j] -= dx * invR3;
          ay[j] -= dy * invR3;
        }
      }
      return { ax, ay, minR: Math.sqrt(minR2) };
    }

    function rk4ThreeBody(s0, dt) {
      const a1 = threeBodyAcc(s0);
      const s1 = s0.map((b, i) => ({
        x: b.x + 0.5 * dt * b.vx, y: b.y + 0.5 * dt * b.vy,
        vx: b.vx + 0.5 * dt * a1.ax[i], vy: b.vy + 0.5 * dt * a1.ay[i]
      }));
      const a2 = threeBodyAcc(s1);
      const s2 = s0.map((b, i) => ({
        x: b.x + 0.5 * dt * s1[i].vx, y: b.y + 0.5 * dt * s1[i].vy,
        vx: b.vx + 0.5 * dt * a2.ax[i], vy: b.vy + 0.5 * dt * a2.ay[i]
      }));
      const a3 = threeBodyAcc(s2);
      const s3 = s0.map((b, i) => ({
        x: b.x + dt * s2[i].vx, y: b.y + dt * s2[i].vy,
        vx: b.vx + dt * a3.ax[i], vy: b.vy + dt * a3.ay[i]
      }));
      const a4 = threeBodyAcc(s3);
      return s0.map((b, i) => ({
        x: b.x + (dt / 6) * (b.vx + 2 * s1[i].vx + 2 * s2[i].vx + s3[i].vx),
        y: b.y + (dt / 6) * (b.vy + 2 * s1[i].vy + 2 * s2[i].vy + s3[i].vy),
        vx: b.vx + (dt / 6) * (a1.ax[i] + 2 * a2.ax[i] + 2 * a3.ax[i] + a4.ax[i]),
        vy: b.vy + (dt / 6) * (a1.ay[i] + 2 * a2.ay[i] + 2 * a3.ay[i] + a4.ay[i])
      }));
    }

    function stepThreeBody(totalDt) {
      let rem = totalDt;
      let guard = 0;
      while (rem > 1e-9 && guard < 24) {
        guard++;
        const { minR } = threeBodyAcc(bodies);
        const maxSafe = Math.max(0.0004, 0.018 * minR * Math.sqrt(minR));
        let dt = Math.min(rem, 0.0045, maxSafe);
        if (mode === "moth" && !perturbed && simTime + dt >= MOTH_PERIOD) {
          dt = Math.max(0, MOTH_PERIOD - simTime);
          if (dt > 1e-9) bodies = rk4ThreeBody(bodies, dt);
          // Re-anchor exactly at T = 14.893911 so unstable periodic Moth I stays exact forever until clicked
          bodies = makeMothState();
          simTime = 0;
          rem -= dt;
          continue;
        }
        bodies = rk4ThreeBody(bodies, dt);
        simTime += dt;
        rem -= dt;
      }

      const maxLen = mode === "moth" ? 280 : 215;
      for (let i = 0; i < 3; i++) {
        trails[i].push([bodies[i].x, bodies[i].y]);
        if (trails[i].length > maxLen) trails[i].shift();
      }

      if (perturbed) {
        let maxR = 0;
        for (let i = 0; i < 3; i++) {
          maxR = Math.max(maxR, Math.hypot(bodies[i].x, bodies[i].y));
        }
        if (maxR > 4.2) initMode(mode);
      }
    }

    function bhAcc(p) {
      // Strictly conservative Hamiltonian:
      // H = p^2/2 - 1/(r - rs) + eps * (x^2 - y^2) / (1 + 0.18*r^2)^2
      const r2 = p.x * p.x + p.y * p.y;
      const r = Math.sqrt(r2);
      const rs = 0.45;
      const denom = Math.max(0.18, r - rs);
      const f0 = -1.0 / (denom * denom * r);
      const eps = 0.08;
      const D = 1.0 + 0.18 * r2;
      const D2 = D * D;
      const D3 = D2 * D;
      const diff = p.x * p.x - p.y * p.y;
      const ax1 = -eps * (2.0 * p.x / D2 - 0.72 * p.x * diff / D3);
      const ay1 = -eps * (-2.0 * p.y / D2 - 0.72 * p.y * diff / D3);
      return { ax: f0 * p.x + ax1, ay: f0 * p.y + ay1 };
    }

    function stepBlackHole(dt) {
      for (let i = 0; i < 2; i++) {
        const p = bhParticles[i];
        const a1 = bhAcc(p);
        const p1 = { x: p.x + 0.5 * dt * p.vx, y: p.y + 0.5 * dt * p.vy, vx: p.vx + 0.5 * dt * a1.ax, vy: p.vy + 0.5 * dt * a1.ay };
        const a2 = bhAcc(p1);
        const p2 = { x: p.x + 0.5 * dt * p1.vx, y: p.y + 0.5 * dt * p1.vy, vx: p.vx + 0.5 * dt * a2.ax, vy: p.vy + 0.5 * dt * a2.ay };
        const a3 = bhAcc(p2);
        const p3 = { x: p.x + dt * p2.vx, y: p.y + dt * p2.vy, vx: p.vx + dt * a3.ax, vy: p.vy + dt * a3.ay };
        const a4 = bhAcc(p3);

        bhParticles[i] = {
          x: p.x + (dt / 6) * (p.vx + 2 * p1.vx + 2 * p2.vx + p3.vx),
          y: p.y + (dt / 6) * (p.vy + 2 * p1.vy + 2 * p2.vy + p3.vy),
          vx: p.vx + (dt / 6) * (a1.ax + 2 * a2.ax + 2 * a3.ax + a4.ax),
          vy: p.vy + (dt / 6) * (a1.ay + 2 * a2.ay + 2 * a3.ay + a4.ay)
        };
        const r = Math.hypot(bhParticles[i].x, bhParticles[i].y);
        if (r < 0.56 || r > 4.4) {
          initMode("blackhole");
          return;
        }
        bhTrails[i].push([bhParticles[i].x, bhParticles[i].y]);
        if (bhTrails[i].length > 480) bhTrails[i].shift();
      }
      simTime += dt;
    }

    function draw() {
      const w = canvas.width, h = canvas.height;
      if (w < 4 || h < 4) return;
      if (mode === "blackhole" && bhParticles.length < 2) return;
      if (mode !== "blackhole" && bodies.length < 3) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pal = palette();

      ctx.save();
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
      grad.addColorStop(0, pal.bg0);
      grad.addColorStop(1, pal.bg1);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5, cy = h * 0.50;
      let scale;
      if (mode === "blackhole") {
        scale = Math.min(w, h) * 0.16;
      } else if (mode === "moth") {
        scale = Math.min(w * 0.31, h * 0.32);
      } else {
        // Figure-8 spans x in [-1.08, 1.08], y in [-0.36, 0.36] — centered cleanly clear of HUD & bottom dock
        scale = Math.min(w * 0.35, h * 0.60);
      }

      // Subtle coordinate crosshairs + concentric reference rings
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = Math.max(1, dpr * 0.8);
      ctx.beginPath();
      ctx.moveTo(0, cy); ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0); ctx.lineTo(cx, h);
      ctx.stroke();

      const ringRadii = mode === "blackhole" ? [1.1, 1.85, 2.55] : (mode === "moth" ? [0.45, 0.85, 1.2] : [0.38, 0.72, 1.08]);
      for (let k = 0; k < ringRadii.length; k++) {
        ctx.beginPath();
        ctx.arc(cx, cy, scale * ringRadii[k], 0, Math.PI * 2);
        ctx.stroke();
      }

      if (mode === "blackhole") {
        const rsPx = 0.45 * scale;
        const phPx = 0.88 * scale;
        ctx.save();
        ctx.setLineDash([4 * dpr, 4 * dpr]);
        ctx.strokeStyle = pal.ring;
        ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath();
        ctx.arc(cx, cy, phPx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        const hGlow = ctx.createRadialGradient(cx, cy, rsPx * 0.65, cx, cy, rsPx * 2.4);
        hGlow.addColorStop(0, pal.horizonGlow);
        hGlow.addColorStop(1, "transparent");
        ctx.fillStyle = hGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, rsPx * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.horizon;
        ctx.beginPath();
        ctx.arc(cx, cy, rsPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.ring;
        ctx.lineWidth = 1.3 * dpr;
        ctx.stroke();

        for (let i = 0; i < 2; i++) {
          drawTrail(bhTrails[i], pal.bhPair[i], cx, cy, scale, dpr);
        }
        for (let i = 0; i < 2; i++) {
          const p = bhParticles[i];
          drawBody(cx + p.x * scale, cy - p.y * scale, pal.bhPair[i], 4.8 * dpr);
        }
      } else {
        for (let i = 0; i < 3; i++) {
          drawTrail(trails[i], pal.bodies[i], cx, cy, scale, dpr);
        }
        for (let i = 0; i < 3; i++) {
          const b = bodies[i];
          drawBody(cx + b.x * scale, cy - b.y * scale, pal.bodies[i], 5.6 * dpr);
        }
      }

      // Sync crisp 12px HTML telemetry HUD (high contrast, zero canvas blur)
      const zh = isZh();
      const tagEl = opts && opts.tagEl ? opts.tagEl : null;
      const hintEl = opts && opts.hintEl ? opts.hintEl : null;
      if (tagEl) {
        let leftTag = "RK4 · Figure-8 (T = 6.33)";
        if (mode === "moth") leftTag = "RK4 · Moth I · PRL 2013 (T = 14.89)";
        else if (mode === "blackhole") {
          const sep = Math.hypot(bhParticles[0].x - bhParticles[1].x, bhParticles[0].y - bhParticles[1].y);
          leftTag = `RK4 · Black-Hole Chaos · Δr = ${sep.toFixed(2)} r_s`;
        }
        if (tagEl.textContent !== leftTag) tagEl.textContent = leftTag;
      }
      if (hintEl) {
        const rightTag = perturbed
          ? (zh ? "已施加扰动 · 混沌发散中" : "Perturbed · diverging")
          : (zh ? "点击画面施加扰动" : "Click to perturb");
        if (hintEl.textContent !== rightTag) hintEl.textContent = rightTag;
        hintEl.classList.toggle("is-perturbed", perturbed);
      }

      ctx.restore();
    }

    function drawTrail(tr, hex, cx, cy, scale, dpr) {
      if (!tr || tr.length < 2) return;
      const n = tr.length;
      const segs = 14;
      const chunk = Math.max(2, Math.floor(n / segs));
      const dark = isDark();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let s = 0; s < n - 1; s += chunk) {
        const end = Math.min(n - 1, s + chunk);
        const frac = end / n;
        ctx.beginPath();
        ctx.moveTo(cx + tr[s][0] * scale, cy - tr[s][1] * scale);
        for (let k = s + 1; k <= end; k++) {
          ctx.lineTo(cx + tr[k][0] * scale, cy - tr[k][1] * scale);
        }
        ctx.strokeStyle = hex;
        ctx.globalAlpha = (dark ? 0.18 : 0.34) + (dark ? 0.74 : 0.64) * frac * frac;
        ctx.lineWidth = ((dark ? 1.3 : 1.85) + (dark ? 1.95 : 2.2) * frac) * dpr;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function drawBody(x, y, hex, r) {
      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = hex;
      ctx.beginPath();
      ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(x - r * 0.28, y - r * 0.28, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(2, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw();
    }

    function tick(ts) {
      raf = 0;
      if (!visible || prefersReduced) return;
      const dtMs = lastTs ? Math.min(40, ts - lastTs) : 16.6;
      lastTs = ts;
      if (mode === "blackhole") {
        const substeps = 4;
        const dt = (dtMs / 1000) * 1.45 / substeps;
        for (let k = 0; k < substeps; k++) stepBlackHole(dt);
      } else {
        const speed = mode === "moth" ? 0.85 : 0.78;
        stepThreeBody((dtMs / 1000) * speed);
      }
      draw();
      raf = requestAnimationFrame(tick);
    }

    function start() {
      if (prefersReduced || raf || !visible) return;
      lastTs = 0;
      raf = requestAnimationFrame(tick);
    }

    function stop() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    canvas.addEventListener("click", () => {
      perturbed = true;
      if (mode === "blackhole") {
        bhParticles[1].vx += 0.055;
        bhParticles[1].vy -= 0.045;
      } else {
        bodies[2].vx += 0.048;
        bodies[2].vy -= 0.032;
      }
      if (onModeChange) onModeChange(mode, perturbed);
      if (prefersReduced) {
        for (let i = 0; i < 45; i++) {
          if (mode === "blackhole") stepBlackHole(0.02);
          else stepThreeBody(0.015);
        }
        draw();
      }
    });

    // Initialize state BEFORE sizing/drawing so ResizeObserver and first draw always have populated trajectories!
    initMode(mode);
    resize();
    new ResizeObserver(resize).observe(canvas);
    if (typeof IntersectionObserver !== "undefined") {
      const io = new IntersectionObserver((entries) => {
        visible = Boolean(entries[0] && entries[0].isIntersecting);
        if (visible) start();
        else stop();
      }, { threshold: 0.05 });
      io.observe(canvas);
    }
    window.addEventListener("kangkai-theme-change", draw);
    window.addEventListener("kangkai-lang-change", draw);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else if (visible) start();
    });
    start();

    return {
      setMode(m) {
        initMode(m);
        start();
      },
      reset() {
        initMode(mode);
        start();
      },
      redraw: draw
    };
  }

  window.mountOrbitStage = mountOrbitStage;
})();
