"use strict";
/* Quiet, non-distracting motion & tactile craft layer for Kangkai Liang's homepage:
 * 1. Hairline sapphire scroll progress filament inside the frosted sticky header
 * 2. Shared-element sliding pills on segmented controls & /research filter bar
 * 3. Smooth hover hairline glider across top navigation
 * 4. Subtle pointer-tracked optical glass sheen on covers & exhibition plates
 * 5. Single-play freeze animation on Basalt 2.8x benchmark bars (never loops)
 * 6. Gentle non-blocking scroll settle (never hides content at opacity: 0) */
(function () {
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initScrollProgress() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    header.appendChild(bar);

    var ticking = false;
    function update() {
      ticking = false;
      var max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      var p = max > 40 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function initSlidingGroup(container, itemSel, activeSel, gliderClass) {
    if (!container) return;
    var items = Array.prototype.slice.call(container.querySelectorAll(itemSel));
    if (!items.length) return;
    var glider = document.createElement("span");
    glider.className = gliderClass;
    glider.setAttribute("aria-hidden", "true");
    container.classList.add("has-glider");
    container.insertBefore(glider, container.firstChild);

    var glideTimer = 0;
    function positionTo(el, instant) {
      if (!el) return;
      var w = el.offsetWidth;
      var h = el.offsetHeight;
      if (w <= 0 || h <= 0) return;
      var x = el.offsetLeft;
      var y = el.offsetTop;
      if (instant || prefersReduced) {
        glider.style.transition = "none";
        glider.style.width = w + "px";
        glider.style.height = h + "px";
        glider.style.transform = "translate3d(" + x + "px, " + y + "px, 0)";
        glider.style.opacity = "0";
        container.classList.remove("is-gliding");
        void glider.offsetWidth;
        glider.style.transition = "";
        return;
      }
      if (glideTimer) { clearTimeout(glideTimer); glideTimer = 0; }
      container.classList.add("is-gliding");
      glider.style.opacity = "1";
      glider.style.width = w + "px";
      glider.style.height = h + "px";
      glider.style.transform = "translate3d(" + x + "px, " + y + "px, 0)";
      glideTimer = setTimeout(function () {
        container.classList.remove("is-gliding");
        glider.style.opacity = "0";
        glideTimer = 0;
      }, 290);
    }

    function sync(instant) {
      var active = container.querySelector(activeSel);
      positionTo(active, instant);
    }

    items.forEach(function (btn) {
      btn.addEventListener("click", function () {
        positionTo(btn, false);
      });
    });

    window.addEventListener("resize", function () { sync(true); }, { passive: true });
    window.addEventListener("kangkai-lang-change", function () { sync(true); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { sync(true); });
    }
    sync(true);
    return sync;
  }

  function initNavGlider() {
    var nav = document.querySelector(".nav-links");
    if (!nav) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
    var current = nav.querySelector('a[aria-current="page"]');
    if (!links.length || !current) return;

    var bar = document.createElement("span");
    bar.className = "nav-glider";
    bar.setAttribute("aria-hidden", "true");
    nav.classList.add("has-nav-glider");
    nav.appendChild(bar);

    function move(el, instant) {
      if (!el) return;
      var nr = nav.getBoundingClientRect();
      var er = el.getBoundingClientRect();
      if (er.width <= 0) return;
      if (instant || prefersReduced) bar.style.transition = "none";
      else bar.style.transition = "";
      bar.style.width = er.width.toFixed(1) + "px";
      bar.style.transform = "translate3d(" + (er.left - nr.left).toFixed(1) + "px, 0, 0)";
      bar.style.opacity = "1";
      if (instant) {
        void bar.offsetWidth;
        bar.style.transition = "";
      }
    }

    links.forEach(function (a) {
      a.addEventListener("mouseenter", function () { move(a, false); });
      a.addEventListener("focus", function () { move(a, false); });
    });
    nav.addEventListener("mouseleave", function () { move(current, false); });
    window.addEventListener("resize", function () { move(current, true); }, { passive: true });
    window.addEventListener("kangkai-lang-change", function () { move(current, true); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { move(current, true); });
    }
    move(current, true);
  }

  function initOpticalSheen() {
    if (prefersReduced) return;
    var surfaces = document.querySelectorAll(".cover-frame, .flagship-media, .work-frame, .paper-card-media, .sys-card-media");
    surfaces.forEach(function (el) {
      el.classList.add("optical-sheen");
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        var px = ((e.clientX - r.left) / r.width) * 100;
        var py = ((e.clientY - r.top) / r.height) * 100;
        el.style.setProperty("--mx", px.toFixed(1) + "%");
        el.style.setProperty("--my", py.toFixed(1) + "%");
      }, { passive: true });
    });
  }

  function initSinglePlayBars() {
    if (prefersReduced || typeof IntersectionObserver === "undefined") return;
    var panels = document.querySelectorAll(".bench-panel");
    if (!panels.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-animated");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.25 });
    panels.forEach(function (p) {
      var rect = p.getBoundingClientRect();
      // Only animate when user scrolls into it or on initial viewport entry without leaving blank widths
      if (rect.top < window.innerHeight * 0.95) {
        p.classList.add("is-animated");
      } else {
        p.classList.add("bench-ready");
        io.observe(p);
      }
    });
  }

  function initGentleSettle() {
    if (prefersReduced || typeof IntersectionObserver === "undefined") return;
    var targets = document.querySelectorAll(".flagship-spread, .work-card, .cover-item, .paper-card, .cuda-feature, .sys-card, .amat-card, .about-col > section");
    var vh = window.innerHeight || 900;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-settled");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    targets.forEach(function (el) {
      var r = el.getBoundingClientRect();
      // Never touch elements already inside or near the initial viewport (0.00s instant paint invariant!)
      if (r.top > vh * 0.98) {
        el.classList.add("will-settle");
        io.observe(el);
      }
    });
  }

  function initExhibitLightbox() {
    const items = document.querySelectorAll("[data-lb-src]");
    if (!items.length) return;
    const dialog = document.createElement("dialog");
    dialog.className = "exhibit-lightbox";
    dialog.setAttribute("aria-label", "Exhibit viewer");
    dialog.innerHTML = `
      <div class="lb-panel">
        <div class="lb-stage"><img class="lb-img" alt=""></div>
        <div class="lb-bar">
          <div><strong></strong><p></p></div>
          <a target="_blank" rel="noopener"></a>
          <button type="button" autofocus>Close <kbd>Esc</kbd></button>
        </div>
      </div>`;
    document.body.append(dialog);
    const image = dialog.querySelector("img");
    const link = dialog.querySelector("a");
    function openExhibit(item) {
      const data = item.dataset;
      const dark = document.documentElement.dataset.theme === "dark";
      const zh = document.documentElement.getAttribute("data-lang") === "zh";
      image.src = dark && data.lbDarkSrc ? data.lbDarkSrc : data.lbSrc;
      const innerImg = item.querySelector("img");
      image.alt = innerImg ? innerImg.alt : (data.lbTitle || "");
      dialog.querySelector("strong").textContent = (zh && data.lbTitleZh) ? data.lbTitleZh : data.lbTitle;
      dialog.querySelector("p").textContent = (zh && data.lbCaptionZh) ? data.lbCaptionZh : data.lbCaption;
      link.href = data.lbHref;
      link.textContent = (zh && data.lbLinkZh) ? data.lbLinkZh : data.lbLink;
      dialog.querySelector("button").innerHTML = (zh ? "关闭" : "Close") + " <kbd>Esc</kbd>";
      if (!dialog.open) {
        const sbw = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
        document.documentElement.style.setProperty("--lb-sbw", sbw + "px");
        dialog.showModal();
      }
    }
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    items.forEach((item) => {
      if (item.matches(".cover-item, .flagship-media, .work-frame, .paper-card-media, .sys-card-media")) {
        const frame = item.querySelector(".cover-frame") || item;
        frame.insertAdjacentHTML("beforeend", `<span class="lb-hint-ico" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
            <circle cx="6.5" cy="6.5" r="5"/><path d="M10 10l4 4M4 6.5h5M6.5 4v5"/>
          </svg></span>`);
      }
      item.setAttribute("aria-haspopup", "dialog");
      if (!item.matches("a, button")) {
        item.setAttribute("role", "button");
        item.tabIndex = 0;
        item.setAttribute("aria-label", "Enlarge: " + item.dataset.lbTitle);
        item.addEventListener("keydown", (e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          if (!e.repeat) openExhibit(item);
        });
      }
      item.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        openExhibit(item);
      });
    });
    window.addEventListener("exhibit-lightbox-demo", (e) => {
      const { index, close } = e.detail || {};
      if (close) dialog.close();
      else if (Number.isInteger(index) && items[index]) openExhibit(items[index]);
    });
  }

  function initCopyEmail() {
    var btns = document.querySelectorAll("[data-copy-email]");
    if (!btns.length) return;
    var addr = ["kaliang", "ucsd.edu"].join("@");
    async function copyText(t) {
      try {
        await navigator.clipboard.writeText(t);
        return true;
      } catch (e) {
        var ta = document.createElement("textarea");
        ta.value = t;
        ta.readOnly = true;
        ta.style.cssText = "position:fixed;left:-9999px;top:0";
        document.body.append(ta);
        try {
          ta.select();
          return document.execCommand("copy");
        } catch (err) {
          return false;
        } finally {
          ta.remove();
        }
      }
    }
    btns.forEach(function (btn) {
      var timer = 0;
      var labelEl = btn.querySelector(".email-label") || btn;
      btn.setAttribute("title", addr);
      btn.addEventListener("click", async function () {
        var ok = await copyText(addr);
        var zh = document.documentElement.getAttribute("data-lang") === "zh";
        if (btn._savedLabel === undefined) btn._savedLabel = labelEl.textContent;
        labelEl.textContent = ok ? (zh ? "已复制邮箱 ✓" : "Copied ✓") : addr;
        btn.classList.toggle("is-copied", ok);
        clearTimeout(timer);
        timer = setTimeout(function () {
          var isZhNow = document.documentElement.getAttribute("data-lang") === "zh";
          var key = labelEl.getAttribute("data-i18n");
          if (key && window.__KANGKAI_I18N_LABEL__) {
            labelEl.textContent = window.__KANGKAI_I18N_LABEL__(labelEl, isZhNow);
          } else {
            labelEl.textContent = btn._savedLabel;
          }
          btn.classList.remove("is-copied");
        }, 1800);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initScrollProgress();
    initNavGlider();
    document.querySelectorAll(".seg-group").forEach(function (g) {
      initSlidingGroup(g, ".ctl-btn", ".ctl-btn.active", "seg-glider");
    });
    var filterBar = document.querySelector(".filter-bar");
    if (filterBar) {
      initSlidingGroup(filterBar, ".filter-btn", ".filter-btn.active", "filter-glider");
    }
    initExhibitLightbox();
    initCopyEmail();
    initOpticalSheen();
    initSinglePlayBars();
    initGentleSettle();
  });
})();
