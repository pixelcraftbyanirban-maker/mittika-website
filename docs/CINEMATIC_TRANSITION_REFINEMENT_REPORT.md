# MITTIKĀ — CINEMATIC TRANSITION & SCROLL ANIMATION REFINEMENT REPORT

**Project:** MITTIKĀ (`d:\Portfolio projects\Mittika\WEBSITE`)  
**Branch:** `cinematic-redesign` (`HEAD: ba02af8`)  
**Date:** 2026-12-02  
**Build & Runtime Target:** Vite production build (`npm run build`) inspected via `vite preview` + headless Chromium

---

## 1. Root Cause of Each Issue

1. **Threshold Craft (`Act 01`) card did not disappear completely on exit**
   - In `CinematicEntryScene.tsx`, Phase 3 (`2.0 -> 3.0`) only tweened `heroPlateRef` to `{ opacity: 0.3, scale: 0.96, y: -24 }` and `[headlineRef, supportingTextRef, curatorialMetaRef]` to `{ opacity: 0.35, y: -18 }`.
   - `craftDetailRef` had no exit tween (`opacity: 1` remained static), and the accent hairline divider remained un-animated. When `#act-01` unpinned into `#act-02`, the Threshold Craft card and focus card remained partially visible over the section seam.

2. **Abrupt boundaries without slice/slide transitions**
   - Pinned acts ended cleanly on flat vertical edges without an intermediate architectural transition layer between Act 01 (`#E3DDD5` linen) and Act 02 (`#1E1C1A` charcoal), or between Acts 02, 03, 04, and 05.

3. **Thread (`Act 02`) and Architecture of Weave (`Act 03`) video synchronization & card overlap**
   - **Act 02 (`Act02ThreadScene.tsx`):** Had no `<video>` integration despite `macro-weave-matka-silk.mp4` being mapped in the media audit for Act 02; `secondaryPlateRef` entered horizontally (`x: 20 -> 0`) while `primaryPlateRef` scaled simultaneously (`scale: 1.02`); both cards exited only to `opacity: 0.3`, `craftDetailRef` and the hairline divider never exited, and plate captions clipped under `h-full` inside `overflow-hidden`.
   - **Act 03 (`Act03TextileScene.tsx`):**
     - `bgCinematic` (`textile-pavilion-ambience.mp4`) rendered at `opacity-25` before ready and lacked an independent base `<img>`, creating potential dark flash before decoding; it also ran concurrently with Phase 2's scrubbed `macroVideoRef` (`macro-weave-bengal-cotton.mp4`).
     - `macroVideoRef` had no `useCinematicVideo` lifecycle controller and remained static on mobile (`< 768px`).
     - Phase transitions (`0.65 -> 0.95` vs `0.95`, `1.75 -> 2.05` vs `2.05`) overlapped under `scrub: 1` smoothing, leaving `PLATE 03A` visible behind `PLATE 03B`, and Phase 4 exited `drapePlateRef` (`PLATE 03C`) and `phase3GroupRef` only to `autoAlpha: 0.35`.
   - **OS `prefers-reduced-motion: reduce` bug across Acts 01, 02, and 04:**
     - `CinematicEntryScene.tsx`, `Act02ThreadScene.tsx`, and `Act04GarmentScene.tsx` computed `manualReducedMotion ?? osPrefersReducedMotion`. Because `CinematicPrototype.tsx` passes `manualReducedMotion={false}`, `false ?? true` evaluated to `false`, preventing Act 04's reduced-motion video-free fallback from engaging under OS reduced-motion settings.

---

## 2. Files Modified

