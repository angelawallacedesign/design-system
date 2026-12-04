# AWD Design System — Architecture & Implementation Progress Report

**Date:** December 3, 2026  
**Repository:** `angelawallacedesign/design-system`  
**Core Objective:** Build a deterministic, 3-way synchronized design system and governance pipeline connecting a framework-neutral Contract, a vanilla HTML/CSS/JS UI Kit, a typed React/TypeScript UI Kit, and Figma—designed for multi-repo enterprise validation via `design-inspector`.

---

## 1. Where We Started vs. Where We Are Now

| Dimension | Starting Point | Current State |
| :--- | :--- | :--- |
| **System Concept** | Ad-hoc Figma-to-React component generation using AI prompts. | **Enterprise Multi-Repo Governance Architecture:** A deterministic 3-way pipeline where a machine-readable Contract governs both Web and React expressions, Figma components, and consumer apps (`portfolio-clean`, `portfolio-srvd`). |
| **Repository Topology** | Single-repo static HTML/CSS/JS UI kit inside `portfolio-clean` alongside portfolio pages. | **Dedicated Standalone Repository (`design-system`):** Cleanly separated into `contract/`, `web-ui-kit/`, `react-ui-kit/`, and root `AGENTS.md` governance rules. |
| **Component Manifest & IDs** | Separate, drifting ID conventions between `web-ui-kit/components.js` and placeholder React arrays. | **Locked Single Source of Truth (`contract/manifest.ts`):** 38 immutable slug IDs (`awd-button-primary` through `awd-pattern-case-media`) typed via `contract/schema.ts` and shared across all layers. |
| **React / TypeScript App** | Non-existent; needed Vite setup, CSS cascade preservation, and registry UI. | **Live Local Vite + React + TS Application (`react-ui-kit/`):** Renders all 38 contract rows, preserves the 15-file external CSS cascade, and includes the sequential **RUN Sync** workflow UI. |
| **Component Conversion** | 0 React components converted. | **Row 1 (`awd-button-primary`) Converted:** Strictly typed polymorphic component (`<button>` / `<a>`) with variant support (`default`, `intro`, `small`), `data-awd-id` telemetry attributes, and live preview rendering in the table. |

---

## 2. Current Repository Architecture (`design-system/`)

The repository root has been intentionally kept minimal so human engineers, security reviewers, and AI agents (Cursor, Claude Code, OpenAI Codex) can immediately parse the system boundaries:

```text
design-system/
├── AGENTS.md                           # Machine-readable AI workflow, MCP, & build-gate rules
├── README.md                           # Repository documentation
├── .gitignore                          # Excludes node_modules/, dist/, and local env artifacts
│
├── contract/                           # LAYER 1: FRAMEWORK-NEUTRAL SOURCE OF TRUTH
│   ├── schema.ts                       # Core TypeScript interfaces (ManifestItem, ContractEntry, LifecycleState)
│   └── manifest.ts                     # All 38 locked component & pattern IDs + metadata
│
├── web-ui-kit/                         # LAYER 2A: VANILLA HTML / CSS / JS EXPRESSION
│   ├── ui-kit.html                     # Canonical HTML reference table
│   ├── ui-kit.css                      # UI kit layout styles
│   ├── components.js                   # Legacy runtime manifest & preview definitions
│   └── legacy-styles/                  # 14 canonical token, utility, layout, & module stylesheets
│
└── react-ui-kit/                       # LAYER 2B: REACT / TYPESCRIPT EXPRESSION & DOCS APP
    ├── index.html                      # Vite entry document
    ├── package.json                    # React 18+, TypeScript, & Vite configuration
    ├── tsconfig.json / tsconfig.*.json # Configured to compile both `src/` and `../contract/`
    ├── vite.config.ts                  # Scoped dev server (`fs.allow` for `../contract` & `../web-ui-kit`)
    └── src/
        ├── main.tsx                    # App entry point
        ├── App.tsx                     # Master Component Registry table + row-by-row RUN Sync workflow
        ├── data/
        │   └── componentRegistry.ts    # Adapter mapping `contract/manifest.ts` to live React previews
        ├── styles/
        │   └── ui-kit-imports.css      # Imports all 15 external stylesheets in exact cascade order
        └── components/
            └── AwdButtonPrimary/       # First converted React component (`awd-button-primary`)
                ├── AwdButtonPrimary.tsx
                └── index.ts
```

