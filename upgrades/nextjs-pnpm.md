# nextjs-pnpm upgrade guide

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
