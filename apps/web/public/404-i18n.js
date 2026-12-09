// Localizes the static 404 fallback page when the visitor's saved UI locale or browser
// language is Chinese. External file (not inline in 404.html) so the Content-Security-Policy
// can keep blocking inline scripts.
(function () {
  function isChinese(value) {
    if (!value) return false;
    var normalized = String(value).trim().toLowerCase();
    return normalized === "zh" || normalized.indexOf("zh-") === 0;
  }

  function resolveLocale() {
    try {
      var stored = localStorage.getItem("solomind_locale");
      if (stored) {
        return isChinese(stored) ? "zh-CN" : "en";
      }
    } catch (_error) {
      // Storage unavailable: fall back to navigator language.
    }

    var languages =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : [];
    for (var i = 0; i < languages.length; i++) {
      var lang = String(languages[i] || "").trim().toLowerCase();
      if (lang === "en" || lang.indexOf("en-") === 0) return "en";
      if (isChinese(lang)) return "zh-CN";
    }
    return "en";
  }

  if (resolveLocale() !== "zh-CN") return;

  document.documentElement.lang = "zh-CN";
  document.title = "页面未找到 | Better Memory";

  var heading = document.querySelector("h1");
  if (heading) heading.textContent = "页面未找到";

  var message = document.querySelector("main p");
  if (message) message.textContent = "你访问的页面不存在，或已被移动。";

  var backLink = document.querySelector("main a");
  if (backLink) backLink.textContent = "返回 Better Memory";
})();
