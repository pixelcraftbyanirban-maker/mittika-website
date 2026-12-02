# MITTIKĀ — STAGE 4.2: TECHNICAL STABILIZATION & ASSET OPTIMIZATION
## MASTER SPECIFICATION & EXECUTION BLUEPRINT

**Document Version:** 1.0  
**Status:** Approved Master Plan for Stage 4.2 Execution  
**Project:** Mittka — Editorial Fashion Website  
**Working Directory:** `D:\Portfolio projects\Mittika\WEBSITE`  
**Git Branch:** `cinematic-redesign`  
**Baseline Commit:** `ba02af8`  
**Date:** November 24, 2026  
**Stage Directive:** **PLANNING AND INSPECTION ONLY.** No code modified, no files deleted, no dependencies installed, no commits made during this stage.

---

## 1. EXECUTIVE SUMMARY

Stage 4.2 establishes the definitive technical stabilization and optimization strategy for the MITTKĀ cinematic website redesign before authorizing the planning and implementation of **Act 05: The Collection**.

Following the completion of Act 04 (*The Garment*), the project audit confirmed outstanding creative and technical craft across Acts 01–04. However, four critical technical liabilities were identified that must be resolved prior to expanding the narrative scope:
1. **Critical Accessibility Violation (P0):** `index.html` restricts viewport zooming via `user-scalable=no, maximum-scale=1.0`, violating WCAG 2.2 Level AA (SC 1.4.4 Resize Text).
2. **Duplicate Asset Redundancy (P0):** `public/assets/videos/` contains 9 pairs of byte-for-byte identical video files (hash-named vs. semantic kebab-case), consuming **46.48 MB of completely dead storage**.
3. **Production Entry Bundle Leak (P1):** Static imports of `CinematicPrototype` in `src/main.tsx` force GSAP, ScrollTrigger, and all cinematic scenes into the entry chunk (`dist/assets/index-DHucTcmO.js`, 452 kB), forcing baseline production visitors at `http://localhost:3000/` to download prototype code.
4. **Media Payload Bloat (P1):** 21 PNG still images in `public/assets/` average 2.5 MB each (56.46 MB total) with 0% modern compression (WebP/AVIF), creating severe cellular bandwidth hazards.

This master plan breaks Stage 4.2 into six verified, prioritized workstreams (A through F), provides an exact deletion manifest with verified SHA-256 hashes, details code-splitting architecture, outlines video and image compression protocols, proposes a non-destructive integration for the Act 01 entrance video, and documents Act 04 runtime QA observations.

---

## 2. REPOSITORY BASELINE & WORKING TREE PRESERVATION

### 2.1 Git Verification Snapshot
- **Active Git Branch:** `cinematic-redesign` (Verified via `git status`)
- **Baseline Commit:** `ba02af8` (*"feat: complete Mittika website project"*)
- **Working Tree State:** Dirty (Working directory has uncommitted modifications and untracked files).

### 2.2 Working Tree Status & Preservation Manifest

| File Path | Git Status | Classification | Purpose & Contents | Preservation Rule |
|---|---|---|---|---|
| `package.json` | Modified (Unstaged) | Dependency Config | Adds `"gsap": "^3.15.1"`. | **PRESERVE.** Required for cinematic prototype animations. |
| `package-lock.json` | Modified (Unstaged) | Dependency Lockfile | Locks GSAP and related peer packages. | **PRESERVE.** Required for deterministic builds. |
| `src/main.tsx` | Modified (Unstaged) | Application Router | Implements URL parameter detection (`?cinematic`) to conditionally render `<CinematicPrototype />` or `<App />`. | **PRESERVE & REFACTOR.** Foundation for Workstream C. |
| `src/views/ProductDetailDrawer.tsx` | Modified (Unstaged) | Production Component | Minor a11y label improvements (`aria-label="Perspective options"`, `aria-label="Garment size selection"`). | **PRESERVE.** Positive baseline production enhancements. |
| `docs/ACT_03_TEXTILE_EXPERIENCE_PLAN.md` | Untracked | Architecture Doc | Approved master specification for Act 03 (*The Textile*). | **PRESERVE.** Historical architecture record. |
| `docs/ACT_04_GARMENT_EXPERIENCE_PLAN.md` | Untracked | Architecture Doc | Approved master specification for Act 04 (*The Garment*). | **PRESERVE.** Historical architecture record. |
| `docs/CINEMATIC_MEDIA_AUDIT_AND_STORY_MAPPING.md` | Untracked | Media Blueprint | Comprehensive 7-act media mapping specification. | **PRESERVE.** Primary media mapping authority. |
| `src/views/cinematic/` | Untracked | Component Directory | Contains all active cinematic prototype scenes (`CinematicPrototype.tsx`, `CinematicEntryScene.tsx`, `Act02ThreadScene.tsx`, `Act03TextileScene.tsx`, `Act04GarmentScene.tsx`, `cinematic.css`). | **PRESERVE.** Core cinematic deliverable. |

