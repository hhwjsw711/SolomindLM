// Redirects already-signed-in visitors on `/` to `/home` before first paint so the prerendered
// marketing landing page never flashes before React + Convex Auth finish loading.
// Blocking classic script in <head> (external file so Content-Security-Policy can block inline
// scripts). Mirrors useAuthGuard (src/features/auth/hooks/useAuthGuard.ts) and @convex-dev/auth's
// localStorage key naming (__convexAuthJWT_<ns> / __convexAuthRefreshToken_<ns>).
(function () {
  try {
    if (window.__IS_NATIVE_SHELL__) return;
    if (window.location.pathname !== "/") return;

    var params = new URLSearchParams(window.location.search);
    if (
      params.get("success") === "true" ||
      params.get("canceled") === "true" ||
      params.has("code")
    ) {
      return;
    }

    var currentScript = document.currentScript;
    var ns = currentScript && currentScript.getAttribute("data-convex-ns");
    var hasAuthSession = false;

    if (ns) {
      hasAuthSession = Boolean(
        localStorage.getItem("__convexAuthJWT_" + ns) ||
          localStorage.getItem("__convexAuthRefreshToken_" + ns)
      );
    } else {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (
          key &&
          (key.indexOf("__convexAuthJWT_") === 0 ||
            key.indexOf("__convexAuthRefreshToken_") === 0) &&
          localStorage.getItem(key)
        ) {
          hasAuthSession = true;
          break;
        }
      }
    }

    if (!hasAuthSession) return;

    // Hide #root until React clears it and mounts AppShell on /home, preventing even a single
    // frame of the light-pinned prerendered landing page (especially noticeable in dark mode).
    document.documentElement.classList.add("auth-redirecting");
    window.history.replaceState(null, "", "/home");
  } catch (error) {
    // Storage or History API unavailable: stay on / and let React's useAuthGuard handle it.
    console.warn("[auth-redirect-init] Could not check stored auth session.", error);
  }
})();
