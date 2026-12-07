// Google tag (gtag.js) bootstrap. Kept as an external file (not inline in index.html)
// so the Content-Security-Policy can block inline scripts. Reads the measurement ID
// injected onto its <script data-ga-id="..."> element from VITE_GA_MEASUREMENT_ID.
var gaId = document.currentScript && document.currentScript.getAttribute("data-ga-id");
if (gaId) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", gaId);
}