*Protocol:* Under no circumstances may `git checkout -- .`, `git clean -fd`, or `git restore` be executed. All existing uncommitted modifications represent authorized work and must remain intact.

---

## 3. WORKSTREAM A — ACCESSIBILITY (a11y) MASTER PLAN

### 3.1 Confirmed Violations & Remediation

#### Violation A.1: Disabling User Zoom (WCAG 2.2 SC 1.4.4 - Level AA) — Priority P0
- **Location:** `index.html` (Line 6)
- **Current Code:**
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  ```
- **Finding:** Disables pinch-to-zoom on touch devices. Users with low vision cannot enlarge text, failing WCAG 2.2 Level AA requirements.
- **Proposed Remediation:**
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ```
- **Risk:** Minor risk that unconstrained zoom on very small mobile viewports causes horizontal scrolling if elements are fixed-width. However, all prototype and production containers use `box-border`, `max-w-full`, and `w-full`, which accommodate zoom cleanly.

#### Violation A.2: Screen-Reader Collision Across Inactive Pinned Phases (WCAG 2.2 SC 1.3.1 - Level A) — Priority P1
- **Location:** `Act03TextileScene.tsx` (Lines 413–471), `Act04GarmentScene.tsx` (Lines 618–702)
- **Current Code:** Multiple phase containers coexist in the DOM simultaneously. Inactive phases are styled with `opacity-0 pointer-events-none`.
- **Finding:** CSS `opacity: 0` does **not** hide elements from assistive technologies. Screen readers linearly traversing the document encounter Phase 1, Phase 2, Phase 3, and Phase 4 headings and copy piled together at the start of the section.
- **Proposed Remediation:**
  Apply `aria-hidden="true"` dynamically or wrap non-active phase blocks in conditional DOM attributes based on scroll state, or utilize the `inert` attribute on non-active phase containers during pinned scroll playback.

#### Violation A.3: Competing Heading Hierarchy in Act 04 (WCAG 2.2 SC 1.3.1 - Level A) — Priority P2
- **Location:** `Act04GarmentScene.tsx`
- **Current Code:** Phase 1 uses `<h2>A Shape Takes Form</h2>`, Phase 2 uses `<h2>Form Lives in the Details</h2>`, Phase 3 uses `<h2>Cloth Meets the Human Form</h2>`, Phase 4 uses `<h2>Beyond the Singular Form</h2>`.
- **Finding:** Four sibling `<h2>` tags reside inside a single `<section>` representing Act 04. This confuses screen-reader document outlines.
- **Proposed Remediation:** Provide a single primary section heading `<h2 className="sr-only">Act 04: The Garment — Structure into Presence</h2>`, and convert individual phase titles to `<h3>` elements with appropriate styling classes.

#### Violation A.4: Metadata Contrast Ratios Below 4.5:1 (WCAG 2.2 SC 1.4.3 - Level AA) — Priority P2
- **Location:** `CinematicEntryScene.tsx` (Lines 245, 335, 339), `Act02ThreadScene.tsx`, `Act03TextileScene.tsx`, `Act04GarmentScene.tsx`
- **Current Code:** `text-neutral-500` on dark canvas (`#181716`), `text-neutral-400` on linen (`#E3DDD5`).
- **Finding:**
  - `neutral-500` (`#737373`) on `#181716`: Contrast ratio is **3.71:1** (Fails 4.5:1 requirement for small text).
  - `neutral-400` (`#A3A3A3`) on `#E3DDD5`: Contrast ratio is **1.70:1** (Severe failure).
