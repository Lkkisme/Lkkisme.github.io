(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("kangkai-theme"); } catch (e) {}
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  }
  // Early language bootstrap (URL ?lang=zh|en overrides saved preference) for zero-FOUC bilingual paint
  var lang = null;
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q === "zh" || q === "en") {
      lang = q;
      localStorage.setItem("kangkai-lang", q);
    } else {
      lang = localStorage.getItem("kangkai-lang");
    }
  } catch (e) {}
  if (lang === "zh") {
    root.setAttribute("data-lang", "zh");
    root.setAttribute("lang", "zh-CN");
  } else {
    root.setAttribute("data-lang", "en");
  }
  var MOON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var SUN_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"/></svg>';

  function updateBtn(btn) {
    var dark = root.getAttribute("data-theme") === "dark";
    var zh = root.getAttribute("data-lang") === "zh";
    var label = zh
      ? (dark ? "切换浅色模式" : "切换深色模式")
      : (dark ? "Switch to light mode" : "Switch to dark mode");
    btn.innerHTML = dark ? SUN_SVG : MOON_SVG;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
  }
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    updateBtn(btn);
    window.addEventListener("kangkai-lang-change", function () { updateBtn(btn); });
    btn.addEventListener("click", function () {
      function applyTheme() {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("kangkai-theme", next); } catch (e) {}
        updateBtn(btn);
        window.dispatchEvent(new CustomEvent("kangkai-theme-change", { detail: { dark: next === "dark" } }));
      }
      var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced && !document.hidden && typeof document.startViewTransition === "function") {
        document.startViewTransition(applyTheme);
        return;
      }
      root.classList.add("theme-switching");
      applyTheme();
      void root.offsetHeight;
      window.requestAnimationFrame(function () {
        root.classList.remove("theme-switching");
      });
    });
  });
})();
