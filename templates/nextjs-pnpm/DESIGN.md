# Design System — __PROJECT_NAME__

The design authority for every visual or UI change. Seeded by the starter;
replace the palette and type with the product's own, but keep the rules.

Components come from **2ui** (`@tofound/ui`). Its contract ships with the installed
version: read `node_modules/@tofound/ui/UI_GUIDE.md` before using a component.

## Tokens

Defined once in [app/globals.css](app/globals.css): raw values on `:root` and
`.dark`, exposed to Tailwind through `@theme inline`. The names are the ones 2ui
reads, so changing a value restyles its components and yours together. The `dark`
class follows the system setting ([theme-script.tsx](modules/app/theme-script.tsx)).

| Utility | Use |
| --- | --- |
| `bg-background` | Page and panel ground |
| `bg-card` | Cards on that ground, rows |
| `bg-muted` | Wells, a row being edited |
| `text-foreground` / `text-muted-foreground` | Primary text / labels, captions |
| `text-primary`, `bg-primary text-primary-foreground` | The answer on a record, links, emphasis |
| `border-border`, `divide-border`, `border-input` | Dividers, card edges / field edges |
| `ring-ring` | Focus |
| `text-destructive` | Errors and destructive actions |
| `rounded-md` / `rounded-lg` / `rounded-xl` | Small controls / fields / cards, all from `--radius` |
| `font-sans` / `font-mono` | Text / code |

`--color-brand-25…900` is the ramp behind 2ui's brand buttons and badges. Change it
together with `--primary`; white on step 500 must stay at 4.5:1 or more. Button
colors are the `--btn-*` tokens of 2ui: set the token, never a color class.

## Rules

- **Reference tokens; never hardcode** a hex, rgb, radius or font family in a
  component. Need a new value? Add a token here and in `globals.css` first.
- **Reuse before building.** Look in 2ui first, then `modules/shared/ui/`. Build a
  component only when neither has it, and put one used by several features in
  `modules/shared/ui/`.
- Every screen works in light and dark: test both.
- Accessible by default: semantic elements (`button`, `a`, `label`), visible focus,
  text contrast ≥ 4.5:1, touch targets ≥ 44px, no information by color alone.
- Every data view designs its loading, empty and error states, not just the
  happy path. Loading keeps the shape of the content (`Skeleton`), empty says what
  will appear here (`EmptyState`), an error says what happened and offers a retry
  (`Alert`).
- Layout is mobile-first and works at 360px wide without horizontal scroll.
- Copy is short and specific; error messages say what happened and what to do.

## Panels and records

Details, edits and side tasks open in a panel over the current screen, not on a new
page. There is one stack for the whole app ([workspace.tsx](modules/app/workspace.tsx)).

- **A record answers first.** Top to bottom: who or what it is to the reader (one
  large line), up to five shortcuts, the facts, related records, then rare and
  destructive actions.
- **Ground and cards.** The panel has the page's ground; each block is one card on
  it. No card inside a card.
- **Show what is known.** A recorded fact is a row that opens in place; empty fields
  are gathered once as "+ Field" buttons. Never print "None" row after row.
- **Primary actions of a form** sit in `StackSheetActionBar`, below the scrolling
  body. A record has none.
- **Unsaved input is never lost silently.** The form calls `useStackSheetDraft`; the
  workspace asks before a close takes it.

`/sample` ([modules/sample](modules/sample/page.tsx)) shows all of this running,
with `?state=empty` and `?state=error`. Copy from it, then delete it.

Deviating from these rules needs an explicit product decision recorded here.