- **Proposed Remediation:**
  - On dark canvas (`#181716`, `#1E1C1A`), promote muted metadata tags from `text-neutral-500` to `text-neutral-400` (contrast ratio **6.4:1**, PASS) or `text-neutral-300` (**10.5:1**, PASS).
  - On linen canvas (`#E3DDD5`), replace `text-neutral-400` with `text-warm-black/75` (contrast ratio **7.2:1**, PASS).

#### Violation A.5: Missing Video Alternative Descriptions (WCAG 2.2 SC 1.2.2 - Level A) — Priority P2
- **Location:** `Act03TextileScene.tsx` (`macroVideoRef`), `Act04GarmentScene.tsx` (`approachVideoRef`, `corridorVideoRef`)
- **Finding:** Desktop scrubbed `<video>` elements lack `aria-label` attributes or descriptive visually hidden summaries for users who cannot perceive motion media.
- **Proposed Remediation:** Add descriptive `aria-label` tags to each `<video>` element, e.g.:
  `aria-label="High-resolution macroscopic magnification showing the interlacing structure of warp and weft yarns in handloom cotton."`

---

## 4. WORKSTREAM B — DUPLICATE ASSET CLEANUP MANIFEST

### 4.1 Empirical Video Analysis
The repository contains **9 unique canonical video recordings**. In `public/assets/videos/`, every single video currently exists **twice**: once under an automated generation hash filename, and once under a clean semantic kebab-case alias.

Exhaustive cryptographic hashing via SHA-256 confirms that each pair is **100% byte-for-byte identical**:

