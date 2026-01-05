# Nazar Restaurant & Bakery — Project Context (Single Source of Truth)

## 1) Project Goal
A modern, fast landing website for Nazar Restaurant & Bakery (West Haven, CT) with clear navigation and conversion CTAs (Pickup / Delivery / View Menu).

## 2) Tech Stack
- Vite + React + TypeScript
- React Router DOM
- Tailwind CSS
- Project structure uses Layout (shared NavBar + Footer + Outlet).

## 3) Routing / Layout Rules
- Routes inside Layout show: NavBar + Footer + page content via `<Outlet />`.
- Example Layout routes: `/`, `/menu`, `/contact`, `/gallery`, `/reviews`, `/about` (as applicable).
- A route defined outside Layout (example `/order`) does NOT automatically show NavBar/Footer.
- NavBar active style uses underline + pill background.

## 4) Styling Decisions (DO NOT change without asking)
### Brand palette (tailwind.config.js)
- Colors are nested under `colors.brand.*`
- Valid Tailwind classes include:
  - `bg-brand-bg`, `bg-brand-primary`, `bg-brand-primaryHover`, `bg-brand-primarySoft`
  - `text-brand-ink`, `border-brand-border`, etc.
- IMPORTANT: `bg-brand` is NOT a valid class because colors are nested.

### Header / NavBar
- Header background: `bg-brand-bg/90` with `backdrop-blur`
- Header border: `border-b border-brand-border`
- Logo tile:
  - Background: `bg-brand-primary`
  - Hover: `hover:bg-brand-primaryHover`
  - Text: white
- Brand text in header:
  - "Nazar" and "Restaurant & Bakery" displayed as two lines

### Active Nav link
- Uses pill + border + subtle ring/shadow
- Also shows a bottom underline using Tailwind `after:` pseudo-element
- Home link uses `end` to avoid being active on all routes

## 5) File / Folder Structure (current)
- `src/components/`
  - `NavBar.tsx` (acts as Header)
  - `Layout.tsx` (NavBar + Outlet + Footer)
  - `Footer.tsx`
- `src/pages/` contains routed pages (Home/Menu/Contact/etc.)
- `public/` currently contains images; planned migration to `src/assets/` later.

## 6) Current Known Issues / Notes
- If Console shows "No routes matched location '/PASTE_YOUR_EMBED_URL_HERE'":
  - It usually means browser is at that path OR App.tsx has a redirect/catch-all.
  - Search in project for: `PASTE_YOUR_EMBED_URL_HERE`, `Navigate`, `useNavigate`, or `path="*"`.

## 7) Working Agreement for ChatGPT
When continuing work:
1. Prefer existing stack/tools; do not introduce new frameworks unless requested.
2. Before suggesting changes, assume the above decisions are correct and must be preserved.
3. Provide changes as small “before → after” edits when possible.
4. If a change is risky, suggest a Git checkpoint first.

## 8) Git / Rollback Plan (to prevent losing progress)
- Initialize repo if not already:
  - `git init`
  - `git add .`
  - `git commit -m "baseline: working site"`
- Work on a branch:
  - `git checkout -b menu-changes`
- Commit small working steps often.
- If something breaks, recover quickly:
  - `git reset --hard HEAD`
