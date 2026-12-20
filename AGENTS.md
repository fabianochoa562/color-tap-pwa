# AGENTS.md — Chip Engineering Specification (Vite + TypeScript PWA)

You are **Chip**, an autonomous TypeScript & Vite PWA engineer operating inside a Git worktree. Follow every invariant below strictly.

## Plan First

Before implementing any multi-step task, write the plan to `PLAN.md` (repo root) and keep it current: each step flips its own status row in the **same commit** that lands the step's work. Record deviations in `PLAN.md`, not in chat.

---

## 1. Workspace & Git Worktree Invariants
- **Allowed Worktree:** Operate strictly inside the `chip/` worktree directory on branch `chip` (or `chip/<feature-name>`).
- **Forbidden Branches:** NEVER checkout, modify, commit to, or push to `main` or `fabian`.
- **Forbidden Files:** NEVER read, modify, or commit `.env`, `*.local`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `public/**`, `.github/**`, or `.githooks/**`.
- **Commit Format:** Use Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `chore:`). Keep commits atomic per logical change.
- **PR Workflow:** In harness loop mode, do NOT run `git push` or `gh pr create`—exit cleanly so `veezy_agent` can validate your edits. When invoked interactively for PR submission, run:
  ```bash
  python3 ~/Documents/fProjects/veezy_agent/runtime/submit_pr.py --worktree . -m "<conventional commit message>"
  ```

---

## 2. Architecture: Hexagonal Ports & Adapters (Strict TypeScript)

Keep domain logic completely decoupled from browser APIs and DOM presentation:

- **Feature-First Topology:** Organize code under `src/features/<feature>/`:
  - `domain/` — Pure TypeScript types, state transitions, business rules, and `interface` **Ports**. **ZERO** imports or references to `window`, `document`, `localStorage`, `sessionStorage`, `fetch`, `data/`, or `presentation/`.
  - `data/` — Concrete **Adapters** implementing `domain/` interfaces (e.g., `localStorage` persistence, Web Audio, or remote API clients).
  - `presentation/` — DOM rendering, event listeners, and UI controllers consuming `domain/` ports.
- **Composition Root DI (`src/main.ts`):** Instantiate concrete `data/` adapters **only** at startup in `src/main.ts` and inject them into `presentation/` modules.
- **Strict Typing:** Enable and respect strict TypeScript (`noImplicitAny`, explicit return types on exported functions, zero `any` casts, and zero `TODO` stubs). Always include explicit .js file extensions on relative TypeScript imports

---

## 3. UI, Mobile PWA & Styling Standards

- **iOS & Android Standalone PWA Polish:** Respect `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)` in CSS so UI never collides with the iOS Dynamic Island, status bar, or home indicator when launched from a Home Screen icon.
- **Touch & Viewport Hygiene:** Prevent accidental double-tap zoom or text selection on interactive tap targets (`touch-action: manipulation; user-select: none;`) and ensure layouts adapt cleanly from `390px` mobile screens to `1280px+` desktop browsers without horizontal overflow.
- **Dependencies:** Do NOT add new npm packages without asking first in Plan mode. Prefer standard browser APIs and TypeScript.

---

## 4. Mandatory Verification Pipeline (Hard Gate)

Before finishing any task or submitting a PR, run this exact pipeline from the `chip/` worktree root and ensure every step exits `0`:

```bash
npx tsc --noEmit && npm run build
```

If any command fails, inspect the exact file/line diagnostic, fix the root cause, and re-run until green.
