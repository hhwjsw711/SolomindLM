/**
 * solomind/no-dark-variant — bans Tailwind `dark:` variants and `--vintage-*` tokens in UI code.
 * Theme differences live in semantic CSS tokens (`apps/web/src/index.css`) because `dark:` follows
 * the OS setting rather than the app's theme; `--vintage-*` tokens are persisted cover swatches only.
 */
const CLASS_FUNCTIONS = new Set(["cn", "cva", "clsx", "twMerge"]);

function splitVariants(token) {
  const parts = [];
  let depth = 0;
  let current = "";
  for (const ch of token) {
    if (ch === "[") depth++;
    if (ch === "]") depth--;
    if (ch === ":" && depth === 0) {
      parts.push(current);
      current = "";
    } else current += ch;
  }
  return parts;
}

function collect(node, out) {
  if (!node) return;
  switch (node.type) {
    case "Literal":
      if (typeof node.value === "string") out.push({ node, text: node.value });
      break;
    case "TemplateLiteral":
      for (const q of node.quasis) out.push({ node, text: q.value.cooked ?? "" });
      for (const e of node.expressions) collect(e, out);
      break;
    case "TSAsExpression":
    case "TSSatisfiesExpression":
    case "TSNonNullExpression":
      collect(node.expression, out);
      break;
    case "JSXExpressionContainer":
      collect(node.expression, out);
      break;
    case "ConditionalExpression":
      collect(node.consequent, out);
      collect(node.alternate, out);
      break;
    case "LogicalExpression":
      collect(node.left, out);
      collect(node.right, out);
      break;
    case "ArrayExpression":
      for (const el of node.elements) collect(el, out);
      break;
    case "ObjectExpression":
      for (const prop of node.properties) {
        if (prop.type === "Property") {
          if (!prop.computed) collect(prop.key, out);
          collect(prop.value, out);
        } else if (prop.type === "SpreadElement") {
          collect(prop.argument, out);
        }
      }
      break;
    case "CallExpression":
      if (node.callee.type === "Identifier" && CLASS_FUNCTIONS.has(node.callee.name)) {
        for (const arg of node.arguments) collect(arg, out);
      }
      break;
  }
}

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      noDarkVariant:
        "Do not use `{{token}}`: `dark:` follows OS settings, not app theme. Use semantic CSS tokens in index.css.",
      noVintageToken:
        "Do not use `{{token}}` in UI chrome: `--vintage-*` tokens are reserved for persisted notebook cover swatches (coverColor.ts).",
    },
  },
  create(context) {
    const visited = new Set();
    function inspect(node) {
      const pieces = [];
      collect(node, pieces);
      for (const piece of pieces) {
        if (visited.has(piece.node)) continue;
        visited.add(piece.node);
        for (const token of piece.text.split(/\s+/)) {
          if (!token) continue;
          if (splitVariants(token).includes("dark")) {
            context.report({ node: piece.node, messageId: "noDarkVariant", data: { token } });
          } else if (token.includes("--vintage-")) {
            context.report({ node: piece.node, messageId: "noVintageToken", data: { token } });
          }
        }
      }
    }
    return {
      JSXAttribute(node) {
        if (node.name?.name === "className") inspect(node.value);
      },
      CallExpression(node) {
        if (node.callee.type === "Identifier" && CLASS_FUNCTIONS.has(node.callee.name)) {
          for (const arg of node.arguments) inspect(arg);
        }
      },
    };
  },
};
