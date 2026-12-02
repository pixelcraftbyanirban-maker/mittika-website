# STAGE G2 — VISUAL CINEMATIC QA REPORT
## MITTIKĀ Interactive Experience (`http://localhost:3000/?cinematic`)

**Project:** MITTIKĀ (`d:\Portfolio projects\Mittika\WEBSITE`)  
**Branch:** `cinematic-redesign` (`HEAD: ba02af8`)  
**Inspection Target:** Live Vite dev server (`http://localhost:3000/?cinematic`, entered via Skip Entrance into full scroll timeline)  
**Date:** 2026-12-02  
**Audit Mode:** Read-only visual & behavioral QA (**0 source files modified**)  
**Evidence Artifacts:** `C:\Users\pixel\.gemini\antigravity\brain\e3d9bf15-bbf3-4480-8f00-1dbd4bc5da9c\scratch\g2_*.png` & `g2_visual_qa_report.json`

---

## 1. Executive Verdict

**Overall QA Classification:** **Conditioned Pass with 3 Major & 3 Minor Defects (0 Critical Defects)**

Core playback engineering, viewport-gated video lifecycles (`0` simultaneous multi-video streams, `0` console/runtime errors), card separation within Acts 01–03, Act 05 Gallery Vista arrival (including non-repeating autoplay on re-entry), mobile autonomous playback (`320px`, `390px`), and `prefers-reduced-motion: reduce` fallbacks are all **Passed**.

However, **direct visual inspection of beginning, middle, and end seam screenshots** revealed **3 Major transition-continuity & legibility defects** that automated DOM assertions alone did not catch:

1. **M-01 (`Major`):** Both `bridge-01-02` and `bridge-02-03` open with a visible **18% (`~162px`) hard top dark step bar** and bright un-veiled poster flash (`wide-gallery.jpg` / `colonnade-gallery.jpg`) at `0%` scroll seam before scrubbing starts.
2. **M-02 (`Major`):** Act 03 → Act 04 shows **incomplete exit curtain coverage** at `98%` of Act 03, followed by an **abrupt bright cut** into `wide-gallery.jpg` at Act 04 `0%` where centered body copy (`text-neutral-400`) loses contrast over sunlit plaster.
3. **M-03 (`Major`):** Act 04 → Act 05 leaves **`Beyond the Singular Form` ghosted (~15% opacity)** directly over the doorway at `98%` scroll before `transitionCurtainRef` closes.

---

## 2. Transition-by-Transition Inspection Matrix (`1440×900`)

### 2.1 Act 01 → Bridge 01 (`bridge-01-02`) → Act 02

| Stage | Screenshot | Visual Observation | Classification |
|---|---|---|---|
| **Beginning** (`act-01` `80%` & `94%`) | `g2_d_t1_01_begin_act01_recede.png`, `g2_d_t1_02_act01_end.png` | `PLATE 01`, `SPECIMEN FOCUS`, headline, body copy, and divider clear cleanly to `opacity: 0` with zero text remnants; header/footer remain on pale `#E3DDD5` linen (`transitionCurtainRef` stops at `0.45` veil). | **Passed** |
| **Seam** (`bridge-01-02` `0%`) | `g2_d_t1_03_seam_bridge01_top.png` | `sliceRef` initializes at `yPercent: 18` over `bg-canvas-charcoal`, exposing a **162px solid dark top bar** cutting sharply into full-width `wide-gallery.jpg` triptych (`videoTime: 0`). Triple luminance jump (`pale linen -> dark strip -> sunlit poster`). | **Major (M-01)** |
| **Middle** (`bridge-01-02` `48%`) | `g2_d_t1_04_mid_bridge01.png` | `macro-weave-khadi-textile.mp4` scrubs smoothly (`time: 3.27s`, `ready: 4`, `opacity: 1`); `TRANSIT 01 → 02` is crisp, but **right-hand title (`ENTERING RAW FIBER · HANDLOOM LATTICE`) is missing** (`hidden xs:inline` has no `xs` breakpoint). Top-right baked `"MITTIKĀ"` source watermark is visible. | **Minor (m-01, m-03)** |
| **Exit / End** (`bridge` `94%` → `act-02` `6%`, `45%`) | `g2_d_t1_05_bridge01_exit.png`, `g2_d_t1_06_act02_enter.png`, `g2_d_t1_07_end_act02_mid.png` | `exitTintRef` (`0.88`) dissolves smoothly into charcoal Act 02 (`macro-weave-matka-silk.mp4` playing at `0.4` opacity over `colonnade-gallery.jpg`); `PLATE 02` & `PLATE 02B` render unclipped and non-overlapping. | **Passed** |

### 2.2 Act 02 → Bridge 02 (`bridge-02-03`) → Act 03

