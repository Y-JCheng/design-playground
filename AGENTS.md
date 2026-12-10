# Design System + Prototyping Playground

One Next.js app with two purposes: (1) our **design system** built on shadcn/ui, (2) a **prototyping playground** of throwaway feature demos that exercise it.

## Stack
Next.js (App Router) · TypeScript · Tailwind CSS v4 (CSS-first, no `tailwind.config.js`) · shadcn/ui · next-themes · Storybook · lucide-react · Geist via `next/font` · pnpm. Single app, no workspaces.

## Folder structure
```
src/
├── app/              # Next.js routes only — thin files that import from playground/
├── design-system/
│   ├── tokens/       # primitives.css -> semantic.css -> theme.css (see Tokens)
│   ├── components/   # our components wrapping/composing shadcn primitives
│   └── theme/        # ThemeProvider, ThemeToggle (next-themes)
├── components/ui/    # shadcn-generated primitives — VENDOR CODE
├── playground/       # prototypes: src/playground/<feature-name>/ (colocated components/hooks/types)
├── lib/              # cross-cutting utilities (cn)
└── hooks/            # shared hooks (only when reused across features)
```

### Playground convention
New prototype = `src/playground/<feature-name>/` (everything it needs, colocated) + a thin route `src/app/playground/<feature-name>/page.tsx` that only imports and renders the entry component. Add a link in `design-system/components/PlaygroundNav.tsx`.

> The folder is `src/playground/`, NOT `src/pages/`: Next.js treats `src/pages/` as the legacy Pages Router and would turn every file in it into a route.

## Conventions
- **Colocation**: a file lives next to where it is used. Promote to `components/ui`, `hooks`, `lib` only when genuinely reused across unrelated features.
- **Naming**: component files PascalCase (`UserCard.tsx`); everything else, including all folders, kebab-case (`model-trend/`, `use-auth.ts`).
- **No barrel files** (`index.ts(x)`). Import by full path. Next.js-mandated files (`page.tsx`, `layout.tsx`, …) are exempt. A module's entry component is a PascalCase file named after the component.
- **Alias**: `@/` -> `src/`.
- **Don't hand-edit `src/components/ui/`.** Update it only through the shadcn CLI (`pnpm dlx shadcn@latest add|diff`). Customise by wrapping in `design-system/components/` or via tokens.

## Design tokens (`src/design-system/tokens/`)
Three tiers, all imported from `src/app/globals.css`:
1. **Primitives** (`primitives.css`) — raw, theme-agnostic palette (`--gray-50…950`, brand/status hues, base radius). Only `semantic.css` may reference these.
2. **Semantic** (`semantic.css`) — shadcn's variable names (`--background`, `--primary`, `--border`, `--ring`, …) mapped to primitives. `:root` = light, `.dark` = dark, side by side. **Every new token must be added to both blocks in the same change.**
3. **Component tier** (optional) — add only when a component needs an override semantic tokens can't express. None yet.

`theme.css` is the Tailwind bridge (`@theme inline`) exposing semantic tokens as utilities (`bg-background`, `text-primary`, …). When adding a semantic token, add its `--color-*` line there too. Use semantic utilities in components, never raw primitives or hex values.

**Palette is "Plush Minimal × Aqua Splash"**: 10 tonal scales (50–950) in `primitives.css` — stone (light neutrals), navy (dark neutrals), aqua (AI), info/success/warning/error (status), indigo/terracotta/violet (chart series 2–4). `semantic.css` has two groups: design-language tokens (`bg-canvas`, `text-primary`, `action-primary-bg`, `status-info-bg`, `ai-accent-primary`, `chart-series-1`, `brand-accent`, …) and shadcn aliases (`--background`, `--primary`, …) that point at them. Alpha tints use `color-mix()` on a primitive. `brand-accent` (PANTONE 186 C) is for brand identification only — never a UI state. Radius and type scale are still placeholders.

`shadcn init/add` may try to rewrite `globals.css` token blocks; keep tokens in `tokens/` and revert such changes.

## Theming
`next-themes` with `attribute="class"` (toggles `.dark` on `<html>`), system default. `ThemeProvider` wraps the app in `app/layout.tsx`; `ThemeToggle` is in the nav. Storybook has a Theme toolbar that toggles the same class.

## Commands
`pnpm dev` · `pnpm build` · `pnpm lint` · `pnpm storybook` · `pnpm build-storybook`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
