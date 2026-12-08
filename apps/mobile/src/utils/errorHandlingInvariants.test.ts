import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const MOBILE_ROOT = path.resolve(__dirname, "../..");

function walkSourceFiles(dir: string, out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".expo" || entry === "dist") continue;
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkSourceFiles(full, out);
    } else if (
      (full.endsWith(".ts") || full.endsWith(".tsx")) &&
      !full.endsWith(".test.ts") &&
      !full.endsWith(".test.tsx") &&
      !full.endsWith(".d.ts")
    ) {
      out.push(full);
    }
  }
  return out;
}

function findRawAlertErrorViolations(source: string): string[] {
  const violations: string[] = [];
  const rawErrorInAlert =
    /Alert\.alert\s*\([\s\S]{0,200}(?:instanceof\s+Error\s*\?[\s\S]{0,60}\.message|\b(?:e|err|error)\.message\b)/g;
  for (const match of source.matchAll(rawErrorInAlert)) {
    const line = source.slice(0, match.index ?? 0).split("\n").length;
    violations.push(`line ${line}: raw error message passed to Alert.alert`);
  }
  return violations;
}

describe("mobile error-handling invariants", () => {
  it("never passes raw Error.message strings directly to Alert.alert in mobile screens", () => {
    const files = [
      ...walkSourceFiles(path.join(MOBILE_ROOT, "src")),
      ...walkSourceFiles(path.join(MOBILE_ROOT, "app")),
    ];
    const violations: string[] = [];
    for (const file of files) {
      const rel = path.relative(MOBILE_ROOT, file);
      const src = readFileSync(file, "utf8");
      for (const hit of findRawAlertErrorViolations(src)) {
        violations.push(`${rel}:${hit}`);
      }
    }
    expect(violations).toEqual([]);
  });

  it("catches raw error messages passed to Alert.alert", () => {
    expect(
      findRawAlertErrorViolations(
        'Alert.alert("Upload failed", e instanceof Error ? e.message : "Unknown error");'
      )
    ).toHaveLength(1);
    expect(findRawAlertErrorViolations("Alert.alert(copy.title, copy.message);")).toEqual([]);
  });
});
