# AGENTS.md

## Project Goal
Build a **React + TypeScript UI Kit Web Application** whose default landing page (`/`) displays a master Component Table. Each row renders the live converted React component alongside its unique Component ID (`AWD-CMP-XXX`), links to its GitHub source, its Figma component node, and an automated Code-to-Figma sync status.

---

## Source of Truth (HTML UI Kit + External CSS)
- **HTML Kit:** `ui-kit/ui-kit.html` (contains component markup organized in a table)
- **External Stylesheets (Load in Exact Cascade Order):**
  1. `shared/css/global-tokens.css`
  2. `shared/css/global-components.css`
  3. `shared/css/utilities.css`
  4. `shared/css/motion.css`
  5. `css/tokens.css`
  6. `css/main.css`
  7. `css/components.css`
  8. `css/awd-design-system.css`
  9. `css/work-gallery.css`
  10. `css/case-study-layout.css`
  11. `css/navigation-drawer.css`
  12. `modules/progress-pagination/progress-pagination.css`
  13. `modules/contact-form/contact-form.css`
  14. `awd-lab/modules/surface-node/surface-node.css`
  15. `ui-kit/ui-kit.css`
- **Target Component Directory:** `src/components/[ComponentName]/`
- **Component Registry:** `src/data/componentRegistry.ts`
- **Default Table View:** `src/App.tsx`

---

## Figma ID Verification Contract
- Every component in `src/data/componentRegistry.ts` has a unique `componentId` (e.g., `AWD-CMP-001`).
- That exact ID must appear in the **Description box** of the corresponding Figma component (`figmaNodeId`).
- During verification, inspect the Figma node via Figma MCP (`get_metadata` / `get_design_context`) and confirm the description contains `componentId`.

---

## Conversion Rules (Zero-Guesswork Policy)
1. **Reuse External CSS Directly:** Import all 15 stylesheets in `src/styles/ui-kit-imports.css` in exact cascade order. Do NOT rewrite styles into Tailwind or inline styles.
2. **HTML-to-JSX Refactoring:** Convert HTML attributes (`class` -> `className`, `for` -> `htmlFor`), extract table variations into strict TypeScript union props, and never use `any`.

---

## Mandatory Gated Workflow (One Component at a Time)
Never convert multiple components in a single run. For each requested row:
1. **Convert:** Create `src/components/[ComponentName]/[ComponentName].tsx` and `index.ts`.
2. **Register:** Add or update the component entry in `src/data/componentRegistry.ts`.
3. **Verify (Deployment Protections):** Run `npm run typecheck` and `npm run build` (plus Playwright visual parity check when configured).
4. **Report & Pause:** Output a concise **PASS / FAIL** summary and **STOP** for human review before starting the next row.
