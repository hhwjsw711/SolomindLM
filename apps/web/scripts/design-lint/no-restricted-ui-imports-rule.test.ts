import tsParser from "@typescript-eslint/parser";
import { RuleTester } from "eslint";
import { afterAll, describe, it } from "vitest";
import rule from "./no-restricted-ui-imports-rule.mjs";

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const tester = new RuleTester({
  languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } },
});

tester.run("no-restricted-ui-imports", rule, {
  valid: [
    { code: `import { m } from "@/shared/components/motion";` },
    { code: `import { useReducedMotion } from "motion/react";` },
    { code: `import { cn } from "@/shared/utils/cn";` },
  ],
  invalid: [
    {
      code: `import { motion } from "motion/react";`,
      errors: [{ messageId: "noMotionComponent", data: { source: "motion/react" } }],
    },
    {
      code: `import { motion } from "framer-motion";`,
      errors: [{ messageId: "noMotionComponent", data: { source: "framer-motion" } }],
    },
    {
      code: `import { cn } from "cn";`,
      errors: [{ messageId: "noBogusCn" }],
    },
    {
      code: `import { useTheme } from "next-themes";`,
      errors: [{ messageId: "noNextThemes" }],
    },
  ],
});