| File | Scope of Changes |
|---|---|
| `src/views/cinematic/cinematic.css` | Added `.cinematic-section-slice` compositor layer helper with `@media (prefers-reduced-motion: reduce)` hide override. |
| `src/views/cinematic/CinematicEntryScene.tsx` | Added complete Phase 3 exit (`autoAlpha: 0, y: -96, scale: 0.94` on `heroPlateRef`; `autoAlpha: 0` on `craftDetailRef`, text refs, `dividerRef`, and `exitStateRef`), soft `transitionCurtainRef` veil (`0 -> 0.45`) leading into `bridge-01-02`, and fixed reduced-motion `||` logic. |
| `src/views/cinematic/Act02ThreadScene.tsx` | Integrated viewport-synchronized `macro-weave-matka-silk.mp4` via `useCinematicVideo` over permanent `colonnade-gallery.jpg` Layer 0 base; separated non-overlapping card grid timing, fixed `flex-col` caption containment and HUD top clearance, added complete Phase 3 exit (`autoAlpha: 0`), soft `transitionCurtainRef` veil (`0 -> 0.45`) into `bridge-02-03`, and fixed reduced-motion `||` logic. |
| `src/views/cinematic/Act03TextileScene.tsx` | Added section `IntersectionObserver` + `onToggle` gating; added permanent `rotunda-pavilion.jpg` base under `bgCinematic`; paused `bgCinematic` while Phase 2 macro video is active; wired `macroCinematic` (`useCinematicVideo`) over `jamdani-weave-macro.jpg` with desktop scroll scrubbing and mobile autonomous play; added strict non-overlapping dead-zone buffers (`0.85 -> 0.94`, `2.02 -> 2.10`), complete `autoAlpha: 0` exits before Act 04, HUD clearance, and `flex-col` plate caption containment. |
| `src/views/cinematic/Act04GarmentScene.tsx` | Fixed reduced-motion `||` evaluation (`manualReducedMotion || osPrefersReducedMotion`), added permanent underlying stills with ready-state opacity fades for `garment-approach-perspective.mp4` and `gallery-corridor-traversal.mp4`, fixed HUD top clearance, `flex-col` plate caption containment, and Phase 4 exit curtain -> Act 05. |
| `src/views/cinematic/SectionVideoBridge.tsx` | Created scroll-scrubbed inter-section video bridge (`h-[145vh]`, pinned `100dvh`, `IntersectionObserver` `500px` pre-warm + active gating, permanent poster `<img>` beneath `<video>`, desktop `seekTo`, mobile autonomous play/pause, omitted when `isReducedMotion`). |
| `src/views/cinematic/CinematicPrototype.tsx` | Wired `<SectionVideoBridge id="bridge-01-02">` (`macro-weave-khadi-textile.mp4`) between Act 01 and Act 02, and `<SectionVideoBridge id="bridge-02-03">` (`spatial-minimalist-traversal.mp4`) between Act 02 and Act 03 (`isReducedMotion` respected). |

No existing video assets were modified, renamed, or deleted; no dependencies were added; storefront `/` and Stage G1 behavior were left untouched.

---

## 3. Video Transition Improvements

- **Underlying permanent still frames:** Act 02 (`colonnade-gallery.jpg`), Act 03 (`rotunda-pavilion.jpg`, `jamdani-weave-macro.jpg`), and Act 04 (`wide-gallery.jpg`, `colonnade-gallery.jpg`) render static `<img>` plates beneath `<video>` elements so initial load or network stall never flashes black frames.
- **Readiness-gated reveals:** Section videos remain `opacity-0` until `(isPlayableReady || isReady)` and fade in (`duration-500` / `duration-700`) over base stills.
- **Single-active-video discipline:**
  - Act 02 (`macro-weave-matka-silk.mp4`) activates on section intersection (`threshold: 0.08`, `rootMargin: 120px`) and pauses when leaving Act 02.
  - Act 03 (`textile-pavilion-ambience.mp4`) activates inside Act 03 Phases 1 & 3 and automatically pauses during Phase 2 (`0.27 <= p <= 0.60`), while `macro-weave-bengal-cotton.mp4` takes over strictly inside Phase 2 (`bgPausedDuringMacro: true` verified in Chromium).
