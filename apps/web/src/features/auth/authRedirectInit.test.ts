// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const webRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const initScript = readFileSync(path.join(webRoot, "public/auth-redirect-init.js"), "utf-8");
const indexHtml = readFileSync(path.join(webRoot, "index.html"), "utf-8");

function runInitScript(options?: { convexNs?: string }) {
  const script = document.createElement("script");
  if (options?.convexNs) {
    script.setAttribute("data-convex-ns", options.convexNs);
  }
  Object.defineProperty(document, "currentScript", {
    value: script,
    configurable: true,
  });
  new Function(initScript)();
}

describe("public/auth-redirect-init.js", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = "";
    window.history.replaceState(null, "", "/");
    delete (window as { __IS_NATIVE_SHELL__?: boolean }).__IS_NATIVE_SHELL__;
  });

  afterEach(() => {
    Object.defineProperty(document, "currentScript", {
      value: null,
      configurable: true,
    });
  });

  it("redirects signed-in visitors on / to /home and hides #root before first paint", () => {
    localStorage.setItem("__convexAuthJWT_httpsprodconvexcloud", "jwt-token");
    runInitScript({ convexNs: "httpsprodconvexcloud" });

    expect(window.location.pathname).toBe("/home");
    expect(document.documentElement.classList.contains("auth-redirecting")).toBe(true);
  });

  it("also matches a stored refresh token for the active Convex namespace", () => {
    localStorage.setItem("__convexAuthRefreshToken_httpsprodconvexcloud", "refresh-token");
    runInitScript({ convexNs: "httpsprodconvexcloud" });

    expect(window.location.pathname).toBe("/home");
    expect(document.documentElement.classList.contains("auth-redirecting")).toBe(true);
  });

  it("ignores tokens from a different Convex namespace when data-convex-ns is set", () => {
    localStorage.setItem("__convexAuthJWT_httpsoldconvexcloud", "stale-token");
    runInitScript({ convexNs: "httpsprodconvexcloud" });

    expect(window.location.pathname).toBe("/");
    expect(document.documentElement.classList.contains("auth-redirecting")).toBe(false);
  });

  it("does nothing for logged-out visitors and crawlers", () => {
    runInitScript({ convexNs: "httpsprodconvexcloud" });

    expect(window.location.pathname).toBe("/");
    expect(document.documentElement.classList.contains("auth-redirecting")).toBe(false);
  });

  it.each(["/?success=true", "/?canceled=true", "/?code=oauth123"])(
    "skips redirect for special landing query %s",
    (url) => {
      window.history.replaceState(null, "", url);
      localStorage.setItem("__convexAuthJWT_httpsprodconvexcloud", "jwt-token");
      runInitScript({ convexNs: "httpsprodconvexcloud" });

      expect(window.location.pathname).toBe("/");
      expect(document.documentElement.classList.contains("auth-redirecting")).toBe(false);
    }
  );

  it("does nothing on non-root routes", () => {
    window.history.replaceState(null, "", "/pricing");
    localStorage.setItem("__convexAuthJWT_httpsprodconvexcloud", "jwt-token");
    runInitScript({ convexNs: "httpsprodconvexcloud" });

    expect(window.location.pathname).toBe("/pricing");
    expect(document.documentElement.classList.contains("auth-redirecting")).toBe(false);
  });

  it("skips redirect inside the native mobile WebView shell", () => {
    (window as { __IS_NATIVE_SHELL__?: boolean }).__IS_NATIVE_SHELL__ = true;
    localStorage.setItem("__convexAuthJWT_httpsprodconvexcloud", "jwt-token");
    runInitScript({ convexNs: "httpsprodconvexcloud" });

    expect(window.location.pathname).toBe("/");
    expect(document.documentElement.classList.contains("auth-redirecting")).toBe(false);
  });

  it("is loaded synchronously in index.html <head> before stylesheets with inline hide rule", () => {
    const head = indexHtml.slice(0, indexHtml.indexOf("</head>"));
    const tag = head.match(/<script\b[^>]*\bsrc="\/auth-redirect-init\.js"[^>]*>/)?.[0];
    expect(tag, "index.html must load /auth-redirect-init.js in <head>").toBeDefined();
    expect(tag).not.toMatch(/\b(async|defer)\b|type="module"/);
    expect(head.indexOf(tag!)).toBeLessThan(head.indexOf('rel="stylesheet"'));
    expect(head).toContain("html.auth-redirecting #root");
  });
});