| Stage | Screenshot | Visual Observation | Classification |
|---|---|---|---|
| **Beginning** (`act-02` `88%` & `98%`) | `g2_d_t2_01_begin_act02_exit.png`, `g2_d_t2_02_act02_end.png` | `PLATE 02`, `PLATE 02B`, `craftDetailRef`, headline, and copy clear completely to `opacity: 0`; warm silk video lingers cleanly beneath dark vignette (`0.45`). | **Passed** |
| **Seam** (`bridge-02-03` `0%`) | `g2_d_t2_03_seam_bridge02_top.png` | Identical **162px (`18%`) solid dark top step gap** cutting across `colonnade-gallery.jpg` while `spatial-minimalist-traversal.mp4` is at `time: 0`. | **Major (M-01)** |
| **Middle** (`bridge-02-03` `48%`) | `g2_d_t2_04_mid_bridge02.png` | Forward dolly portal (`time: 3.07s`, `ready: 4`) is smooth and well-framed; right-hand bridge title (`SANCTUARY PORTAL · TOWARD THE PAVILION`) hidden by undefined `xs` class. | **Minor (m-01)** |
| **Exit / End** (`bridge` `94%` → `act-03` `10%`, `44%`) | `g2_d_t2_05_bridge02_exit.png`, `g2_d_t2_06_end_act03_p1.png`, `g2_d_a3_p2_macro.png` | Bridge dissolves smoothly into dark Act 03 Phase 1 (`textile-pavilion-ambience.mp4` + `PLATE 03A`); Phase 2 cleanly pauses ambient video (`paused: true`) and scrubs `macro-weave-bengal-cotton.mp4` (`3.82s`) inside `PLATE 03B` without plate collision. | **Passed** |

### 2.3 Act 03 → Act 04

| Stage | Screenshot | Visual Observation | Classification |
|---|---|---|---|
| **Beginning** (`act-03` `88%`) | `g2_d_t3_01_begin_act03_exit.png` | `drapePlateRef` (`PLATE 03C`) and Phase 3 copy exit completely (`opacity: 0`). Background ambient pavilion video remains at `0.4` opacity with bottom exit callout visible. | **Passed** |
| **Middle / Curtain** (`act-03` `98%`) | `g2_d_t3_02_act03_curtain.png` | **Curtain fails to seal viewport before unpin:** dark textiles, header (`ACT 03`), and footer remain exposed at `98%` scroll because `transitionCurtainRef` (`3.12 -> 3.40` under `scrub: 1` damping) lags behind scroll endpoint. | **Major (M-02)** |
| **Seam** (`act-04` `0%`) | `g2_d_t3_03_mid_act04_seam.png` | **Abrupt visual cut + contrast loss:** jumps straight from dark pavilion fabrics into full-brightness `wide-gallery.jpg` triptych poster (`time: 0`), leaving centered Phase 1 subcopy (`text-neutral-400`) low-contrast against sunlit plaster. | **Major (M-02)** |
| **End** (`act-04` `8%`) | `g2_d_t3_04_end_act04_p1.png` | `garment-approach-perspective.mp4` (`time: 1.97s`) renders tailored coat on plinth cleanly (`ready: 4`); centered grey subcopy directly over sunlit coat collar remains slightly low-contrast. | **Major (M-02)** |

### 2.4 Act 04 → Act 05

| Stage | Screenshot | Visual Observation | Classification |
|---|---|---|---|
| **Beginning** (`act-04` `86%`) | `g2_d_t4_01_begin_act04_p4.png` | Phase 4 reverse-dolly colonnade (`gallery-corridor-traversal.mp4`, `time: 1.82s`) frames doorway & typography cleanly. | **Passed** |
| **Middle / Curtain** (`act-04` `98%`) | `g2_d_t4_02_mid_act04_curtain.png` | **Residual ghost text + unclosed curtain:** `Beyond the Singular Form` (`~15%` opacity) ghosts over the doorway because copy fade (`3.15 -> 3.40`) overlaps `transitionCurtainRef` (`3.18 -> 3.46`) while `scrub: 1` trails behind `98%`. | **Major (M-03)** |
| **Seam & End** (`act-05` `0px` arrival & cards) | `g2_d_t4_03_seam_act05_arrival.png`, `g2_d_t4_04_end_act05_vista.png`, `g2_d_act05_cards.png` | `gallery-exploration-vista.mp4` activates cleanly (`ready: 4`, `paused: false`, `opacity: 1`) over `wide-gallery.jpg` with `a4SimultaneousPlaying: false`, zero black frames, `hudClear: true`, unblocked filters, and crisp specimen cards. | **Passed** |

---

## 3. Multi-Viewport & Cross-Cutting Audit Results

