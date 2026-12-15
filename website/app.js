(function () {
  "use strict";

  var KEY = "veyra-theme";
  var btn = document.getElementById("themeToggle");

  function currentPref() {
    try { return localStorage.getItem(KEY) || "system"; } catch (_) { return "system"; }
  }

  function applyTheme(pref) {
    if (pref === "light" || pref === "dark") {
      document.documentElement.setAttribute("data-theme", pref);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (btn) {
      var label = pref === "light" ? "Light" : pref === "dark" ? "Dark" : "System";
      btn.textContent = "Theme: " + label;
      btn.setAttribute("aria-label", "Switch color theme, currently " + label);
    }
  }

  applyTheme(currentPref());

  if (btn) {
    btn.addEventListener("click", function () {
      var order = ["system", "light", "dark"];
      var next = order[(order.indexOf(currentPref()) + 1) % order.length];
      try { localStorage.setItem(KEY, next); } catch (_) {}
      applyTheme(next);
    });
  }

  var copyBtn = document.getElementById("copyDownloadUrl");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          copyBtn.textContent = "Link copied";
          setTimeout(function () { copyBtn.textContent = "Copy download link"; }, 1800);
        }).catch(function () {});
      }
    });
  }
})();