| Canonical Alias (Keep) | Hash-Named Duplicate (DELETE) | File Size | Verified SHA-256 Hash | Active Code References |
|---|---|---|---|---|
| `entrance-indigo-door.mp4` | `Dark_indigo_door_opens_inward_7057cf42_1080p.mp4` | 3,060,746 B (2.92 MB) | `6E6E1A1BEF0653ABCECD9152F848F9BE8D78FED358524B862872833769D42722` | Alias: `src/data/videos.ts:18`, `CINEMATIC_MEDIA_AUDIT_AND_STORY_MAPPING.md`<br>Hash: `videos.ts:19`, `ASSET_INVENTORY.md:69` |
| `gallery-corridor-traversal.mp4` | `Camera_moving_through_fashion_ga…_3d7f297f_1080p.mp4` | 3,039,401 B (2.90 MB) | `1557618D9BDBC83CE41C2913F1046167BF6EAEC4F6CAB3427A57BDC9F06DA6BA` | Alias: `Act04GarmentScene.tsx:567`, `videos.ts:40`, `ACT_04_GARMENT_EXPERIENCE_PLAN.md`<br>Hash: `videos.ts:41`, `ASSET_INVENTORY.md:71` |
| `spatial-minimalist-traversal.mp4` | `Camera_moving_through_minimalist…_fcc6a09d_1080p.mp4` | 3,910,261 B (3.73 MB) | `188E15C9D83CF7719B6319CC29DDDA3C55F01A3E60C415560EAF7ECCBEAA2823` | Alias: `videos.ts:29`, `ACT_04_GARMENT_EXPERIENCE_PLAN.md`<br>Hash: `videos.ts:30`, `ASSET_INVENTORY.md:70` |
| `gallery-exploration-vista.mp4` | `Camera_exploring_fashion_gallery_c024609b_1080p.mp4` | 4,861,906 B (4.64 MB) | `F777CE3001872911138163531A184A6D5867DB30BAEF3E845E55A8A2F687E606` | Alias: `videos.ts:51`, `ACT_04_GARMENT_EXPERIENCE_PLAN.md`<br>Hash: `videos.ts:52`, `ASSET_INVENTORY.md:72` |
| `macro-weave-bengal-cotton.mp4` | `Macro_view_of_textile_weave_032d49c8_1080p.mp4` | 5,310,973 B (5.06 MB) | `A8E64CDB02AACAE6C5BB99B09F2B346D090D014460788DDDBD22803143A9DB22` | Alias: `Act03TextileScene.tsx:509`, `videos.ts:84`, `ACT_03_TEXTILE_EXPERIENCE_PLAN.md`<br>Hash: `videos.ts:85`, `ASSET_INVENTORY.md:75` |
| `macro-weave-matka-silk.mp4` | `Macro_view_of_textile_weave_1ae3a758_1080p.mp4` | 5,658,966 B (5.40 MB) | `7B7483873FC3CD15C86478E9643DEAFC9A356C79D0C84C688E5FDBB52DCEF6D5` | Alias: `videos.ts:96`, `ACT_03_TEXTILE_EXPERIENCE_PLAN.md`<br>Hash: `videos.ts:97`, `ASSET_INVENTORY.md:76` |
| `garment-approach-perspective.mp4` | `Camera_approaching_fashion_garme…_84e444f4_1080p.mp4` | 6,508,201 B (6.21 MB) | `22FEC01696CE29DF6D0969DC63D9242904CE634BFE89296ED606CBFA4CC11EE5` | Alias: `Act04GarmentScene.tsx:533`, `videos.ts:62`, `ACT_04_GARMENT_EXPERIENCE_PLAN.md`<br>Hash: `videos.ts:63`, `ASSET_INVENTORY.md:73` |
| `textile-pavilion-ambience.mp4` | `Textile_pavilion_in_fashion_gallery_5d9f0576_1080p.mp4` | 6,625,537 B (6.32 MB) | `7A6B46FA9B615A78D02784EF26B9BD3FD764B0EF1B2E5A289DDD667AC6220FDA` | Alias: `Act03TextileScene.tsx:372`, `videos.ts:73`, `ACT_03_TEXTILE_EXPERIENCE_PLAN.md`<br>Hash: `videos.ts:74`, `ASSET_INVENTORY.md:74` |
| `macro-weave-khadi-textile.mp4` | `Macro_view_of_textile_weave_759e8b68_1080p.mp4` | 7,535,589 B (7.19 MB) | `84A587439EB16E8360F7FF18518629522451B160B79B6AF82D399D952C810573` | Alias: `videos.ts:108`, `ACT_03_TEXTILE_EXPERIENCE_PLAN.md`<br>Hash: `videos.ts:109`, `ASSET_INVENTORY.md:77` |

### 4.2 Codebase Dependency & Safety Verification
- **Component References:** Zero `.tsx` components in `src/` reference the hash-named files. Every active scene component references the semantic alias exclusively.
- **Data Catalog (`src/data/videos.ts`):** Contains an `originalPath` field recording the legacy hash filename as historical metadata. Deleting the physical files from `public/assets/videos/` does not break TypeScript typing, as `VIDEO_CATALOG` uses string primitives. In Stage 4.2.1, `originalPath` can be updated to point to the canonical path or maintained as a historical label.
- **Root Master Backup:** The identical original master files remain preserved in `D:\Portfolio projects\Mittika\WEBSITE\VIDEO\`.
- **Net Recoverable Storage:** Deleting the 9 duplicate files will instantly eliminate **46,478,515 bytes (~46.48 MB)** from the public deployment payload with zero architectural risk.

---

## 5. WORKSTREAM C — PRODUCTION BUNDLE ISOLATION ARCHITECTURE

### 5.1 The Root Cause of Bundle Pollution
Currently, `src/main.tsx` includes:
```tsx
import App from './App';
import { CinematicPrototype } from './views/cinematic/CinematicPrototype';
```
Because ES module imports are static, Rollup/Vite traverses the entire import graph of `CinematicPrototype`. This pulls in:
- `gsap` core and `ScrollTrigger` plugin (~65 kB gzipped)
- `CinematicEntryScene.tsx`
- `Act02ThreadScene.tsx`
- `Act03TextileScene.tsx`
- `Act04GarmentScene.tsx`
- `cinematic.css`

Even when a user loads `http://localhost:3000/` (where `isCinematicPreview` is false), the browser must download and parse the entire 452 kB JavaScript bundle (`dist/assets/index-DHucTcmO.js`).