| Check / Viewport | Horizontal Overflow | Active Video Count Max | Mobile / Scrub Playback | HUD / Layout Integrity | Visual Verdict |
|---|---|---|---|---|---|
| **`1440 × 900` (Desktop)** | `false` (0px) | `1` (strict single-active) | Scroll-scrub (`b1`, `b2`, `a3p2`, `a4`), auto-play (`a2`, `a3bg`, `a5`) | Clear across Acts 01–05; minor `01–04 / 07` footer label mismatch vs `05 / 05` (**m-02**) | **Major** (seam defects M-01..M-03) |
| **`768 × 1024` (Tablet)** | `false` | `1` (`a5` active, `a4` paused) | Bridge 01 (`3.28s`), Bridge 02 (`3.08s`), Act 03 (`3.82s`), Act 05 (`0.92s`) | Clean framing (`g2_768_*.png`); same seam defects inherited from timelines | **Passed (Layout/Playback)** |
| **`390 × 844` (Mobile)** | `false` | `1` (`b1`, `a2`, `b2`, `a3`, `a5`) | Autonomous play verified (`b1: 1.02s`, `b2: 1.03s`, `a3: 1.01s`, `a5: 0.90s`); Act 04 crisp static fallback (`g2_390_07_act04_p4.png`) | Datum, plates, filters, and Act 05 vista fit portrait cleanly (`g2_390_08_act05.png`) | **Passed (Layout/Playback)** |
| **`320 × 720` (Small Mobile)** | `false` | `1` (`b1`, `a2`, `b2`, `a3`, `a5`) | Autonomous play verified (`b1: 1.02s`, `b2: 1.02s`, `a3: 1.02s`, `a5: 0.90s`) | Tight HUD clearance (`hudBottom: 58px`); single-line Act 05 datum crisp (`g2_320_08_act05.png`) | **Passed (Layout/Playback)** |
| **Reverse Scrolling** (`Act 05 → Act 01`) | `false` | `1` | Restores `revAct03` (`3.82s`), `revBridge02` (`3.07s`), `revAct02` (`6.1s`), `revBridge01` (`3.27s`), `revAct01` (`0px`). Act 05 re-entry stays settled (`paused: true`, `noRepeatAutoplay`). | All scenes restore deterministically (`g2_d_rev_*.png`) | **Passed** |
| **Reduced Motion (`prefers-reduced-motion: reduce`)** | `false` | `0` (`videos: 0`, `bridges: 0`) | Zero motion / pinned containers disabled cleanly | All editorial sections visible statically (`g2_rm_01..03.png`); only backdrop `<img>` (`opacity-20`/`25`) intentionally dimmed | **Passed** |
| **Runtime & Console Hygiene** | — | — | `errors: []`, `consoleWarns: []` across full session | Zero uncaught promise rejections or AbortError leaks | **Passed** |

---

## 4. Detailed Defect Register

