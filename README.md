# AWD Design System — React & TypeScript UI Kit App

A Vite + React + TypeScript application that turns your HTML UI Kit into a living Component Registry. By default, the app renders a master table displaying each converted React component, its unique tracking ID (`AWD-CMP-XXX`), links to GitHub and Figma, and an interactive **RUN Sync** verification workflow.

---

## Directory Structure

```text
awd-ui-kit/
├── AGENTS.md                        # Instructions for Codex & Claude Code
├── README.md                        # Setup, build, and troubleshooting guide
├── index.html                       # Vite HTML entry point
├── package.json                     # Dependencies & npm scripts
├── tsconfig.json                    # TypeScript root config
├── tsconfig.app.json                # App TypeScript strict settings
├── tsconfig.node.json               # Vite Node TypeScript settings
├── vite.config.ts                   # Vite bundler configuration
└── src/
    ├── App.tsx                      # Default Component Table & RUN Sync workflow
    ├── main.tsx                     # React entry point & stylesheet loader
    ├── components/                  # Converted React components (one folder each)
    ├── data/
    │   └── componentRegistry.ts     # Component IDs, GitHub paths, Figma links, status
    └── styles/
        └── ui-kit-imports.css       # Cascade-ordered imports of your 15 CSS files
```

---

## Architecture Decision: Dedicated Repo vs. Inside `portfolio-clean`

Before running `npm install`, choose one of these two repository setups:

### Option A: Standalone Dedicated Repo (Recommended for Long-Term Maintenance)
Create a separate repository (e.g., `angelawallacedesign/awd-ui-kit`) for this React + Vite app.
- **Why it is cleaner:** Your existing `portfolio-clean` repository is a static HTML/CSS/JS site with top-level folders (`css/`, `shared/`, `modules/`, `awd-lab/`, `docs/`). Adding `node_modules/`, `package.json`, `vite.config.ts`, and React build outputs directly into the root of `portfolio-clean` can clutter your static portfolio deployment and cause path conflicts on hosts like GitHub Pages or Netlify.
- **How to handle the 15 CSS files:** Copy `shared/`, `css/`, `modules/`, `awd-lab/`, and `docs/ui-kit.css` into a `src/legacy-styles/` folder inside the new repo (or sync them via a small script), and keep `GITHUB_REPO_BASE` in `src/data/componentRegistry.ts` pointing to either repo.

### Option B: Inside `portfolio-clean` (Subfolder `ui-kit/`)
Keep everything in `angelawallacedesign/portfolio-clean`, **but place this React app inside a dedicated subfolder** such as `portfolio-clean/ui-kit/` rather than the repo root.
- **Why a subfolder is required:** Placing Vite's `index.html` at the root of `portfolio-clean` would overwrite your portfolio's existing `index.html` homepage!
- **How paths work:** Inside `portfolio-clean/ui-kit/`, the relative paths in `src/styles/ui-kit-imports.css` (`../../shared/css/...`, `../../css/...`) resolve directly to your existing portfolio stylesheets without copying files.

| Criteria | Dedicated Repo (`awd-ui-kit`) | Subfolder in `portfolio-clean/ui-kit/` |
| :--- | :--- | :--- |
| **Protects Portfolio Homepage (`index.html`)** | Yes (completely isolated) | Yes (as long as it stays inside `ui-kit/`) |
| **Deployment & CI/CD** | Independent Vercel/Netlify build | Requires subfolder build config (`base: '/ui-kit/'`) |
| **CSS File Sharing** | Requires copying/syncing CSS folders | Reads `../css` and `../shared` directly |
| **Recommended For** | Scaling into a reusable multi-project UI kit | Keeping portfolio + UI kit in one git history |

---

## Step-by-Step Setup in VS Code Terminal

### Step 1: Open Your Repository in VS Code
1. Open **VS Code**.
2. Open the integrated terminal (**Terminal -> New Terminal** or `` Ctrl+` `` / `` Cmd+` ``).
3. Clone or navigate to your repository:
   ```bash
   git clone https://github.com/angelawallacedesign/portfolio-clean.git
   cd portfolio-clean
   ```
   *(If using a dedicated repo, clone that new repo instead.)*