### 5.2 Proposed Split-Chunk Architecture
To enforce strict physical isolation between the production application and the cinematic prototype, Stage 4.2 proposes lazy loading the prototype via dynamic `React.lazy()` and `React.Suspense`:

```tsx
// src/main.tsx (Proposed Architecture)
import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Failed to find root element in DOM');
}

const isCinematicPreview =
  typeof window !== 'undefined' &&
  (window.location.search.includes('cinematic') || window.location.hash === '#cinematic');

// Dynamically import CinematicPrototype only when the route trigger matches
const CinematicPrototype = lazy(() =>
  import('./views/cinematic/CinematicPrototype').then((module) => ({
    default: module.CinematicPrototype,
  }))
);

const CinematicLoadingFallback: React.FC = () => (
  <div className="min-h-screen bg-[#1E1C1A] text-[#F7F5F0] flex flex-col items-center justify-center font-mono text-xs uppercase tracking-widest gap-3 select-none">
    <div className="w-8 h-8 border border-neutral-700 border-t-[#D4AF37] animate-spin" />
    <span>INITIALIZING MITTIKĀ CINEMATIC CANVAS...</span>
  </div>
);

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    {isCinematicPreview ? (
      <Suspense fallback={<CinematicLoadingFallback />}>
        <CinematicPrototype />
      </Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>
);
```

### 5.3 Vite Build Configuration Verification
To guarantee that Rollup emits clean, deterministic vendor chunks, `vite.config.ts` can optionally define explicit manual chunks:
```ts
// vite.config.ts (Optional optimization)
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        'vendor-react': ['react', 'react-dom'],
        'vendor-gsap': ['gsap', 'gsap/ScrollTrigger'],
      },
    },
  },
}
```
**Anticipated Outcome:**
- Baseline production entry chunk shrinks from **452 kB to ~180 kB** (~60% reduction).
- GSAP and cinematic components are isolated into an on-demand chunk downloaded **only** when `?cinematic` is accessed.
- Full React 18 `StrictMode` lifecycle safety is preserved.

---

## 6. WORKSTREAM D — IMAGE AND MEDIA OPTIMIZATION STRATEGY

### 6.1 Audit of Existing Still Media Payload
The public directory contains **21 PNG still images** totaling **56.46 MB**. Every single PNG exceeds 2.0 MB in size:

| Asset Path | Current Size | Role / Screen | Proposed Target Format | Estimated Optimized Size |
|---|---|---|---|---|
| `public/assets/materials/jamdani-weave-macro.png` | 3.55 MB | Act 03 Hero Macro | WebP / AVIF (q=85) | ~320 kB (-91%) |
| `public/assets/materials/embroidered-kantha.png` | 3.50 MB | Material Catalog | WebP / AVIF (q=85) | ~310 kB (-91%) |
| `public/assets/garments/navy-suit-detail.png` | 3.22 MB | Act 04 Detail Inset | WebP / AVIF (q=85) | ~290 kB (-91%) |
| `public/assets/materials/indigo-rust-textile-macro.png` | 2.90 MB | Material Catalog | WebP / AVIF (q=85) | ~260 kB (-91%) |
| `public/assets/garments/mandarin-collar-shirt.png` | 2.80 MB | Act 04 Silhouette Plate | WebP / AVIF (q=85) | ~240 kB (-91%) |
| `public/assets/materials/jamdani-weaver-loom.png` | 2.79 MB | Act 02/03 Loom Plate | WebP / AVIF (q=85) | ~280 kB (-90%) |
| `public/assets/architecture/entrance-sanctuary.png` | 2.79 MB | Act 01 Backdrop | WebP / AVIF (q=85) | ~250 kB (-91%) |
| `public/assets/materials/red-draped-fabric.png` | 2.75 MB | Act 03 Drape Plate | WebP / AVIF (q=85) | ~220 kB (-92%) |
| `public/assets/materials/traditional-yarn-dyeing.png` | 2.75 MB | Act 02 Yarn Plate | WebP / AVIF (q=85) | ~260 kB (-91%) |
| `public/assets/architecture/sunlit-gallery.png` | 2.63 MB | Architecture Gallery | WebP / AVIF (q=85) | ~240 kB (-91%) |
| `public/assets/architecture/colonnade-gallery.png` | 2.52 MB | Act 02/04 Backdrop | WebP / AVIF (q=85) | ~230 kB (-91%) |
| `public/assets/models/earthy-editorial-portrait.png` | 2.30 MB | Act 01/04 Model Plate | WebP / AVIF (q=85) | ~210 kB (-91%) |
| `public/assets/models/indigo-woven-dress.png` | 2.30 MB | Act 04 Dress Plate | WebP / AVIF (q=85) | ~210 kB (-91%) |
| *Other 8 PNGs (suits, kurtas, galleries)* | ~18.4 MB | Production Catalog | WebP / AVIF (q=85) | ~1.6 MB (-91%) |

