/**
 * solomind/no-restricted-ui-imports — bans imports that break app invariants:
 * - `motion` from `motion/react` or `framer-motion` (LazyMotion strict requires `m.*` from `@/shared/components/motion`)
 * - `"cn"` or `"next-themes"` (bogus dependencies emitted by `shadcn add` CLI)
 */
const MOTION_SOURCES = new Set(["motion/react", "framer-motion"]);

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      noMotionComponent:
        "Import `m` from `@/shared/components/motion` instead of `motion` from `{{source}}` (LazyMotion strict mode throws on `motion.*`).",
      noBogusCn: 'Rewrite `from "cn"` (shadcn CLI artifact) to `@/shared/utils/cn`.',
      noNextThemes:
        "Do not import `next-themes`; use `ThemeProvider` / `useTheme` from `@/shared/contexts/ThemeContext`.",
    },
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source?.value;
        if (typeof source !== "string") return;
        if (source === "cn") {
          context.report({ node, messageId: "noBogusCn" });
          return;
        }
        if (source === "next-themes") {
          context.report({ node, messageId: "noNextThemes" });
          return;
        }
        if (MOTION_SOURCES.has(source)) {
          for (const spec of node.specifiers) {
            if (spec.type === "ImportSpecifier" && spec.imported?.name === "motion") {
              context.report({ node: spec, messageId: "noMotionComponent", data: { source } });
            }
          }
        }
      },
    };
  },
};
