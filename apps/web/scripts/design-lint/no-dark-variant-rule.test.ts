import tsParser from "@typescript-eslint/parser";
import { RuleTester } from "eslint";
import { afterAll, describe, it } from "vitest";
import rule from "./no-dark-variant-rule.mjs";

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const tester = new RuleTester({
  languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } },
});

tester.run("no-dark-variant", rule, {
  valid: [
    { code: `<div className="bg-card text-foreground shadow-xs ring-1 ring-hairline" />` },
    { code: `<div className={cn("bg-surface-raised", active && "bg-primary")} />` },
    { code: `<div className="data-[theme=dark]:bg-card" />` },
  ],
  invalid: [
    {
      code: `<div className="bg-card dark:bg-muted" />`,
      errors: [{ messageId: "noDarkVariant", data: { token: "dark:bg-muted" } }],
    },
    {
      code: `<div className={cn("p-2", "hover:dark:text-foreground")} />`,
      errors: [{ messageId: "noDarkVariant", data: { token: "hover:dark:text-foreground" } }],
    },
    {
      code: `<div className="bg-(--vintage-cream)" />`,
      errors: [{ messageId: "noVintageToken", data: { token: "bg-(--vintage-cream)" } }],
    },
  ],
});
