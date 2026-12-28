# 2build starters

Start a project your coding agent can run, change and verify. Each starter combines
a runnable stack with architecture guidance, checks, local QA and a 2build harness.

**Stable release:** `0.4.0`. Requires `bbs` 1.118.0+ (1.95.0+ for `0.1.0`), plus
Bun 1.3.14+ for `hono-bun` or Node.js 22+ and pnpm 10+ for `nextjs-pnpm`.
Bootstrap downloads a published release and verifies the generated project.

## Start with one agent prompt

```text
Create a new project named my-api using the hono-bun starter from 2build starters.
Use bbs bootstrap; install 2build for my current agent
following https://raw.githubusercontent.com/2found/2build/main/docs/install.md if
needed. Check bbs bootstrap --help exists and that its version meets the catalog.
Read the generated AGENTS.md, verify the local API with one successful and one
rejected request, then report the starter source/version and how to run the project.
Name any missing prerequisite. Do not commit, push or deploy.
```

## Commands

Use the latest stable starter, or pin a specific release:

```bash
bbs bootstrap my-api --template hono-bun
bbs bootstrap another-api --template hono-bun --version 0.2.0
bbs bootstrap my-web --template nextjs-pnpm
bbs starter check --dir my-api --json
```

For local starter development, use your installed CLI with a local checkout:

```bash
# From the directory containing the starter checkout:
bbs bootstrap my-api --source ./2build-starters --template hono-bun
```

Bootstrap refuses existing targets, installs frozen dependencies, runs typecheck,
tests and build, then publishes the generated directory. Failure leaves no project
behind. `--no-verify` generates files only and reports `verified: false`; readiness
has not been proved. Git init, remotes, commits and deployment are left to the caller.

## Available starters

Every generated project passes 2build's `harness-audit` out of the box: an
`AGENTS.md` that maps the architecture, design (when there is a UI), run, verify
and deploy/release owners; `.babysit/qa.yaml` with a non-happy-path flow; CI that
runs the same checks; and the `## 2build` agent pointers.

- **`hono-bun`** — Bun, Hono, TypeScript and Zod; a stateless example module;
  request IDs, logging, consistent errors; health/readiness routes; tests and CI.
  Architecture in `docs/ARCHITECTURE-API.md`. No database, auth, UI or external
  service is required.
- **`nextjs-pnpm`** — Next.js App Router, React, Tailwind v4, 2ui (`@tofound/ui`),
  TanStack Query and Zod. Bootstrap runs `create-next-app@latest`, then overlays the harness, a
  module-per-route app shell, design tokens (`DESIGN.md`), `apiFetch` for the API
  error envelope and TanStack Query load-limit defaults, with Vitest tests.
  `/sample` is a list and record panel to copy from. Architecture in
  `docs/ARCHITECT-WEB.md`. Needs registry access at bootstrap.

`common/` owns the stack-neutral harness files. `templates/` owns stack files and
each project's `AGENTS.md`. `catalog.json` owns the release version, template
revisions and scaffold/dev/verify command arrays. The CLI implementation lives in
`2found/2build`; skills are installed there, never vendored into a starter.

## Knowing about updates

Every generated project commits `.babysit/starter.lock.yaml`: source, catalog
release, template ID/revision and source Git commit. Local generation records a
SHA-256 snapshot digest instead of pretending it came from a published commit.

`bbs starter check --json` compares that lock against the latest stable GitHub
release, resolving its tag to a commit before reading the catalog. It reports an
update only when both the catalog release and this template's revision are newer.
The standard 2build skill preamble performs the same advisory check. JSON-only
telemetry callers must call `starter check` themselves.

Release data is cached in machine state for 24 hours. Network failures use stale
data when available and expose a warning; failed requests are throttled for 15
minutes. `--force` refreshes it. `bbs config set update_check false` suppresses
automatic checks. Explicit checks remain available. An offline result is not a
claim that the project is current.

Updates never overwrite generated code or advance its lock. Follow the cumulative
guide in `upgrades/`, preserve product-specific changes, verify the result, and
only then record the applied source/version/revision. Package dependency updates
are separate. A newer CLI/plugin is updated with `bbs update`; it does not update
the generated application.

## Maintainers

Run `python3 tests/harness.py` (static harness-audit contract for every template)
and `BBS_BIN=/absolute/path/to/bbs python3 tests/verify.py` from this repository.
`verify.py` creates real projects, runs their scaffold, frozen dependency install
and checks, applies the harness contract to the generated output, probes the built
local app including rejected inputs / a 404, and verifies overwrite refusal and
read-only update reporting.

CI checks the harness contract and the vendored template's frozen install,
typecheck, tests and build immediately.
Generated-project integration runs once the catalog's required CLI release is
published; until then that job is explicitly skipped with a workflow notice.
Use workflow dispatch on `main` to retry verification and publication after the CLI
release becomes available.

Release order: publish the required 2build CLI first, then update
`catalog.json.version` and push to `main`. CI verifies the template and generated
project, creates `vX.Y.Z` on that verified commit, and publishes a stable GitHub
release. Existing stable releases are skipped; a same-version documentation push
does not move the tag. Publication is serialized and cannot run after skipped or
failed integration. A tag left by a failed publication can be retried only when it
still names the verified commit. Manual `vX.Y.Z` tag pushes remain supported.
Stable tags/releases must remain immutable. Increment affected template revisions
and extend their upgrade guide for every applicable change; common harness edits
affect all templates that consume them. See AGENTS.md for the authoring contract.
