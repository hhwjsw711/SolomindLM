import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const WEB_SRC_ROOT = path.resolve(__dirname, "../..");

function walkSourceFiles(dir: string, out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === "dist" || entry === "test") continue;
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkSourceFiles(full, out);
    } else if (
      (entry.endsWith(".ts") || entry.endsWith(".tsx")) &&
      !entry.endsWith(".test.ts") &&
      !entry.endsWith(".test.tsx") &&
      !entry.endsWith(".spec.ts") &&
      !entry.endsWith(".spec.tsx") &&
      !entry.endsWith(".d.ts")
    ) {
      out.push(full);
    }
  }
  return out;
}

/** Files that intentionally implement low-level error parsing rather than UI display. */
const RAW_ERROR_MESSAGE_ALLOWLIST = new Set([
  "shared/utils/errorParser.ts",
  "features/auth/utils/authErrorMessage.ts",
  "features/auth/components/NativeShellAuthListener.tsx",
]);

const UNAUTH_MESSAGE_ALLOWLIST = new Set(["shared/utils/errorParser.ts"]);

export interface ErrorHandlingViolation {
  file: string;
  line: number;
  rule: "no-browser-alert" | "no-raw-error-message-display" | "no-raw-unauth-check";
  snippet: string;
}

const BROWSER_ALERT_PATTERN = /(?:^|[^.\w$])(?:window\.)?alert\s*\(/;
const RAW_INSTANCEOF_MESSAGE_PATTERN = /\b[\w$]+\s+instanceof\s+Error\s*\?\s*[\w$]+\.message\b/;
const DIRECT_UI_ERROR_MESSAGE_PATTERN =
  /\b(?:toast\.error|toastError|showError|setError|set[A-Z]\w*Error|callbacks\.onError)\s*\(\s*(?:err|error|e|playError)\.message\b/;
const RAW_UNAUTH_CHECK_PATTERN =
  /\.message\.includes\(\s*["'](?:Unauthenticated|Unauthorized|Not authenticated)["']\s*\)/i;

function stripLineComment(line: string): string {
  const trimmed = line.trim();
  if (trimmed.startsWith("//") || trimmed.startsWith("*") || trimmed.startsWith("/*")) {
    return "";
  }
  return line;
}

export function scanWebErrorHandlingViolations(
  relPath: string,
  source: string
): ErrorHandlingViolation[] {
  const violations: ErrorHandlingViolation[] = [];
  const lines = source.split(/\r?\n/);

  lines.forEach((rawLine, idx) => {
    const code = stripLineComment(rawLine);
    if (!code) return;
    const lineNum = idx + 1;

    if (BROWSER_ALERT_PATTERN.test(code)) {
      violations.push({
        file: relPath,
        line: lineNum,
        rule: "no-browser-alert",
        snippet: rawLine.trim(),
      });
    }

    if (!RAW_ERROR_MESSAGE_ALLOWLIST.has(relPath)) {
      if (RAW_INSTANCEOF_MESSAGE_PATTERN.test(code) || DIRECT_UI_ERROR_MESSAGE_PATTERN.test(code)) {
        violations.push({
          file: relPath,
          line: lineNum,
          rule: "no-raw-error-message-display",
          snippet: rawLine.trim(),
        });
      }
    }

    if (!UNAUTH_MESSAGE_ALLOWLIST.has(relPath) && RAW_UNAUTH_CHECK_PATTERN.test(code)) {
      violations.push({
        file: relPath,
        line: lineNum,
        rule: "no-raw-unauth-check",
        snippet: rawLine.trim(),
      });
    }
  });

  return violations;
}

describe("web error handling invariants", () => {
  it("forbids browser alert() popups and raw error.message leaks across apps/web/src", () => {
    const files = walkSourceFiles(WEB_SRC_ROOT);
    const violations: ErrorHandlingViolation[] = [];

    for (const fullPath of files) {
      const rel = path.relative(WEB_SRC_ROOT, fullPath).replace(/\\/g, "/");
      const src = readFileSync(fullPath, "utf8");
      violations.push(...scanWebErrorHandlingViolations(rel, src));
    }

    expect(violations).toEqual([]);
  });

  it("detects browser alert(), raw instanceof Error ternary, direct error.message sinks, and raw unauth checks", () => {
    const bad = [
      'alert("Something failed");',
      'window.alert("Oops");',
      'toastError(err instanceof Error ? err.message : "Failed");',
      "setError(error.message);",
      'if (err.message.includes("Unauthenticated")) return;',
    ].join("\n");

    const found = scanWebErrorHandlingViolations("features/demo/Demo.tsx", bad);
    expect(found.map((v) => v.rule)).toEqual([
      "no-browser-alert",
      "no-browser-alert",
      "no-raw-error-message-display",
      "no-raw-error-message-display",
      "no-raw-unauth-check",
    ]);
  });

  it("allows getUserFacingErrorMessage, isUnauthenticatedError, and non-display Error checks", () => {
    const good = [
      'toastError(getUserFacingErrorMessage(err, "Failed to save"));',
      'if (isUnauthenticatedError(err)) onRequireAuth("Please sign in");',
      'if (error instanceof Error && error.name === "AbortError") return;',
      'const role = "alert";',
    ].join("\n");

    expect(scanWebErrorHandlingViolations("features/demo/Demo.tsx", good)).toEqual([]);
  });
});