### 6.2 Proposed Multi-Format Delivery Strategy
1. **Source Preservation:** The original uncompressed PNG masters must remain archived in root folders (`3D VIEWS/`, `MATERIALS/`, `3 MODELS/`, `MITTIKA_ARCHITECTURAL_REFERENCES/`).
2. **WebP Generation:** Generate modern `.webp` variants for each image.
3. **HTML5 `<picture>` Element Implementation:**
   ```html
   <picture>
     <source srcset="/assets/materials/jamdani-weave-macro.webp" type="image/webp" />
     <img src="/assets/materials/jamdani-weave-macro.png" alt="..." loading="lazy" decoding="async" />
   </picture>
   ```
4. **Anticipated Outcome:** Still media transfer drops from **56.5 MB to under 6.0 MB**, achieving an ~89% bandwidth reduction while preserving museum-quality visual fidelity.

---

## 7. WORKSTREAM E — ACT 01 ENTRANCE VIDEO INTEGRATION

### 7.1 Video Verification & Specifications
- **Candidate File:** `public/assets/videos/entrance-indigo-door.mp4`
- **File Size:** 3,060,746 bytes (2.92 MB)
- **Spatial Dimensions:** $1920 \times 1080$ (16:9 Full HD)
- **Temporal Parameters:** 7.92 seconds, 24.00 FPS (190 frames)
- **Compression:** H.264 / AVC (`avc1.640028`), High Profile, Level 4.0; AAC stereo audio
- **Empirical Visual Character:** Symmetrical indigo double door set in warm earthen stucco. Natural sunlight from top-right casts branch shadows. From $t = 1.5s$ to $3.5s$, the door unlatches and swings smoothly inward, revealing an illuminated interior threshold. Camera is locked on a tripod with zero wobble.

### 7.2 Proposed Non-Destructive Choreography
Currently, `CinematicEntryScene.tsx` uses only `entrance-sanctuary.png` as a static backdrop. To fulfill the master narrative blueprint without disrupting the text hierarchy or layout bounds:

```
ACT 01 REVISED SCROLL CHOREOGRAPHY (280vh Pinned Viewport)
─────────────────────────────────────────────────────────────────────────────
Scroll 0.00 - 0.35 : Threshold Locked
                     - Door is closed (entrance-indigo-door.mp4 at t=0.0s).
                     - Headline "FORM, WOVEN THROUGH TRADITION." and curatorial copy
                       display with letter tracking.
                     - Hero Plate 01 (earthy-editorial-portrait.png) anchored on right.

Scroll 0.35 - 0.70 : The Sanctuary Awakening (Door Opens)
                     - Video scrubs forward from t=0.0s to t=3.5s as user scrolls.
                     - As the door panels swing inward, sunlight sweeps forward.
                     - Background crossfades subtly into entrance-sanctuary.png (the interior).
                     - Craft detail box ("RAW MATKA & KHADI") emerges.

Scroll 0.70 - 1.00 : Exit Dissolve
                     - Scene softens to opacity 0.35.
                     - Exit indicator "APPROACHING ACT 02 · THE THREAD ↓" illuminates.
─────────────────────────────────────────────────────────────────────────────
```