---

## 3. Key Technical Milestones Completed

1. **Contract Layer & Locked Slug IDs (`contract/`):**
   * Formalized `ManifestItem` and `ContractEntry` types in `contract/schema.ts`.
   * Migrated all 38 component and pattern definitions into `contract/manifest.ts` with immutable `awd-*` IDs (`awd-button-primary`, `awd-link-text`, etc.) that serve as the join key across HTML DOM (`data-awd-id`), React components (`@awdId` + `data-awd-id`), Figma component descriptions, and `design-inspector` audits.
2. **External CSS Cascade Preservation (`ui-kit-imports.css`):**
   * Imported all 15 external stylesheets from `web-ui-kit/` in exact specificity order (`global-tokens.css` → `tokens.css` → `awd-design-system.css` → module styles → `ui-kit.css`) without rewriting styles into utility classes.
   * Added root visibility overrides (`opacity: 1`, `visibility: visible`) so the React app renders cleanly without legacy portfolio reveal scripts.
3. **Interactive Registry & Sequential Sync UI (`App.tsx` & `componentRegistry.ts`):**
   * Connected `componentRegistry.ts` directly to `contract/manifest.ts` so all 38 rows populate dynamically.
   * Implemented the human-initiated **RUN Sync** workflow bar, which steps through rows sequentially with inline loading spinners while checking production code and Figma node parity.
4. **First Production React Component (`AwdButtonPrimary`):**
   * Built a strictly typed discriminated-union component (`AwdButtonPrimaryAsButton | AwdButtonPrimaryAsAnchor`) supporting `default`, `intro`, and `small` variants.
   * Wired `AwdButtonPrimary` into `reactComponentPreviews` so Row 1 renders live interactive **`Featured work`** and **`Contact`** buttons in the registry table.

---

## 4. Immediate Next Steps (Roadmap)

### Phase 1: Complete Component Conversions (Rows 2–38)
* **Next Up — Row 2 (`awd-link-text`):** Convert `<a class="text-link">LinkedIn Profile ↗</a>` into `src/components/AwdLinkText/` and register its live preview in `componentRegistry.ts`.
* Continue row-by-row gated conversions from `web-ui-kit/ui-kit.js` into typed `.tsx` components, exporting each through a root `src/index.ts` barrel for npm package readiness (`@angelawallacedesign/ui-kit`).

### Phase 2: Upgrade `App.tsx` to the 3-Mode `DI Component Registry` Wireframe
* Add the top-level **Mode Switcher** (`Contract` | `Web` | `React`) to toggle between raw contract specs, live Web UI kit previews, and live React previews.
* Add the **Kit Version Selector** (`AWD 2.0` / `AWD 1.3`), **3-Dot Lifecycle Status Indicator** (`Active`, `Phasing out`, `Deprecated`), and **Sources Checklist** (`GitHub ↗`, `Figma ↗`, `AWD Portfolio` modal).

### Phase 3: Wire Live Verification & Cross-Repo Inspection (`design-inspector`)
* Connect the `/api/verify-sync` dev middleware in `vite.config.ts` to run automated TypeScript checks, production build verification, Playwright pixel-diff comparisons (`<= 0.5%`), and Figma MCP description ID checks when clicking **RUN Sync**.
* Connect `design-inspector` to audit `design-system` against consumer applications (`portfolio-clean` and `portfolio-srvd`).