### Step 2: Unzip the Starter Files
1. Extract this zip archive into:
   - `portfolio-clean/ui-kit/` (if keeping inside `portfolio-clean`), **OR**
   - The root folder of your dedicated `awd-ui-kit` repository.
2. Verify in VS Code's Explorer sidebar that `package.json`, `vite.config.ts`, `index.html`, and `src/` are inside that folder.

### Step 3: Verify Your CSS Paths
Open `src/styles/ui-kit-imports.css` and make sure the `@import` paths point to your actual `shared/`, `css/`, `modules/`, `awd-lab/`, and `docs/` directories:
- If placed in `portfolio-clean/ui-kit/`, the paths in `src/styles/ui-kit-imports.css` (`../../shared/css/...`) already match your repo structure.
- If placed in a standalone repo, copy those CSS folders into `src/legacy-styles/` and update `../../` to `../legacy-styles/`.

### Step 4: Install Dependencies & Start Vite
In your VS Code terminal (inside the folder containing `package.json`), run:
```bash
npm install
npm run dev
```
Vite will start the local server and open `http://localhost:5173` in your browser showing the **AWD Design System — Component Registry** table.

### Step 5: Link Your Figma Component IDs
1. Open your Figma design file and click a component (e.g., Primary Button).
2. In Figma's right-hand properties panel, find the **Description** box and paste its unique ID from `src/data/componentRegistry.ts` (for example, `AWD-CMP-001`).
3. Copy the component's Figma URL (**Right-click -> Copy/Paste as -> Copy link to selection**) and paste it into `figmaUrl` in `src/data/componentRegistry.ts`.
4. Click **RUN Sync** at the top of your local web app to watch each row run its verification pass.

### Step 6: Run Production Build Checks & Commit to GitHub
Before pushing changes to GitHub, run the typecheck and production build gates:
```bash
npm run typecheck
npm run build
```
Once `dist/` builds with zero errors, commit and push from VS Code's Source Control tab or terminal:
```bash
git add .
git commit -m "Initialize React UI Kit component registry app"
git push origin main
```

---

## Troubleshooting

### 1. Vite Error: `Failed to resolve import "../../shared/css/global-tokens.css"`
- **Cause:** The relative path in `src/styles/ui-kit-imports.css` does not match where `shared/` and `css/` live on disk.
- **Fix:** Check how many folders deep `src/styles/` is from your root `css/` and `shared/` folders. If your app is at `portfolio-clean/ui-kit/`, `src/styles/` is 3 levels deep (`../../../shared/css/global-tokens.css`). Adjust `../../` to `../../../` in `src/styles/ui-kit-imports.css`.

### 2. Accidentally Overwriting `portfolio-clean/index.html`
- **Cause:** Extracting the zip directly into the root of `portfolio-clean` instead of `portfolio-clean/ui-kit/`.
- **Fix:** Immediately run `git checkout -- index.html` in the VS Code terminal to restore your portfolio homepage, then move `package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`, and `src/` into `portfolio-clean/ui-kit/`.

### 3. CSS Cascade / Styling Looks Different From `ui-kit.html`
- **Cause:** One of the 15 stylesheets was imported out of order, or a CSS file references relative background images/fonts (`url(../assets/...)`) that moved.
- **Fix:** Keep the exact 15-line order in `src/styles/ui-kit-imports.css` (`global-tokens.css` first, `ui-kit.css` last). Vite automatically rewrites relative `url(...)` paths inside imported `.css` files as long as the referenced asset files exist at that relative path on disk.

### 4. Clicking `RUN Sync` Shows `ID AWD-CMP-002 missing in Figma description`
- **Cause:** Either the local `/api/verify-sync` agent middleware is not running yet (so the table uses its built-in fallback check), or `figmaDescriptionIdMatched` is `false` in `src/data/componentRegistry.ts`.
- **Fix:** Paste the exact `componentId` into the Figma component's description box, then ask Codex or Claude Code to run a verification check against that Figma node and update `src/data/componentRegistry.ts`.

### 5. Deploying `portfolio-clean/ui-kit/` to GitHub Pages or Vercel
- **Fix:** If hosting the UI kit under a subpath like `angelawallace.net/ui-kit/`, add `base: '/ui-kit/'` inside `vite.config.ts` so compiled JS and CSS bundles load from `/ui-kit/assets/` instead of the domain root.