- **Dedicated Inter-Section Video Bridges (`SectionVideoBridge.tsx`):**
  - **Bridge 1 → 2 (`bridge-01-02`, Act 01 → Act 02):** Renders scroll-scrubbed `/assets/videos/macro-weave-khadi-textile.mp4` over a permanent poster `<img>` (`TRANSIT 01 → 02`), pre-warmed via `IntersectionObserver` (`500px` rootMargin). Browser-verified in Chromium at `1440×900`: `ready: 4`, `t: 3.1`, `opacity: 1`, `overflowX: false` (inspected in `tr_b12_bridge.png`).
  - **Bridge 2 → 3 (`bridge-02-03`, Act 02 → Act 03):** Renders scroll-scrubbed `/assets/videos/spatial-minimalist-traversal.mp4` over a permanent poster `<img>` (`TRANSIT 02 → 03`), pre-warmed via `IntersectionObserver` (`500px` rootMargin). Browser-verified in Chromium at `1440×900`: `ready: 4`, `t: 2.9`, `opacity: 1`, `overflowX: false` (inspected in `tr_b23_bridge.png`).
  - Both bridges switch to autonomous play/pause on compact/mobile viewports and are omitted cleanly when `prefers-reduced-motion: reduce` is active.

---

## 4. Threshold Craft Exit Verification (`Act 01`)

- **Browser Verified (`1440×900`, `768×1024`, `390×844`, `320×720`):**
  - Enter (`scrollY = 0`): `h1Opacity: 1`, `plateOpacity: 1`.
  - Exit (`87%` / `88%` progress, prior to curtain fill): `h1Opacity: 0`, `plateOpacity: 0`, `plateVisibility: "hidden"`, `craftOpacity: 0`, `overflowX: false`.
  - Soft vignette veil + handoff into Bridge 1 → 2 (`97%` progress, visually inspected in `tr_d03_act01_slice.png` & `tr_b12_bridge.png`): Act 01 clears cards completely and softens via `transitionCurtainRef` (`0 -> 0.45`) into `bridge-01-02` (`macro-weave-khadi-textile.mp4`) before entering Act 02.
  - Backward scroll (`0` restored): `plateOpacity: 1`, `plateVisibility: "visible"`.

---

## 5. Thread (`Act 02`) Activation and Animation Verification

- **Browser Verified (`1440×900`, `768×1024`, `390×844`, `320×720`):**
  - Mid-scroll (`48%`): `hudClear: true`, `videoSrc: "/assets/videos/macro-weave-matka-silk.mp4"`, `videoPaused: false`, `videoReady: 4`, `videoOpacity: 0.4`.
  - Cards (`PLATE 02` & `PLATE 02B`): `plate0Opacity: 1`, `plate1Opacity: 0.9987`, `platesOverlapX: false`, `cap0Inside: true`, `cap1Inside: true`.
  - Exit (`92%`): `plate0Opacity: 0`, `plate1Opacity: 0`, `h2Opacity: 0`, visually confirmed clear in `tr_d05_act02_exit.png`.
  - Backward scroll (`act-03 -> act-02`): `backAct02Playing: true`.

---

## 6. Architecture of Weave (`Act 03`) Activation and Animation Verification

- **Browser Verified (`1440×900`, `768×1024`, `390×844`, `320×720`):**
  - Phase 1 (`14%`): `hudClear: true`, `bgPlaying: true`, `loomOp: 1`, `macroOp: 0`, `drapeOp: 0` (`tr_d06_act03_p1.png`).
  - Phase 2 (`44%`): `bgPausedDuringMacro: true`, `macroReady: 4`, `macroTime: 3.82`, `macroVidOp: 1`, `loomOp: 0`, `macroOp: 1`, `drapeOp: 0`, `cap2Inside: true` (`tr_d07_act03_p2.png`).
  - Phase 3 (`72%`): `macroOp: 0`, `drapeOp: 1`.
  - Exit (`94%`): `drapeOp: 0`, `phase3TextOp: 0` (`tr_d09_act03_exit.png`).
  - Mobile (`390×844`, `320×720`) & Tablet (`768×1024`): `macroPlayingOrReady: true`, `hudClear: true`, `capInside: true`, `overflowX: false`.

