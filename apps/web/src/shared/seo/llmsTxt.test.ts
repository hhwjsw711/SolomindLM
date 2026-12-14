import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getIndexablePublicSeoPages } from "./publicSeoPages";
import { SEO_BASE_URL } from "./seoConstants";

const webRoot = path.resolve(import.meta.dirname, "../../..");
const publicDir = path.join(webRoot, "public");

function extractSitePaths(markdown: string): string[] {
  const escapedBase = SEO_BASE_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matches = markdown.match(new RegExp(`${escapedBase}[^\\s)\\]>"']*`, "g")) ?? [];
  return matches.map((raw) => {
    const cleaned = raw.replace(/[.,;:]+$/, "");
    const pathname = new URL(cleaned).pathname;
    return pathname === "" ? "/" : pathname;
  });
}

describe("GEO/AEO crawler manifests (llms.txt, llms-full.txt, og-image, vercel redirects)", () => {
  const indexablePaths = new Set(getIndexablePublicSeoPages().map((page) => page.path));

  it.each(["llms.txt", "llms-full.txt"])(
    "%s has zero stale solomindlm-vs-* URLs and every site URL resolves to a live route or static file",
    (filename) => {
      const content = readFileSync(path.join(publicDir, filename), "utf-8");
      expect(content).not.toContain("solomindlm-vs-");

      const paths = extractSitePaths(content);
      expect(paths.length).toBeGreaterThan(10);

      for (const sitePath of paths) {
        const isPublicRoute = indexablePaths.has(sitePath);
        const isStaticAsset =
          sitePath !== "/" && existsSync(path.join(publicDir, sitePath.slice(1)));
        expect(
          isPublicRoute || isStaticAsset,
          `${filename} references broken path: ${sitePath}`
        ).toBe(true);
      }
    }
  );

  it("lists every indexable comparison page in llms.txt", () => {
    const content = readFileSync(path.join(publicDir, "llms.txt"), "utf-8");
    const comparePages = getIndexablePublicSeoPages().filter((p) => p.path.startsWith("/compare/"));
    expect(comparePages.length).toBeGreaterThan(0);
    for (const page of comparePages) {
      expect(content).toContain(`${SEO_BASE_URL}${page.path}`);
    }
  });

  it("ships a non-empty og-image.png asset and 301 redirects legacy compare URLs", () => {
    const ogPath = path.join(publicDir, "og-image.png");
    expect(existsSync(ogPath)).toBe(true);
    expect(statSync(ogPath).size).toBeGreaterThan(10_000);

    const vercelConfig = JSON.parse(readFileSync(path.join(webRoot, "vercel.json"), "utf-8")) as {
      routes: Array<{ src?: string; status?: number; headers?: Record<string, string> }>;
    };
    const legacyRedirect = vercelConfig.routes.find((r) => r.src === "/compare/solomindlm-vs-(.+)");
    expect(legacyRedirect).toEqual({
      src: "/compare/solomindlm-vs-(.+)",
      status: 301,
      headers: { Location: "/compare/better-memory-vs-$1" },
    });
  });

  it("allows crawlers to read noindex on /home and /sign-in and sets X-Robots-Tag on app shell routes", () => {
    const robots = readFileSync(path.join(publicDir, "robots.txt"), "utf-8");
    expect(robots).not.toMatch(/^Disallow:\s*\/home\b/m);
    expect(robots).not.toMatch(/^Disallow:\s*\/sign-in\b/m);
    expect(robots).toMatch(/^Disallow:\s*\/notebook\//m);
    expect(robots).toMatch(/^Disallow:\s*\/api\//m);

    const vercelConfig = JSON.parse(readFileSync(path.join(webRoot, "vercel.json"), "utf-8")) as {
      routes: Array<{
        src?: string;
        dest?: string;
        headers?: Record<string, string>;
      }>;
    };
    const appShellRoutes = vercelConfig.routes.filter((r) => r.dest === "/app.html");
    expect(appShellRoutes.length).toBeGreaterThanOrEqual(5);
    for (const route of appShellRoutes) {
      expect(route.headers?.["X-Robots-Tag"], route.src).toBe("noindex, nofollow");
    }
  });
});
