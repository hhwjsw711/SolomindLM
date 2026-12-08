# Design principles: soft layered

Separate surfaces with **fill and shadow, not borders**. Automated rules (`bun run lint:design`) enforce banned borders, `dark:`, `--vintage-*`, and restricted imports.

## Elevation ladder

| Layer | Used by | Treatment |
|---|---|---|
| Page | app background | `bg-background` (paper) |
| In-flow surface | cards, list rows, fields | `bg-card` (fields: `bg-muted/40`) + `shadow-xs` + `ring-1 ring-hairline` |
| Raised | outline buttons, tray chips, composer | `bg-surface-raised` + `shadow-xs`…`shadow-lg`, no border |
| Floating | menus, select, popover | `bg-popover` + `shadow-xl` + `ring-1 ring-hairline` |
| Modal | dialog, alert dialog, sheet | `bg-card` + `shadow-xl`, scrim `bg-overlay` + `backdrop-blur-xs` |

## Visual hierarchy & tokens

- One solid primary action per view: `<Button>` (default).
- Secondary actions: `variant="secondary"` (tinted fill) or `variant="outline"` (raised chip, not a border).
- Icon actions: `variant="ghost"`. Related icon actions sit in `<ButtonGroup variant="tray">`; active/pressed item is raised.
- Theme differences live in semantic tokens (`--surface-raised`, `--hairline`, `--overlay`, `--link`, `bg-success-muted`, `text-info`, `border-destructive-border`).
- Selected states on raised controls use brand `--primary` fill (not `--accent`, which is darker than `--surface-raised` in dark mode).
- Hairlines (`border-border/50`, `ring-hairline`) are allowed only where content meets content.

## Shape, type, layers

- Radii: controls `rounded-xl`; fields `rounded-lg`; cards/popovers/dialogs `rounded-2xl`; menus `rounded-xl`; menu items/tray segments `rounded-lg`.
- Content uses serif (Lora; headings `font-display`), controls use sans.
- Portal primitives sit at `z-100`, above the `z-70` app header.
