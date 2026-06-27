# Enterprise Cafeteria Superstore – Next.js Migration

## Goal
Transform the existing static prototype (HTML + CSS) into a full‑stack, enterprise‑ready **Next.js** application with modern UI, comprehensive documentation, Docker deployment, and automated tests.

## User Review Required
> [!IMPORTANT]
> Please confirm the following decisions:
> - **Project Bootstrap**: Create a new Next.js app in the current directory using `npx -y create-next-app@latest ./ --src-dir --no-eslint --no-tailwind`.
> - **Preserve Existing Files**: Keep the current HTML files and assets; they will be moved into appropriate `public/` and `src/styles/` locations.
> - **State Management**: Add a lightweight React Context for cart state.
> - **Backend Integration**: Keep the existing Python WSGI service as a separate Docker container; expose via proxy if needed.
> - **Testing**: Include Jest + React Testing Library unit tests and Playwright end‑to‑end tests.
> - **Docker**: Provide Dockerfile and optional `docker‑compose.yml`.

## Open Questions
- Do you prefer global CSS (`globals.css`) or CSS Modules for component styling?
- Should placeholder SVG icons be generated for missing images?
- Any additional environment variables for the backend API?

---
## Proposed Changes

### 1. Project Bootstrap
- Run `npx -y create-next-app@latest ./ --src-dir --no-eslint --no-tailwind` to scaffold a fresh Next.js project.
- Remove the default `pages` content and replace with our custom pages:
  - `src/pages/index.tsx` (Home)
  - `src/pages/menu.tsx`
  - `src/pages/bakery.tsx`
  - `src/pages/billboard.tsx`
  - `src/pages/coupons.tsx`
  - `src/pages/bill.tsx`
  - `src/pages/analytics.tsx`
- Add a `src/components/` folder with reusable UI components (Header, TabNav, ProductCard, etc.).
- Copy existing CSS from the HTML prototype into `src/styles/globals.css` and create CSS Modules where needed.

### 2. UI Migration
- Convert HTML markup to JSX (replace `class`→`className`, self‑close tags, escape quotes).
- Integrate the tab navigation as a React component using Next.js `Link` for navigation.
- Implement a minimal cart using a `CartContext` (add/remove items, total price).

### 3. Tooling Fixes
- The environment lacks PowerShell, so we will use `cmd.exe` for command execution. All `run_command` calls will be prefixed with `cmd /c`.
- Install dependencies with `npm ci` after scaffolding.
- Verify the dev server runs with `npm run dev`.

### 4. Documentation & Docker
- Add `README.md` with setup, Docker usage, and testing instructions.
- Create a multi‑stage Dockerfile for the Next.js frontend.
- Optionally add `docker-compose.yml` to spin up both frontend and Python backend.

### 5. Testing Setup
- Add `jest.config.js` and install testing libraries.
- Add `playwright.config.ts` and write basic end‑to‑end tests covering navigation and cart interactions.

---
## Verification Plan
- **Local Development**: `npm run dev` – ensure UI renders without errors.
- **Docker Build**: `docker compose up --build` – confirm containers start and site reachable at `http://localhost:3000`.
- **Unit Tests**: `npm test` – expect ≥ 80 % coverage.
- **E2E Tests**: `npm run test:e2e` – all scenarios pass.
- **Documentation Review**: Verify README renders correctly on GitHub.

---
*Once you confirm the open questions and review requirements, I will generate the task checklist and begin the migration.*
