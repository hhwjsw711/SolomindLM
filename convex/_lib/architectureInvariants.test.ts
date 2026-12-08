import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DEV_PORT_RANGES } from "../../apps/web/scripts/devPorts";
import { DEV_WEB_PORTS } from "./allowedOrigins";

const REPO_ROOT = path.resolve(__dirname, "../..");

function walkFiles(
  dir: string,
  predicate: (fullPath: string) => boolean,
  out: string[] = []
): string[] {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === "_generated" || entry === "dist") continue;
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walkFiles(full, predicate, out);
    else if (predicate(full)) out.push(full);
  }
  return out;
}

describe("repository architectural invariants", () => {
  it("keeps convex/auth.ts at root (required by @convex-dev/auth)", () => {
    expect(existsSync(path.join(REPO_ROOT, "convex/auth.ts"))).toBe(true);
  });

  it("keeps DEV_WEB_PORTS in sync with DEV_PORT_RANGES.web for worktree CORS", () => {
    expect(DEV_WEB_PORTS).toEqual(DEV_PORT_RANGES.web);
  });

  it("keeps @langchain/openai in root package.json, convex.json externalPackages, and verify-convex-deps.mjs (#237)", () => {
    const pkg = JSON.parse(readFileSync(path.join(REPO_ROOT, "package.json"), "utf8"));
    const convexJson = JSON.parse(readFileSync(path.join(REPO_ROOT, "convex.json"), "utf8"));
    const verifyScript = readFileSync(
      path.join(REPO_ROOT, "scripts/verify-convex-deps.mjs"),
      "utf8"
    );

    expect(pkg.dependencies?.["@langchain/openai"]).toBeTruthy();
    expect(convexJson.node?.externalPackages).toContain("@langchain/openai");
    expect(verifyScript).toContain('"@langchain/openai"');
  });

  it("declares explicit args validators on every Convex query, mutation, and action", () => {
    const convexFiles = walkFiles(
      path.join(REPO_ROOT, "convex"),
      (f) => f.endsWith(".ts") && !f.endsWith(".test.ts") && !f.endsWith(".d.ts")
    );
    const fnStart =
      /export\s+const\s+(\w+)\s*=\s*(query|mutation|action|internalQuery|internalMutation|internalAction)\s*\(\s*\{/g;
    const bareFn =
      /export\s+const\s+(\w+)\s*=\s*(query|mutation|action|internalQuery|internalMutation|internalAction)\s*\(\s*(?:async\s*)?\(/g;

    const violations: string[] = [];
    for (const file of convexFiles) {
      const src = readFileSync(file, "utf8");
      const rel = path.relative(REPO_ROOT, file);

      for (const m of src.matchAll(bareFn)) {
        violations.push(`${rel}:${m[1]} (${m[2]} uses bare handler without args validator)`);
      }
      for (const m of src.matchAll(fnStart)) {
        const snippet = src.slice(m.index ?? 0, (m.index ?? 0) + 400);
        if (!/\bargs\s*:/.test(snippet)) {
          violations.push(`${rel}:${m[1]} (${m[2]} missing args validator)`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("forbids RAG eval fixture or metric references inside production agent/studio prompts", () => {
    const prodDirs = [
      path.join(REPO_ROOT, "convex/_agents"),
      path.join(REPO_ROOT, "convex/studio"),
    ];
    const forbidden = [
      /evals\/rag\/fixtures/i,
      /master-20-agentic-patterns/i,
      /\bexpected_item_recall\b/,
      /\bwritten_questions_count_match\b/,
      /\blatency_cost_budget\b/,
    ];
    const violations: string[] = [];
    for (const dir of prodDirs) {
      for (const file of walkFiles(dir, (f) => f.endsWith(".ts") && !f.endsWith(".test.ts"))) {
        const src = readFileSync(file, "utf8");
        const rel = path.relative(REPO_ROOT, file);
        for (const pat of forbidden) {
          if (pat.test(src)) violations.push(`${rel} matched ${pat}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("keeps apps/web/vercel.json CSP free of wildcard directives and retains report-uri", () => {
    const vercel = JSON.parse(readFileSync(path.join(REPO_ROOT, "apps/web/vercel.json"), "utf8"));
    const headers = vercel.routes?.[0]?.headers ?? {};
    const csp: string =
      headers["Content-Security-Policy"] ?? headers["Content-Security-Policy-Report-Only"] ?? "";
    expect(csp).toContain("report-uri ");
    expect(csp).not.toMatch(/(?:default|script|connect|frame|style|img)-src[^;]*\s\*(?:\s|;|$)/);
  });

  it("keeps .claude/settings.json free of machine-specific personal user paths", () => {
    const settings = readFileSync(path.join(REPO_ROOT, ".claude/settings.json"), "utf8");
    expect(settings).not.toMatch(/\/\/[a-z]\/Users\/|\/Users\/[^/]+\//i);
  });

  it("enforces a returns validator ratchet on public Convex functions (no new unvalidated returns)", () => {
    // Baseline locked after blinded ablation eval showed 7/9 replicates omitted `returns:`
    // despite prose guidelines. Lower this ceiling as legacy functions add `returns:`.
    const LEGACY_MISSING_RETURNS_CEILING = 0;
    const convexFiles = walkFiles(
      path.join(REPO_ROOT, "convex"),
      (f) => f.endsWith(".ts") && !f.endsWith(".test.ts") && !f.endsWith(".d.ts")
    );
    const fnStart = /export\s+const\s+(\w+)\s*=\s*(?:query|mutation|action)\s*\(\s*\{/g;
    const missing: string[] = [];
    for (const file of convexFiles) {
      const src = readFileSync(file, "utf8");
      const rel = path.relative(REPO_ROOT, file);
      for (const m of src.matchAll(fnStart)) {
        const start = m.index ?? 0;
        const slice = src.slice(start, start + 1200);
        const handlerPos = slice.indexOf("handler");
        const header = handlerPos >= 0 ? slice.slice(0, handlerPos) : slice;
        if (!/\breturns\s*:/.test(header)) {
          missing.push(`${rel}:${m[1]}`);
        }
      }
    }
    expect(missing.length).toBeLessThanOrEqual(LEGACY_MISSING_RETURNS_CEILING);
  });

  it("enforces a ratchet preventing new raw throw new Error() in public Convex endpoints", () => {
    // Baseline locked after blinded ablation eval showed 9/9 replicates copied legacy
    // `throw new Error(...)` instead of ConvexError / toConvexError(InputValidationError).
    // Lower this ceiling as legacy endpoints migrate to structured errors.
    const LEGACY_RAW_THROW_CEILING = 0;
    const convexRoot = path.join(REPO_ROOT, "convex");
    const publicFiles = walkFiles(
      convexRoot,
      (f) =>
        f.endsWith(".ts") &&
        !f.endsWith(".test.ts") &&
        !f.endsWith(".d.ts") &&
        !path.relative(convexRoot, f).startsWith("_")
    );
    let rawThrows = 0;
    for (const file of publicFiles) {
      const src = readFileSync(file, "utf8");
      const matches = src.match(/\bthrow\s+new\s+Error\s*\(/g);
      if (matches) rawThrows += matches.length;
    }
    expect(rawThrows).toBeLessThanOrEqual(LEGACY_RAW_THROW_CEILING);
  });

  it("forbids raw throw new Error() in convex/_model helpers (use structured ConvexError helpers)", () => {
    const modelFiles = walkFiles(
      path.join(REPO_ROOT, "convex/_model"),
      (f) => f.endsWith(".ts") && !f.endsWith(".test.ts") && !f.endsWith(".d.ts")
    );
    const violations: string[] = [];
    for (const file of modelFiles) {
      const src = readFileSync(file, "utf8");
      const rel = path.relative(REPO_ROOT, file);
      for (const m of src.matchAll(/\bthrow\s+new\s+Error\s*\(/g)) {
        const line = src.slice(0, m.index ?? 0).split("\n").length;
        violations.push(`${rel}:${line}`);
      }
    }
    expect(violations).toEqual([]);
  });
});