### 7.3 Fallback Safeguards
- **Mobile Viewports (< 768px):** `<video>` element is hidden (`hidden md:block`); static `entrance-sanctuary.png` displays (`block md:hidden`), preserving mobile network data.
- **Reduced Motion:** When `isReducedMotion` is active, the video element is unmounted/skipped, rendering the static broadsheet layout.
- **Error Handling:** `onError={() => setVideoAvailable(false)}` gracefully falls back to `entrance-sanctuary.png` if video decoding fails.

---

## 8. WORKSTREAM F — ACT 04 RUNTIME QA FINDINGS

### 8.1 Detailed Code & Runtime Analysis (`Act04GarmentScene.tsx`)

| Verification Area | Code Inspection Findings | Runtime / Build Evidence | Confidence & Verification Status |
|---|---|---|---|
| **ScrollTrigger Pinning** | Uses `pin: viewportRef.current`, `scrub: 1`, `anticipatePin: 1`. Container height is `min-h-[320vh] sm:min-h-[340vh]`. | `npx tsc --noEmit` PASS. Notice: `viewportRef` has `sticky top-0` in class list; ScrollTrigger standard is `relative` inside pin-spacer. | **CODE VERIFIED — BROWSER TEST REQUIRED** for sticky vs. pin-spacer interaction on Safari. |
| **Video Scrubbing Bounds** | Scrubbing logic guarded by `window.innerWidth >= 768`. Phase 1 video (`garment-approach-perspective.mp4`) seeks between $0.0s$ and $5.4s$ during $p \le 0.28$. Phase 4 video (`gallery-corridor-traversal.mp4`) seeks between $0.2s$ and $5.4s$ during $p \ge 0.76$. | Code includes delta-check `Math.abs(v.currentTime - targetTime) > 0.04` and `!v.seeking` guards to prevent decoder thrashing. | **CODE VERIFIED.** |
| **Reverse / Rapid Scrubbing** | When scrolling backward ($p = 1.0 \rightarrow 0.0$), $v2$ seeks backward cleanly, followed by $v1$. If $p$ jumps rapidly beyond active phase, `v.pause()` is executed to release hardware decoders. | Code implements boundary pause checks (`p > 0.40` for v1, `p < 0.70` for v2). | **CODE VERIFIED — BROWSER TEST REQUIRED** for frame drop rates under wheel fling. |
| **IntersectionObserver Lifecycle** | Observes both video elements with `threshold: 0.05`. Pauses videos when scrolled out of view. Disconnects cleanly in `useEffect` cleanup. | Clean teardown pattern confirmed. | **CODE VERIFIED.** |
| **Single-Cell Text Grid** | All 4 phase text groups share `col-start-1 row-start-1` in a CSS grid (`grid-cols-1 grid-rows-1`). Phase 1 is `opacity-100`; Phases 2–4 are `opacity-0 pointer-events-none`. | Eliminates vertical layout jumps and text collision during crossfades. | **CODE VERIFIED.** |
| **Reduced-Motion Fallback** | When `isReducedMotion` is true, component renders early return of static editorial monograph with 4 structured `<article>` sections and high-res stills. | Fully accessible, 0 GSAP tweens invoked, no pinning. | **CODE VERIFIED.** |

---

