// Google Tag (GA4 gtag.js / GTM gtm.js) bootstrap. Kept as an external file (not inline in
// index.html) so the Content-Security-Policy can block inline scripts. Reads the ID injected
// onto its <script> element from VITE_GA_MEASUREMENT_ID.
var script = document.currentScript;
var gtmId = script && script.getAttribute("data-gtm-id");
var gaId = script && script.getAttribute("data-ga-id");
if (gtmId || gaId) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  if (gtmId) {
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    window.gtag("js", new Date());
  } else if (gaId) {
    window.gtag("js", new Date());
    window.gtag("config", gaId);
  }
}
