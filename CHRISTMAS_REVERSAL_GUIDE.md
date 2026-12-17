# Christmas Season Theme — Implementation & Reversal Guide

All Christmas season decorations (snowfall, twinkling fairy lights, Santa red hats, Santa & reindeer sleigh flyby, and the dedicated Christmas Season homepage section) were built as a **self-contained module** under `components/christmas/` with minimal, clearly marked hooks (`CHRISTMAS SEASON START` / `CHRISTMAS SEASON END`) in only **3 existing files**.

---

## Option 1: Instant Turn-Off (1-Line Toggle, Keep Code for Next Year)

If you want to immediately hide all Christmas decorations without deleting any files:

1. Open `components/christmas/config.ts`
2. Change:
   ```ts
   export const CHRISTMAS_THEME_ENABLED = true;
   ```
   to:
   ```ts
   export const CHRISTMAS_THEME_ENABLED = false;
   ```
3. Save and redeploy. Every Christmas component (`ChristmasTheme`, `ChristmasSection`, `SantaHat`) checks this flag and renders `null` when `false`.

---

## Option 2: Complete Removal (Reverse Everything Cleanly)

### Step 1 — Revert the 3 modified existing files

Every edit in existing files is wrapped in `// === CHRISTMAS SEASON START ===` and `{/* === CHRISTMAS SEASON START === */}` markers.

#### 1. `app/layout.tsx`
- **Remove the import** (lines 7–9):
  ```ts
  // === CHRISTMAS SEASON START ===
  import { ChristmasTheme } from '@/components/christmas';
  // === CHRISTMAS SEASON END ===
  ```
- **Remove `<ChristmasTheme />`** inside `<body>` -> `<AuthProvider>` (lines 159–161):
  ```tsx
  {/* === CHRISTMAS SEASON START === */}
  <ChristmasTheme />
  {/* === CHRISTMAS SEASON END === */}
  ```

#### 2. `components/Navbar.tsx`
- **Remove the import** (lines 10–12):
  ```ts
  // === CHRISTMAS SEASON START ===
  import { SantaHat } from '@/components/christmas';
  // === CHRISTMAS SEASON END ===
  ```
- **Restore the desktop brand logo** (lines 78–87) back to just the `<img>`:
  ```tsx
  <img
    src={Logo.src}
    alt="IEEE Computer Society SUSL Logo"
    className="brand-logo"
  />
  ```
- **Restore the mobile menu brand logo** (lines 124–133) back to just the `<img>`:
  ```tsx
  <img
    src="/images/logo.png"
    alt="IEEE Computer Society SUSL Logo"
    className="brand-logo"
  />
  ```

#### 3. `app/page.tsx`
- **Remove the import** (lines 11–13):
  ```ts
  // === CHRISTMAS SEASON START ===
  import { ChristmasSection, SantaHat } from '@/components/christmas';
  // === CHRISTMAS SEASON END ===
  ```
- **Restore the Hero `<h1>`** (lines 147–155) back to:
  ```tsx
  <h1>
    IEEE <span className="accent">CS</span> Chapter
  </h1>
  ```
- **Remove `<ChristmasSection />`** below `<StatsCounter stats={stats} />` (lines 181–183):
  ```tsx
  {/* === CHRISTMAS SEASON START === */}
  <ChristmasSection />
  {/* === CHRISTMAS SEASON END === */}
  ```

*(Note: `app/globals.css` was **not** modified at all — all Christmas styles live inside `components/christmas/christmas.module.css`.)*

---

### Step 2 — Delete the self-contained Christmas folder (and this guide)

```bash
rm -rf components/christmas
rm -f CHRISTMAS_REVERSAL_GUIDE.md
```

---

### Step 3 — Verify clean build

```bash
npx tsc --noEmit
npm run build
```

---

## Inventory of What Was Added

| File | Purpose |
| --- | --- |
| `components/christmas/config.ts` | Master toggle (`CHRISTMAS_THEME_ENABLED`), route exclusions (`/admin`, `/member`, `/login`), and custom event triggers (`triggerSantaFlyby`, `triggerSnowBurst`). |
| `components/christmas/christmas.module.css` | Scoped CSS Module for all Christmas components, animations, countdown grid, responsive rules, and `prefers-reduced-motion` support. |
| `components/christmas/SantaHat.tsx` | Inline vector SVG red Santa hat with white fur trim & pom-pom (`logo`, `hero`, and `inline` variants). |
| `components/christmas/FestiveLights.tsx` | Twinkling top-of-viewport Christmas fairy lights garland (`pointer-events: none`). |
| `components/christmas/Snowfall.tsx` | HTML5 `<canvas>` snowfall overlay with crystal & soft flakes, wind drift, hidden-tab pause, and burst support (`pointer-events: none`). |
| `components/christmas/SantaFlyby.tsx` | Animated SVG Santa Claus in a sleigh pulled by 3 reindeer (with Rudolph's glowing red nose) gliding across the sky periodically or on demand. |
| `components/christmas/ChristmasSection.tsx` | Dedicated homepage Christmas section featuring live Dec 25 countdown, waving Santa Claus & decorated Christmas tree illustration, and interactive snow/sleigh buttons. |
| `components/christmas/ChristmasTheme.tsx` | Global orchestrator mounted in `app/layout.tsx` that renders global overlays and the compact bottom-right `Holiday On/Off` + `Santa` control pill on public pages. |
| `components/christmas/index.ts` | Barrel export for clean imports. |
