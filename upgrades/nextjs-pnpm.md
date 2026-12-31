# nextjs-pnpm upgrade guide

## Unreleased — template revision 5

New projects start on 2ui 0.15.2. An existing one runs `pnpm add @tofound/ui@^0.15.2`;
the starter's own files do not change. A `Select` menu now opens in the browser's top
layer, so remove any position class (`right-0`, `bottom-full`) from its
`popupClassName`; without Tailwind, also reset the browser's centring with
`[popover] { inset: auto; margin: 0 }`.

## 0.5.0 — template revision 4

The app shell is built on 2ui. **Optional for an existing project:** one with its own
components keeps them and takes only the **Rules** and **Panels and records** sections
of `DESIGN.md`. To adopt 2ui:

1. `pnpm add @tofound/ui@^0.14.0 tw-animate-css lucide-react`.
2. In `app/globals.css` add the three imports and `@custom-variant dark` from the
   starter, and define the 2ui token names. The starter's old names map as follows; move
   the project's own values, then rename the utilities:
   `bg`→`background`, `surface`→`card`, `ink`→`foreground`, `muted`→`muted-foreground`,
   `line`→`border`, `accent`→`primary`, `accent-ink`→`primary-foreground`,
   `danger`→`destructive`, `rounded-card`→`rounded-xl`. `muted` and `accent` now name
   backgrounds, so rename the old `text-muted` and `text-accent` before adding them.
3. Dark mode moves from the media query to a `dark` class: add
   `modules/app/theme-script.tsx` and render it in `app/layout.tsx` with
   `suppressHydrationWarning` on `<html>`.
4. Add `modules/app/workspace.tsx` and wrap the app with it and `LinkProvider` in
   `modules/app/providers.tsx`.
5. Replace `modules/shared/ui/card.tsx` with `Card` from `@tofound/ui`.
6. Update `DESIGN.md`, the **2ui first, tokens only** rule in `AGENTS.md` and the
   module list in `docs/ARCHITECT-WEB.md`.

`app/sample` and `modules/sample` are an example to copy from, not something an
existing project needs.

## 0.4.0 — template revision 3

Search engines and sharing. Add `lib/site.ts`, `app/sitemap.ts`, `app/robots.ts` and
`lib/__tests__/site.test.ts`; add `SITE_URL` to `lib/env.ts` and `.env.example`; in
`app/layout.tsx` add `metadataBase`, the title template, `alternates.canonical` and
`openGraph`; copy the **Search engines and sharing** section into
`docs/ARCHITECT-WEB.md`. List the project's own public pages in `publicPaths`. A project
that already has a sitemap, robots or canonical links keeps its own.

Set `SITE_URL` to the public `https://` address in the production build **before**
deploying this: without it `robots.txt` asks search engines to stay out.

## 0.3.0 — template revision 2

Docs only. `docs/ARCHITECT-WEB.md` gains a **Client speed** section (client-side
URL state, shared query definitions with intent prefetch, incremental paging,
self-stopping polls, typing outside React state, no setState in effects, shaped
skeletons, measure before restructuring). Copy the section into the project's
`docs/ARCHITECT-WEB.md`; no code change is required.

## 0.2.0 — template revision 1

Initial release; no earlier version to migrate. Requires bbs 1.118.0+ (catalog
`scaffold` support): bootstrap runs `create-next-app@latest`, adds
`@tanstack/react-query`, `zod`, `vitest` and current `@types/node`, sets the `dev`/`start`/`typecheck`/`test`
scripts, then overlays the starter files.

## How subsequent releases are applied

Same contract as [hono-bun](hono-bun.md#how-subsequent-releases-are-applied):
read the lock, apply only the listed edits while preserving product changes, run
the AGENTS.md **Verify** list plus a local browser check of `/` and a 404, then
advance the lock. Framework files that came from `create-next-app` are upgraded
with Next.js's own upgrade guide, not by re-running the scaffold.