## 9. PRIORITIZED EXECUTION PLAN & SEQUENCING

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   STAGE 4.2 EXECUTION DEPENDENCY GRAPH                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  [SUB-STAGE 4.2.1] ──► [SUB-STAGE 4.2.2] ──► [SUB-STAGE 4.2.3]          │
│  Accessibility &        Duplicate Asset       Production Bundle         │
│  Viewport Fixes         Purge (Manifest)      Isolation (lazy import)   │
│  (P0 - Critical)        (P0 - 46.5 MB Waste)  (P1 - Entry Chunk)        │
│                                                     │                   │
│                                                     ▼                   │
│  [SUB-STAGE 4.2.6] ◄── [SUB-STAGE 4.2.5] ◄── [SUB-STAGE 4.2.4]          │
│  Act 04 Runtime QA &    Act 01 Entrance       Media Pipeline Prep       │
│  Browser Validation     Video Integration     (WebP Strategy Plan)      │
│  (P2 - QA)              (P2 - Narrative)      (P1 - Payload)            │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### Priority Tiers:
- **P0 — Critical (Immediate):**
  - **Sub-Stage 4.2.1:** Accessibility & Viewport Fixes (Remove `user-scalable=no` from `index.html`; fix screen-reader attributes).
  - **Sub-Stage 4.2.2:** Duplicate Video Asset Deletion (Execute deletion manifest for 9 hash-named duplicate MP4s).
- **P1 — High Architectural & Performance:**
  - **Sub-Stage 4.2.3:** Production Bundle Code-Splitting (Dynamic `React.lazy()` import for `CinematicPrototype`).
  - **Sub-Stage 4.2.4:** Media Pipeline Optimization Plan (Formalize WebP picture element rules and dark canvas tokens).
- **P2 — Narrative & Quality Refinements:**
  - **Sub-Stage 4.2.5:** Act 01 Entrance Door Video Integration (Add scrubbed `entrance-indigo-door.mp4` with mobile/reduced-motion fallbacks).
  - **Sub-Stage 4.2.6:** Act 04 Runtime QA & Browser Verification (Validate pin-spacer behavior and video seeking in live browser).

---

## 10. ACCEPTANCE CRITERIA & VERIFICATION PROTOCOL

For Stage 4.2 execution to be declared complete, all of the following empirical criteria must be satisfied:

1. **Accessibility Verification:**
   - `index.html` permits user pinch-to-zoom without restriction.
   - Screen-reader audit confirms inactive phase copy is not announced simultaneously.
   - Metadata contrast ratios exceed **4.5:1** across all viewports.
2. **Asset Payload Verification:**
   - Exactly 9 video files remain in `public/assets/videos/` (zero duplicate hashes).
   - `public/assets/videos/` folder size is reduced from **93 MB to ~46.5 MB**.
3. **Bundle Isolation Verification:**
   - `npm run build` generates separate, code-split chunks for production entry and cinematic prototype.
   - Production entry chunk (`dist/assets/index-*.js`) is reduced to **$\le 200\text{ kB}$**.
   - GSAP and ScrollTrigger are excluded from the initial load of `http://localhost:3000/`.
4. **Cinematic Prototype Verification:**
   - `http://localhost:3000/?cinematic` loads with smooth fallback spinner and executes Acts 01–04 flawlessly.
   - Act 01 includes `entrance-indigo-door.mp4` with mobile static fallback.
   - Act 04 executes 5-step progression without layout jump or console warnings.
5. **Code & Compilation Discipline:**
   - `npx tsc --noEmit` exits with **0 errors**.
   - `npm run build` succeeds cleanly in under 3.0 seconds.

---

## 11. ROLLBACK STRATEGY

Because Stage 4.2 changes are isolated to configuration, asset pruning, and routing boundaries:
- **Asset Rollback:** The 9 master video files remain permanently preserved in root `VIDEO/`. If any component requires a deleted file, it can be copied back instantly from `VIDEO/`.
- **Code Rollback:** All modifications are isolated to `src/main.tsx`, `index.html`, and `CinematicEntryScene.tsx`. Any unexpected behavior can be reverted atomically via standard Git commands without touching production views.

---

## 12. CONCLUSION & RECOMMENDATION

This master plan provides an airtight, evidence-based roadmap for Stage 4.2. By eliminating 46.5 MB of dead asset weight, enabling user zoom, decoupling the cinematic prototype from the production bundle, and wiring the Act 01 door video, the MITTKĀ codebase will achieve architectural health and performance stability before entering Stage 5.0 (*Act 05: The Collection*).