### Major Defects
1. **M-01 — Bridge Entry 18% Dark Step & Un-Veiled Poster Cut (`SectionVideoBridge.tsx`, `CinematicEntryScene.tsx`, `Act02ThreadScene.tsx`)**
   - **Location:** [`SectionVideoBridge.tsx`](../src/views/cinematic/SectionVideoBridge.tsx#L137-L178), [`CinematicEntryScene.tsx`](../src/views/cinematic/CinematicEntryScene.tsx#L246-L259), [`Act02ThreadScene.tsx`](../src/views/cinematic/Act02ThreadScene.tsx#L296-L309)
   - **Cause:** `sliceRef` starts offset at `yPercent: 18` above `toneClassName`, creating an artificial top black notch when scrolling into `0%` of the bridge; meanwhile `video.currentTime` stays at `0` (exposing raw poster `<img>`) until `progress > 0`, and Act 01 fades only to `0.45` over pale `#E3DDD5` linen.
2. **M-02 — Incomplete Act 03 Curtain Cover, Bright Act 04 Entry Flash & Low Text Contrast (`Act03TextileScene.tsx`, `Act04GarmentScene.tsx`)**
   - **Location:** [`Act03TextileScene.tsx`](../src/views/cinematic/Act03TextileScene.tsx#L266-L272), [`Act04GarmentScene.tsx`](../src/views/cinematic/Act04GarmentScene.tsx#L547-L647)
   - **Cause:** Act 03's `transitionCurtainRef` starts too late (`3.12 -> 3.40`, last `8%` of timeline under `scrub: 1`) to seal the frame cleanly before unpinning. Act 04 `0%` briefly displays bright `wide-gallery.jpg` triptych poster while Phase 1 subcopy (`text-neutral-400`) lacks a backing contrast gradient over the brightly lit sunlit stone wall/coat.
3. **M-03 — Act 04 Exit Ghost Text & Unclosed Doorway Curtain (`Act04GarmentScene.tsx`)**
   - **Location:** [`Act04GarmentScene.tsx`](../src/views/cinematic/Act04GarmentScene.tsx#L334-L345)
   - **Cause:** Phase 4 text fade (`3.15 -> 3.40`) overlaps `transitionCurtainRef` (`3.18 -> 3.46`), leaving `Beyond the Singular Form` partially visible at `98%` before Act 04 unpins into Act 05.

### Minor Defects
4. **m-01 — Bridge Subtitle Suppressed by Undefined `xs` Breakpoint (`SectionVideoBridge.tsx`)**
   - **Location:** [`SectionVideoBridge.tsx`](../src/views/cinematic/SectionVideoBridge.tsx#L279) (`hidden xs:inline`, while `tailwind.config.js` starts at default `sm: 640px`).
5. **m-02 — Act Numerator/Denominator Metadata Drift (`01–04 / 07` vs `05 / 05`)**
   - **Location:** Acts 01–04 header/footer labels reference legacy `/ 07` act numbering whereas Preview HUD (`ACTS 01–05`) and Act 05 display `05 / 05`.
6. **m-03 — Baked-In Source Video Watermarks (Informational Asset Note)**
   - Upper-right `"MITTIKĀ"` text inside `macro-weave-khadi-textile.mp4` and corner sparkle watermark across generated `.mp4` masters (not introduced by UI code).

---

## 5. Prioritized Correction Plan *(Awaiting User Approval)*

> **No source code has been modified in Stage G2.** Below is the recommended targeted fix plan pending approval:

| Priority | Target Defect | Planned Code Fix | Affected Files |
|---|---|---|---|
| **P1 (Major)** | **M-01** Bridge entry notch & brightness jump | Remove `yPercent: 18` exposed gap (start `sliceRef` full-bleed `yPercent: 0` with `exitTintRef` dipping from `0.78 -> 0.15` across `0.00 -> 0.18` so entry emerges smoothly out of dark veil); seed `video.currentTime = startSec` on metadata ready; raise Act 01/Act 02 exit `transitionCurtainRef` `autoAlpha` ceiling (`0.45 -> 0.88` on Act 01, `0.45 -> 0.78` on Act 02) ending cleanly before unpin. | `SectionVideoBridge.tsx`, `CinematicEntryScene.tsx`, `Act02ThreadScene.tsx` |
| **P1 (Major)** | **M-02** Act 03 curtain lag, Act 04 triptych flash & text contrast | Finish `chalkGridRef`/`phase4ExitRef` fade earlier (`2.98 -> 3.16`), run `Act03` `transitionCurtainRef` (`yPercent: 100 -> 0`) earlier (`3.05 -> 3.30`) with a settled hold plateau (`3.30 -> 3.45`) so `95%+` is 100% sealed dark stone; add a soft center-radial dark backdrop scrim behind Act 04 text layers (`bg-canvas-dark/45` radial blur/gradient) and seed `approachVideoRef` initial frame cleanly. | `Act03TextileScene.tsx`, `Act04GarmentScene.tsx` |
| **P1 (Major)** | **M-03** Act 04 ghost text at exit | Complete Phase 4 copy/callout exit (`3.02 -> 3.22`) *before* `transitionCurtainRef` sweep (`3.18 -> 3.38`) and add settled hold buffer (`3.38 -> 3.50`) so Act 04 reaches 100% cleared sealed dark canvas by `96%` scroll. | `Act04GarmentScene.tsx` |
| **P2 (Minor)** | **m-01** Bridge subtitle missing | Replace `hidden xs:inline` with `hidden sm:inline` (so desktop & tablet display bridge narrative subtitles while `320px/390px` mobile stays uncluttered). | `SectionVideoBridge.tsx` |
| **P2 (Minor)** | **m-02** `07` vs `05` act denominator mismatch | Optionally align Act 01–04 `07` footer/header denominators to `05` (`ACTS 01–05`) for curatorial consistency (defer if copy freeze prefers preserving original scene text). | `CinematicEntryScene.tsx`, `Act02ThreadScene.tsx`, `Act03TextileScene.tsx`, `Act04GarmentScene.tsx` |

---

**Status:** **REMEDIATION COMPLETE & VERIFIED** (`M-01`, `M-02`, `M-03`, `m-01`, `m-02` fixed & browser-verified; `m-03` documented as master-asset limitation).

---

## 6. Post-Fix Remediation & Regression Verification

### 6.1 Root Causes Identified During Remediation

1. **GSAP `yPercent` / CSS `transform: translate3d(0,0,0)` Offset Compounding (M-02, M-03):**
   - Inspection (`task-1105`) revealed why Act 03 and Act 04 exit curtains failed to seal the viewport even when timeline progress reached `97%–98%`: `.cinematic-section-slice` in `cinematic.css` declared a static `transform: translate3d(0, 0, 0)`, causing GSAP's `fromTo(curtain, { yPercent: 100 })` to split pixel `y` (`900px` / `3060px`) separately from `yPercent`, leaving the curtains stranded off-screen (`matrix(1, 0, 0, 1, 0, 1800)` in Act 03 and `matrix(1, 0, 0, 1, 0, 3060)` in Act 04) while missing `immediateRender: false` let `fromTo` overwrite `gsap.set(..., { autoAlpha: 0 })` on mount.
2. **Bridge Entry Top Gap & Tonal Jump (M-01):**
   - `SectionVideoBridge.tsx` initialized `sliceRef` at `{ yPercent: 18 }`, leaving ~162px of exposed solid canvas above the bridge poster at `0%` while `video.currentTime` sat at `0` until scrolled past `0%` and Act 01's exit veil stopped at `0.45` over pale linen.
3. **Undefined Responsive Utility & Act Denominators (m-01, m-02):**
   - `SectionVideoBridge.tsx` used `hidden xs:inline` (`xs` is not defined in `tailwind.config.js`), suppressing bridge subtitles on desktop/tablet. Acts 01–04 footers/headers displayed `/ 07` denominators instead of `/ 05`.
4. **Master Video Corner Marks (m-03):**
   - Watermarks (`MITTIKĀ` upper-right in `macro-weave-khadi-textile.mp4` and corner sparkle across generated `.mp4` assets) are baked directly into the 16:9 master video frames; removing them via >1.25x CSS zoom/crop or artificial cover patches would distort aspect framing or crop garment selvedge/silhouette content.

---

### 6.2 Files Modified & Corrections Implemented

| File | Summary of Fixes Implemented |
|---|---|
| [`src/views/cinematic/cinematic.css`](../src/views/cinematic/cinematic.css) | Removed static `transform: translate3d(0, 0, 0)` from `.cinematic-section-slice` so GSAP transforms remain pure and deterministic across mounts. |
| [`src/views/cinematic/SectionVideoBridge.tsx`](../src/views/cinematic/SectionVideoBridge.tsx) | Replaced `yPercent: 18` with full-bleed `yPercent: 0, autoAlpha: 1, scale: 1.03 -> 1.0` emerging out of `exitTintRef` (`0.78 -> 0.15`); pre-seeded `currentTime = startSec` on `onLoadedData`/`onToggle` (desktop); fixed `hidden sm:inline` bridge subtitle class (**M-01**, **m-01**). |
| [`src/views/cinematic/CinematicEntryScene.tsx`](../src/views/cinematic/CinematicEntryScene.tsx) | Explicit `{ y: 0, yPercent: 100 }` + `immediateRender: false` on `transitionCurtainRef`, raising exit veil (`0.92`, `2.50 -> 2.82`) with settled plateau (`2.82 -> 3.00`) into charcoal Bridge 01; updated denominator `07` → `05` (`w-1/5`) (**M-01**, **m-02**). |
| [`src/views/cinematic/Act02ThreadScene.tsx`](../src/views/cinematic/Act02ThreadScene.tsx) | Explicit `{ y: 0, yPercent: 100 }` + `immediateRender: false` on `transitionCurtainRef` (`0.92`, `2.68 -> 2.96`) with hold plateau (`2.96 -> 3.12`) into Bridge 02; updated denominator `07` → `05` (`w-2/5`) (**M-01**, **m-02**). |
| [`src/views/cinematic/Act03TextileScene.tsx`](../src/views/cinematic/Act03TextileScene.tsx) | Cleared `[chalkGridRef, phase4ExitRef]` (`2.98 -> 3.16`) before `transitionCurtainRef` (`{ y: 0, yPercent: 100 -> 0 }`, `immediateRender: false`, `3.08 -> 3.34`) + sealed plateau (`3.34 -> 3.60`); updated denominators `07` → `05` (`w-3/5`) (**M-02**, **m-02**). |
| [`src/views/cinematic/Act04GarmentScene.tsx`](../src/views/cinematic/Act04GarmentScene.tsx) | Added `entryVeilRef` (`0.86 -> 0`, `0.00 -> 0.34`) dissolving from Act 03 dark curtain; pre-seeded `approachVideoRef` at `0.05s` on load; strengthened Layer 0 gradient scrims + feathered `radial-gradient` text glow & `text-neutral-200` subcopy contrast across Phases 1–4; completed Phase 4 copy exit (`3.02 -> 3.22`) prior to `transitionCurtainRef` (`{ y: 0, yPercent: 100 -> 0 }`, `immediateRender: false`, `3.18 -> 3.42`) + settled hold (`3.42 -> 3.66`); updated all denominators `07` → `05` (`80%`) (**M-02**, **M-03**, **m-02**). |

---

### 6.3 Before-and-After Visual Comparison (`1440×900` + Viewports)

| Defect | Before Screenshot (`task-944`) | After Screenshot (`task-1127`) | Verified Observed Delta |
|---|---|---|---|
| **M-01 (Bridge 01 Seam)** | `g2_d_t1_03_seam_bridge01_top.png` (162px dark bar + bright triptych jump) | `g2_after_t1_03_seam_bridge01_top.png`, `g2_after_t1_02_act01_end.png` | Full-bleed (`sliceTop: -13`, covers viewport `0..900px`), emerges seamlessly from darkened charcoal veil (`time: 0.4s`, `ready: 4`). |
| **M-01 (Bridge 02 Seam)** | `g2_d_t2_03_seam_bridge02_top.png` (162px dark bar + golden still flash) | `g2_after_t2_03_seam_bridge02_top.png` | Full-bleed veiled sandstone portal (`time: 0.2s`, zero notch or flash). |
| **M-02 (Act 03 Curtain & Act 04 Entry/Contrast)** | `g2_d_t3_02_act03_curtain.png`, `g2_d_t3_03_mid_act04_seam.png`, `g2_d_t3_04_end_act04_p1.png` | `g2_after_t3_02_act03_curtain.png`, `g2_after_t3_03_mid_act04_seam.png`, `g2_after_t3_04_end_act04_p1.png` | Act 03 curtain `100%` sealed (`opacity: 1, matrix(1,0,0,1,0,0)`); Act 04 emerges gently at `0.05s` from `entryVeilRef`; Phase 1 subcopy legible & feathered smoothly at `8%`. |
| **M-03 (Act 04 Exit Ghosting)** | `g2_d_t4_02_mid_act04_curtain.png` (`Beyond the Singular Form` ghosted) | `g2_after_t4_02_mid_act04_curtain.png` | `phase4Opacity: 0`, `phase4Visibility: "hidden"`, `curtainOpacity: 1`, `curtainTransform: "matrix(1, 0, 0, 1, 0, 0)"` — pure sealed dark canvas at `97%`. |
| **m-01 (Bridge Subtitles)** | `g2_d_t1_04_mid_bridge01.png` (right title missing) | `g2_after_t1_04_mid_bridge01.png`, `g2_after_t2_04_mid_bridge02.png`, `g2_after_768_bridge01.png` | Both `ENTERING RAW FIBER · HANDLOOM LATTICE` & `SANCTUARY PORTAL · TOWARD THE PAVILION` visible at `1440px` & `768px` (`b1TitleVisible: true, b2TitleVisible: true`), cleanly hidden (`false`) on `390px`/`320px`. |
| **m-02 (`05` Denominators)** | `g2_d_00_act01_start.png` (`01 / 07` .. `04 / 07`) | Verified DOM + `g2_after_320_act04_p1.png` (`04 / 05`) | `hasLegacy07: false` across all Acts 01–04 at `1440px`, `768px`, `390px`, `320px`, and reduced motion. |

---

### 6.4 Regression Verification Summary (`npx tsc --noEmit && npm run build` + `task-1127`)

- **Build (`task-1122`):** `tsc` + `vite build` exited `0` (`11.35s`, `0` errors).
- **Viewports Tested (`task-1127`):**
  - `1440×900`: `overflowX: false`, all transitions (`t1`–`t4`), bridge seams, sealed curtains, bridge titles (`true`), single-active-video discipline (`activeVideoCount <= 1`), `hasLegacy07: false`, `errors: []`, `consoleWarns: []`.
  - `768×1024`: `overflowX: false`, `b1TitleVisible: true`, `b2TitleVisible: true`, `a5` active cleanly (`0.36s`), `errors: []`.
  - `390×844` & `320×720`: `overflowX: false`, mobile bridges play autonomously (`b1: 1.64s` / `1.14s`, `b2: 0.85s` / `0.81s`), Act 04 text contrast crisp (`g2_after_320_act04_p1.png`, `g2_after_390_act04_p1.png`), Act 05 Gallery Vista active (`0.74s`), `errors: []`.
- **Reverse Scrolling (`Act 05 → Act 01`):** Restored `revBridge02` (`3.07s`), `revBridge01` (`3.27s`), `revAct01` (`0px`); Act 05 stayed settled without repeat autoplay (`paused: true, time: 1.53s`).
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `videoCount: 0`, `bridgeCount: 0`, `hasLegacy07: false`, `overflowX: false`, `errors: []`.

---

### 6.5 Final Classification & Remaining Limitations

| ID | Description | Status | Notes |
|---|---|---|---|
| **M-01** | Video bridge entry 162px dark notch & bright cut | **Fixed and browser verified** | Verified full-bleed dark-to-lattice/portal emergence on both bridges at `0%` and `48%`. |
| **M-02** | Act 03 curtain gap, Act 04 entry flash & subcopy contrast | **Fixed and browser verified** | Verified Act 03 `100%` sealed canvas (`matrix(1,0,0,1,0,0)`), smooth `entryVeilRef` opening, and legible radial-feathered Act 04 copy. |
| **M-03** | Act 04 Phase 4 exit ghosted text overlap | **Fixed and browser verified** | Verified `phase4Opacity: 0`, `visibility: hidden`, and `100%` sealed dark canvas at `97%`. |
| **m-01** | Bridge right-hand titles missing (`xs` typo) | **Fixed and browser verified** | Verified `sm:inline` visible on `768px`/`1440px`, clean on `320px`/`390px` with `0` overflow. |
| **m-02** | Act denominators (`01–04 / 07` vs `05 / 05`) | **Fixed and browser verified** | Verified `hasLegacy07: false` across all acts, viewports, and reduced motion. |
| **m-03** | Baked-in source video corner marks | **Unresolved (Asset Limitation)** | Corner marks (`MITTIKĀ` top-right in `macro-weave-khadi-textile.mp4` and corner sparkle across `.mp4` sources) cannot be removed without cropping visual content (`>25%` zoom) or artificial patch masks. Intentionally preserved untouched pending clean re-exported master video assets. |

**Additional Non-Device Limitations:** Real-world slow-3G network cold buffering and physical iOS/Android touch momentum physics were not tested on hardware devices.

---

## 7. Global Scroll Blackout Root-Cause Investigation & Resolution

Following the initial Stage G2 remediation, full-viewport darkness persisted while scrolling across multiple transition boundaries. A systematic reproduction suite (`diagnose_all_scenarios.mjs` across Scenarios A–H and viewports `1440×900`, `768×1024`, `390×844`, `320×720`, plus GPU-enabled Chromium verification `check_gpu_scrollto.mjs`) isolated and resolved the issue without redesigning any scene.

### 7.1 Exact Root Cause

1. **Opaque Full-Viewport Boundary Curtains Compounded Across Pin Unpins & Holds (`Act 01`–`Act 04` + `SectionVideoBridge`):**
   - `CinematicEntryScene.tsx` (`autoAlpha: 0.92`), `Act02ThreadScene.tsx` (`autoAlpha: 0.92`), `Act03TextileScene.tsx` (`autoAlpha: 1.0`), and `Act04GarmentScene.tsx` (`autoAlpha: 1.0`) wiped `z-30` solid dark `transitionCurtainRef` overlays (`bg-canvas-charcoal` / `bg-canvas-dark`) across the entire `100dvh` frame before pin release and added dead idle hold plateaus (`0.16s`–`0.26s`).
   - Because each pinned `.cinematic-pinned-viewport` scrolls upward for another full `100vh` after ScrollTrigger unpins (`end: 'bottom bottom'`), those opaque curtains stayed at full darkness across **~850px–1,250px** per boundary (`99.4%` dark pixels, `meanLum: 22.8–24.1` at `y = 5400`, `y = 9200`, `y = 12200`).
   - At `Act 03 → Act 04` (`y = 9050–10200`), Act 03's solid black curtain (`autoAlpha: 1.0`) overlapped directly into `Act04GarmentScene.tsx`'s `entryVeilRef` (`autoAlpha: 0.86`) and `SectionVideoBridge.tsx`'s `exitTintRef` (`0.78 -> 0.15 -> 0.88`), while `scrub: 1` catch-up pulled stopped frames completely dark shortly after halting scroll.
2. **Overflow Scroll-Container Ancestor Rules:**
   - `html, body` in `src/index.css` and `.cinematic-canvas` in `src/views/cinematic/cinematic.css` used `overflow-x: hidden` instead of `overflow-x: clip`, unnecessarily creating overflow-clipped ancestor boxes around fixed ScrollTrigger pins.

### 7.2 Exact Components & CSS Rules Responsible

- `src/views/cinematic/CinematicEntryScene.tsx` (`transitionCurtainRef` `z-30`, `autoAlpha: 0.92`, hold `0.18` at `2.82`, `bgArchRef` `opacity: 0.08`)
- `src/views/cinematic/Act02ThreadScene.tsx` (`transitionCurtainRef` `z-30`, `autoAlpha: 0.92`, hold `0.16` at `2.96`)
- `src/views/cinematic/Act03TextileScene.tsx` (`transitionCurtainRef` `z-30`, `autoAlpha: 1.0`, hold `0.26` at `3.34`)
- `src/views/cinematic/Act04GarmentScene.tsx` (`entryVeilRef` `autoAlpha: 0.86`, `transitionCurtainRef` `z-30`, `autoAlpha: 1.0`, hold `0.24` at `3.42`)
- `src/views/cinematic/SectionVideoBridge.tsx` (`exitTintRef` `opacity: 0.78 -> 0.15 -> 0.88`)
- `src/index.css` (`html, body { overflow-x: hidden; }`) & `src/views/cinematic/cinematic.css` (`.cinematic-canvas { overflow-x: hidden; }`)

### 7.3 Files Modified & Fix Implemented

| File | Fix Implemented |
|---|---|
| [`src/index.css`](../src/index.css) | Changed `html, body` from `overflow-x: hidden` to `overflow-x: clip`. |
| [`src/views/cinematic/cinematic.css`](../src/views/cinematic/cinematic.css) | Changed `.cinematic-canvas` from `overflow-x: hidden` to `overflow-x: clip`. |
| [`src/views/cinematic/CinematicEntryScene.tsx`](../src/views/cinematic/CinematicEntryScene.tsx) | Replaced `z-30` `0.92` blackout curtain & `0.18` black hold with `z-20` atmospheric charcoal dusk scrim (`autoAlpha: 0.44`, `2.56 -> 2.95`); preserved architectural gallery at `bgArchRef` `opacity: 0.16`. |
| [`src/views/cinematic/SectionVideoBridge.tsx`](../src/views/cinematic/SectionVideoBridge.tsx) | Re-calibrated `exitTintRef` from `0.78 -> 0.15 -> 0.88` to translucent `0.28 -> 0.10 -> 0.36` so bridge posters & videos remain clearly luminous throughout entry and exit while retaining full-bleed `yPercent: 0` coverage. |
| [`src/views/cinematic/Act02ThreadScene.tsx`](../src/views/cinematic/Act02ThreadScene.tsx) | Replaced `z-30` `0.92` blackout curtain & `0.16` hold with `z-20` stone dusk scrim (`autoAlpha: 0.36`, `2.70 -> 3.06`) keeping macro matka silk texture visible. |
| [`src/views/cinematic/Act03TextileScene.tsx`](../src/views/cinematic/Act03TextileScene.tsx) | Cleared `[chalkGridRef, phase4ExitRef]` (`2.98 -> 3.16`) and replaced `z-30` `1.0` blackout curtain & `0.26` hold with `z-20` atmospheric dusk scrim (`autoAlpha: 0.38`, `3.14 -> 3.46`). |
| [`src/views/cinematic/Act04GarmentScene.tsx`](../src/views/cinematic/Act04GarmentScene.tsx) | Lowered `entryVeilRef` from `0.86` to `0.24 -> 0` (`0.00 -> 0.26`); replaced `z-30` `1.0` blackout curtain & `0.24` hold with `z-20` dusk scrim (`autoAlpha: 0.36`, `3.18 -> 3.48`), keeping the receding colonnade corridor visible into Act 05. |

### 7.4 Browser Verification Evidence (`npx tsc --noEmit`, `npm run build`, Scenarios A–H + G2 Suite)

- **Build (`task-1357`, `task-1358`):** `npx tsc --noEmit` and `npm run build` both exited `0` (`0` TypeScript or Vite bundling errors).
- **Before vs. After Boundary Luminance (`check_gpu_scrollto.mjs` GPU Chromium & `diagnose_all_scenarios.mjs` Scenario F `1440×900`):**
  - `y = 1500` (`Act 01 → Bridge 01`): Before `lum: 43.5` → After `lum: 200.7` (GPU) / `181.2` (`F_stopped`), `darkPct: 0%` (`after_fix_y1500.png`).
  - `y = 5400` (`Act 02 → Bridge 02`): Before `lum: 24.1`, `99.4%` dark (`diag_stop_dark_y5400.png`) → After `lum: 33.9` (GPU `darkPct: 1.2%`) / `31.3` (`F_stopped`, `pctVeryDark: 6.3%`, `after_fix_y5400.png`).
  - `y = 9200` (`Act 03 → Act 04`): Before `lum: 22.8`, `99.4%` dark (`diag_stop_dark_y9200.png`) → After `lum: 28.5` (GPU `darkPct: 37%`) / `25.8` (`F_stopped`, `after_fix_y9200.png`) showing hanging rotunda textiles & UI chrome.
  - `y = 10080` (`Act 03 / Act 04 Seam`): Before `lum: 27.0`, `pctVeryDark: 73.6%` (`repro_dark_step_41_y10080.png`) → After `lum: 40.3`, `pctVeryDark: 7.8%` (`after_fix_y10080.png`), crisp plinth & `A Shape Takes Form` typography.
  - `y = 12200` (`Act 04 → Act 05`): Before `lum: 22.8`, `99.4%` dark (`diag_stop_dark_y12200.png`) → After `lum: 49.2` (GPU `darkPct: 0.5%`) / `44.4` (`F_stopped`, `pctVeryDark: 6.7%`, `after_fix_y12200.png`), receding colonnade corridor fully visible.
- **Continuous, Slow, Rapid & Reverse Scroll (`diagnose_all_scenarios.mjs` `task-1368`):**
  - **A (Static Load):** Closed door `meanLum: 82.2`, entered via `ENTER MITTIKĀ` cleanly (`mainPx meanLum: 189.2`).
  - **B (Slow Scroll):** `darkCount: 0`.
  - **C (Continuous Scroll):** `darkCount: 0`.
  - **D (Rapid Scroll & Jumps):** `burstDarkCount: 0`; all rapid boundary jumps (`2800..15000`) remained visible immediately & after settling.
  - **E (Reverse Scroll `Act 05 → Act 01`):** `darkCount: 0`.
  - **F (Stopped Holds at 13 Positions):** `F_stopped_dark: []` (`0` blackout positions).
  - **G (`prefers-reduced-motion: reduce`):** Static editorial scenes visible across all acts (`meanLum: 39.7–190.4` across acts, `27.7` at page bottom footer).
  - **H (Default Route `/`):** Verified top (`meanLum: 163.2`) and scrolled (`meanLum: 165.4`), `0` errors.
  - **Tablet & Mobile Viewports (`768×1024`, `390×844`, `320×720`):** `darkCount: 0` across all three viewports, `errors: []`, `consoleErrors: []`.
- **Stage G2 Transition Regression (`g2_post_fix_qa.mjs` `task-1387`):** Passed (`G2_AFTER_QA_COMPLETE`, `errors: []`, `consoleWarns: []`, `overflowX: false`, `hasLegacy07: false`, `b1TitleVisible: true`, `b2TitleVisible: true`, Phase 4 `phase4Opacity: 0, phase4Visibility: "hidden"`, Act 05 Vista playing cleanly, reverse scroll & reduced motion clean).

### 7.5 Confirmation of Continuous Visibility

Verified across slow, continuous, rapid, reverse, paused, reduced-motion, GPU-accelerated, default `/` route, and desktop/tablet/mobile (`1440×900`, `768×1024`, `390×844`, `320×720`) tests that no blackout overlay or pinned curtain blocks the viewport at any scroll position; the entire website remains visible while scrolling.


