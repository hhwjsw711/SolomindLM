# AGENTS.md

Concise domain-specific rules that automated lints, types, and tests do not catch.

## Commands & validation gates

```bash
bun run typecheck:web          # run separately from other typechecks
bun run typecheck:convex
bun run lint                   # Biome (lint:fix to auto-fix)
bun run lint:design            # shadcn + solomind design-lint ratchet
bun run test:convex            # vitest + convex-test (includes architectural invariant ratchets)
bun run test:web               # vitest for web utilities, hooks, components
```

## Prompt authoring (production agents)

**Production prompts must be generalized.** Prompt text in `convex/_agents/`, `convex/studio/`, and any
user-facing generation path must work for arbitrary user-uploaded sources — any topic, length, or format.

**Strictly forbidden:**

- Tuning prompts to pass RAG eval metrics (`expected_item_recall`, `written_questions_count_match`, LLM judge scores, etc.)
- Referencing eval fixtures, golden notebooks, canonical expected-item lists, or test source filenames in prompts
- Eval-specific examples in prompt copy (benchmark datasets, named pattern lists, notebook IDs, etc.)

**When evals fail**, fix with pipeline engineering — chunking, buffer multipliers, multi-round map/recovery,
deduplication, selection logic, padding, timeouts, retrieval scope — not eval-targeted instructions.

## Convex domain gotchas

- Read `convex/_generated/ai/guidelines.md` before Convex API changes.
- File path = API path; leading `_` does NOT hide a module. Keep private functions as `internalQuery`/`internalMutation`/`internalAction`.
- Adding a new Convex module requires `npx convex codegen`.
- Agent results are cached; bump `cacheVersions` when prompts change.
- DeepSeek reasoning shares `max_tokens` — too small a budget yields empty content (`finish_reason=length`).
- Errors: throw `ExternalServiceError` / `StorageError` / `InputValidationError` (`convex/_lib/errors.ts`), map with `toConvexError` (`convex/_lib/serviceErrors.ts`), or `ConvexError` (ratcheted in `convex/_lib/architectureInvariants.test.ts`).
- Logs: use `createServiceLogger` (`convex/_lib/logging/serviceLogger.ts`) with structured fields / `requestId`.
- Never introduce new `any` types in files you edit.

## Web UI

- Soft-layered design system: read `docs/design/principles.md` before creating or styling components.
- Compose primitives from `apps/web/src/shared/components/ui/`; add new visual looks as `cva` variants rather than restyling at call sites.
- Toasts: `useToast()`.