---

## 7. Card Overlap & Boundary Audit

- **Zero overlap across all active phases and endpoints:** Sequential cards in Act 01 (`heroPlateRef`, `craftDetailRef`), Act 02 (`primaryPlateRef`, `secondaryPlateRef`, `craftDetailRef`), and Act 03 (`loomPlateRef`, `macroPlateRef`, `drapePlateRef`) use deterministic `gsap.set` initial states and `autoAlpha: 0` exit buffers prior to incoming card starts or section transitions.
- **No caption clipping:** Verified `cap0Inside`, `cap1Inside`, `cap2Inside`, and Act 04 `capInside` all return `true` across desktop and mobile viewports.

---

## 8. Responsive Matrix Results

| Viewport | Threshold Craft Exit (`opacity`) | Act 02 HUD Clear / Captions / Video | Act 03 HUD Clear / Captions / Video | Horizontal Overflow |
|---|---|---|---|---|
| `320 × 720` | `0` | Clear / Inside / Active | Clear / Inside / Active | `false` |
| `390 × 844` | `0` | Clear / Inside / Active | Clear / Inside / Active | `false` |
| `768 × 1024` | `0` | Clear / Inside / Active | Clear / Inside / Active | `false` |
| `1440 × 900` | `0` (`visibility: hidden`) | Clear / Inside / Active (`ready: 4`) | Clear / Inside / Seek `3.82s` (`ready: 4`) | `false` |

---

## 9. Reduced-Motion Results (`prefers-reduced-motion: reduce`)

- **Browser Verified (`1440 × 900`):**
  - `act-01` through `act-05`: `videos: 0`, `invisibleCount: 0` (all content elements visible statically without scroll-scrub hiding).
  - `.cinematic-section-slice` curtains: `display: "none"` in DOM (`sliceDisplay: "none"`).

---

## 10. Verification Status Summary & Outstanding Observations

| Requirement / Check | Verification Status | Notes |
|---|---|---|
| TypeScript (`npx tsc --noEmit`) & `npm run build` | **Browser/CLI Verified** | Exited `0` (latest Vite build `1.81s`); `0` runtime errors. |
| Threshold Craft exit + Bridge 1 → 2 (`macro-weave-khadi-textile.mp4`) -> Act 02 | **Browser Verified** | Verified via metrics (`bridge12: ready 4, t: 3.1, opacity: 1`) + `tr_d02_act01_exited.png`, `tr_b12_bridge.png`. |
| Act 02 Thread video + non-overlapping card sync + Bridge 2 → 3 (`spatial-minimalist-traversal.mp4`) | **Browser Verified** | Verified `macro-weave-matka-silk.mp4`, `PLATE 02`/`02B`, clean exit, and `bridge23` (`ready 4, t: 2.9, opacity: 1`, `tr_b23_bridge.png`). |
| Act 03 Architecture of Weave video + card sync | **Browser Verified** | Verified `bgPausedDuringMacro: true`, `macroTime: 3.82`, dead-zone plate separation, and clean exit across all 4 viewports. |
| Scroll backwards & rapid scroll stability | **Browser Verified** | `backAct02Playing: true`, `backAct01Restored.plateOpacity: 1`, `postRapidOverflowX: false`, `0` runtime errors. |
| Reduced motion (`prefers-reduced-motion: reduce`) | **Browser Verified** | Verified `videos: 0` & `invisibleCount: 0` across Acts 01–05. |
| Live manual touch-flick physics & slow 3G cold buffering | **Partially Verified** | Verified on desktop headless Chromium loopback & responsive emulation; real hardware 3G latency / iOS Safari momentum scrolling **Not Verified**. |
| Screen reader live announcements during GSAP ScrollTrigger transitions | **Not Verified** | Requires manual assistive-technology testing (NVDA/VoiceOver). |

**Final Status:** Refined transition & scroll choreography implemented and browser-verified across `320×720`, `390×844`, `768×1024`, and `1440×900` with `0` runtime errors and `0` horizontal overflow.
