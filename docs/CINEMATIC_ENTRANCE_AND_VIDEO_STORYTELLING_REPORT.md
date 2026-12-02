# MITTIKĀ — CINEMATIC ENTRANCE & VIDEO STORYTELLING REPORT

**Document Version:** 1.0  
**Status:** Implemented & Verified  
**Project:** MITTIKĀ (`d:\Portfolio projects\Mittika\WEBSITE`)  
**Git Branch:** `cinematic-redesign` (Baseline Commit: `ba02af8`, uncommitted working tree)  
**Date:** December 2, 2026  

---

## 1. Complete Video Inventory

All `.mp4` files across `VIDEO/`, `public/assets/videos/`, `dist/assets/videos/`, and nested asset folders were audited by SHA-256 hash comparison, MP4 header (`mvhd`/`tkhd`) inspection, and direct visual frame-by-frame review. There are **9 unique 1080p MP4 videos** in the repository (identical SHA-256 hashes between `public/assets/videos/` and `VIDEO/`).

| # | Canonical Alias (`public/assets/videos/`) | Master File (`VIDEO/`) | Duration | Resolution | Aspect Ratio | Size | Visual Subject | Camera Movement | Existing / Prior Reference | Proposed Story Placement |
|---|---|---|---|---|---|---|---|---|---|---|
| **1** | `entrance-indigo-door.mp4` | `Dark_indigo_door_opens_inward_7057cf42_1080p.mp4` | `7.93s` | `1920 × 1080` | `16:9` | `2.92 MB` | Closed dark indigo wooden panel door in linen-plaster alcove with dappled sunlight; swings inward to reveal warm lit interior corridor. | Static locked tripod; subject-only door swing. | `DoorwayEntryScene.tsx` (old 2-step), `SpatialTransitionOverlay.tsx` (`ENTRANCE_DOOR`) | **Entrance Stage 01 (Closed frame 0) & Stage 03 (Door Opening)** |
| **2** | `spatial-minimalist-traversal.mp4` | `Camera_moving_through_minimalist…_fcc6a09d_1080p.mp4` | `7.93s` | `1920 × 1080` | `16:9` | `3.73 MB` | Exterior sandstone portal with dappled foliage shadows and dark open double doors leading into a skylit garment hall. | Smooth forward axial dolly through portal into gallery. | `SanctuaryTransitionScene.tsx`, `SpatialTransitionOverlay.tsx` (`INTER_ENVIRONMENT`) | **Entrance Stage 04 (Spatial Traversal)** |
| **3** | `gallery-corridor-traversal.mp4` | `Camera_moving_through_fashion_ga…_3d7f297f_1080p.mp4` | `7.93s` | `1920 × 1080` | `16:9` | `2.90 MB` | Symmetrical travertine colonnade corridor framing an inner room with an ivory garment on a plinth and draped ceiling fabric. | Linear dolly along colonnade axis (pulls backward from central doorway down hallway). | `Act04GarmentScene.tsx` (Phase 4 scrubbed), `CentralFashionGalleryView.tsx` (`CH 03`) | **Entrance Stage 05 (Gallery Corridor)** & **Act 04 Phase 4** (non-consecutive) |
| **4** | `gallery-exploration-vista.mp4` | `Camera_exploring_fashion_gallery_c024609b_1080p.mp4` | `7.93s` | `1920 × 1080` | `16:9` | `4.64 MB` | Wide skylit minimalist pavilion with stone floor slabs, multiple low plinths displaying draped earthy sarees/tunics, and courtyard window. | Sweeping panoramic arc/pan left-to-right across gallery hall. | `CentralFashionGalleryView.tsx` (`CH 04 VISTA`), `VIDEO_CATALOG.galleryVista` | **Entrance Stage 06 (Gallery Vista)** |
| **5** | `textile-pavilion-ambience.mp4` | `Textile_pavilion_in_fashion_gallery_5d9f0576_1080p.mp4` | `7.93s` | `1920 × 1080` | `16:9` | `6.32 MB` | Architectural sanctuary with low stone swatch table and tall suspended translucent handloom panels (ochre, terracotta, indigo, embroidered square). | Floating orbital forward drift past hanging textiles. | `Act03TextileScene.tsx` (Layer 0 ambient), `TextilePavilionView.tsx` | **Act 03 (The Textile)** ambient backdrop |
| **6** | `macro-weave-bengal-cotton.mp4` | `Macro_view_of_textile_weave_032d49c8_1080p.mp4` | `7.93s` | `1920 × 1080` | `16:9` | `5.06 MB` | Extreme macro relief of raw beige/golden-ochre slub cotton weave with loose yarns in raking sunlight. | Gentle lateral/diagonal macro glide across fabric ridges. | `Act03TextileScene.tsx` (Phase 2 scrubbed), `TextileDetailSheet.tsx` (`specimen-01`) | **Act 03 Phase 2 (The Textile)** macro weave study |
| **7** | `garment-approach-perspective.mp4` | `Camera_approaching_fashion_garme…_84e444f4_1080p.mp4` | `7.93s` | `1920 × 1080` | `16:9` | `6.21 MB` | Tailored patterned woven coat over embroidered mandarin garment on a stone plinth beside a vertical light-slit window. | Disciplined axial forward push-in toward torso & lapel. | `Act04GarmentScene.tsx` (Phase 1 scrubbed), `ProductDetailDrawer.tsx` | **Act 04 Phase 1 (The Garment)** plinth approach |
| **8** | `macro-weave-matka-silk.mp4` | `Macro_view_of_textile_weave_1ae3a758_1080p.mp4` | `7.93s` | `1920 × 1080` | `16:9` | `5.40 MB` | Undulating golden-tan slubbed silk/woven textile with embroidered geometric border in raking light. | Diagonal macro glide across fabric folds. | `TextileDetailSheet.tsx` (`specimen-02` via `macroWeaveJamdani`) | **Production `OVL-03` (`specimen-02`)** *(see Section 5 evaluation)* |
| **9** | `macro-weave-khadi-textile.mp4` | `Macro_view_of_textile_weave_759e8b68_1080p.mp4` | `7.93s` | `1920 × 1080` | `16:9` | `7.19 MB` | Backlit open-mesh handloom textile with raw fringed selvedges and terracotta threads; **carries top-right `"MITTIKĀ"` watermark**. | Slow horizontal drift across backlit lattice. | `TextileDetailSheet.tsx` (`specimen-03` & `specimen-04` via `macroWeaveKhadi`) | **Production `OVL-03` (`specimen-03/04`)** *(see Section 5 evaluation)* |

---

## 2. Opening Sequence Video Mapping

The opening experience in [CinematicEntranceSequence.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/CinematicEntranceSequence.tsx) implements the six requested stages sequentially:

| Stage | State ID | Video / Asset | Playback Behavior | Transition Mechanism |
|---|---|---|---|---|
| **Stage 01 — Closed Door** | `CLOSED_DOOR` | `/assets/videos/entrance-indigo-door.mp4` (paused at `0.02s`) over fallback `/assets/architecture/entrance-sanctuary.jpg` | No autoplay; `poster` suppressed on slot 0 so Chromium paints exact closed single-door frame `0` directly. | Waits for explicit user click/key press on `"ENTER MITTIKĀ"`. |
| **Stage 02 — Entrance Button** | `CLOSED_DOOR` → `DOOR_OPENING` | `"ENTER MITTIKĀ"` architectural threshold button | Accessible (`aria-label`, `min-h-[52px]`, `focus-visible` ring, hover/active states). Locks repeated activation (`hasActivatedRef` + `disabled`). | Calls `video.play()` synchronously inside the user gesture (or triggers reduced-motion direct handoff). |
| **Stage 03 — Door Opening** | `DOOR_OPENING` | `/assets/videos/entrance-indigo-door.mp4` | Muted, inline, no controls, `loop={false}`. Pre-warms Stage 04 (`spatial-minimalist-traversal.mp4`) in background slot. | Advances on `ended` with `380ms` dissolve over held final frame; releases Stage 03 decoder. |
| **Stage 04 — Spatial Traversal** | `SPATIAL_TRAVERSAL` | `/assets/videos/spatial-minimalist-traversal.mp4` | Muted, inline, no controls, `loop={false}`. Pre-warms Stage 05 (`gallery-corridor-traversal.mp4`). | Advances on `ended` with `380ms` dissolve over held final frame; releases Stage 04 decoder. |
| **Stage 05 — Gallery Corridor** | `GALLERY_CORRIDOR` | `/assets/videos/gallery-corridor-traversal.mp4` | Muted, inline, no controls, `loop={false}`. Pre-warms Stage 06 (`gallery-exploration-vista.mp4`). | Advances on `ended` with `380ms` dissolve over held final frame; releases Stage 05 decoder. |
| **Stage 06 — Gallery Vista** | `GALLERY_VISTA` | `/assets/videos/gallery-exploration-vista.mp4` | Muted, inline, no controls, `loop={false}`. No further pre-warming. | On `ended`, triggers `REVEALING_WEBSITE` (`700ms` dissolve) → `MAIN_EXPERIENCE` and releases decoder. |

---

## 3. Entrance State Architecture

Implemented in [CinematicEntranceSequence.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/CinematicEntranceSequence.tsx) and [CinematicPrototype.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/CinematicPrototype.tsx):

1. **Initial Closed-Door State (`CLOSED_DOOR`):** Renders only slot `0` (`entrance-indigo-door.mp4` paused at `0.02s`) and locks `document.body.style.overflow = 'hidden'`. `<main>` (Acts 01–05) is unmounted so no background videos decode and no scroll-pins trigger prematurely.
2. **Interactive Button States (Hover, Focus, Pressed):** Hover shifts background and hairline border; `focus-visible` renders a `2px` ochre focus ring (`ring-offset-canvas-dark`); pressing sets `isButtonPressed = true` and `hasActivatedRef.current = true` to block duplicate activations.
3. **Sequential 2-Slot Video Pipeline:** At any moment during playback, only the active `<video>`, the `380ms` outgoing crossfade `<video>` (immediately released via `pause()`, `removeAttribute('src')`, `load()`), and the single next clip (`preload="auto"`, `opacity-0`, paused at `0s`) exist in the DOM.
4. **Loading / Playback Failure & Stall Watchdog:** A `10,000ms` progress-aware stall watchdog (`onTimeUpdate` resets it; `document.hidden` pauses it) and `onError` / `play()` `catch` transition cleanly to a `role="alert"` recovery panel over the stage's architectural still image (`entrance-sanctuary.jpg`, `sunlit-gallery.png`, `colonnade-gallery.jpg`, `wide-gallery.jpg`) offering **Retry Stage**, **Continue Sequence**, and **Enter MITTIKĀ Website Directly**.
5. **Reduced-Motion Alternative:** When `prefers-reduced-motion: reduce` or `manualReducedMotion` is active, zero `<video>` elements are mounted in the entrance. Stage 01 presents the static closed-door architectural composition with `"REDUCED MOTION · DIRECT ENTRY"`, and clicking `"ENTER MITTIKĀ"` executes a calm `260ms` fade directly into `MAIN_EXPERIENCE`.
6. **Direct Deep-Link Bypass:** Hash URLs targeting `#act-*` (such as `/?cinematic#act-05`) initialize directly in `MAIN_EXPERIENCE` and scroll to the requested act after `ScrollTrigger.refresh()`.

---

## 4. Existing Website Handoff Architecture

After Stage 06 (`GALLERY_VISTA`) finishes:
1. `onRevealStart()` scrolls `window` to `(0, 0)` and switches `entranceStage` in [CinematicPrototype.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/CinematicPrototype.tsx) to `'REVEALING_MAIN'`, mounting `<main>` (`CinematicEntryScene` → `Act02ThreadScene` → `Act03TextileScene` → `Act04GarmentScene` → `Act05CollectionScene`) and the Inquiry Folio overlays (`ShoppingBagDrawer`, `OrderReviewModal`, `CustomerDetailsModal`, `InquiryConfirmationModal`) underneath the dissolving entrance overlay.
2. After `700ms`, `onComplete()` sets `entranceStage` to `'MAIN_EXPERIENCE'`, unmounts `CinematicEntranceSequence`, restores `document.body.style.overflow`, refreshes GSAP `ScrollTrigger` on `requestAnimationFrame`, and moves focus to `#act-01` (`tabIndex={-1}`, `focus({ preventScroll: true })`).
3. Production route isolation in [src/main.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/main.tsx) remains intact: visiting `/` loads `index-DTecfWCF.js` (`274.87 kB`) without downloading `CinematicPrototype-CfbdRlJ5.js` (`210.71 kB`) or GSAP.

---

## 5. Video-to-Scene Mapping & Non-Integrated Footage Rationale

- **Opening Entrance (`/?cinematic` Stages 03–06):** `entrance-indigo-door.mp4` → `spatial-minimalist-traversal.mp4` → `gallery-corridor-traversal.mp4` → `gallery-exploration-vista.mp4`.
- **Main Cinematic Website (`Acts 01–05`):**
  - `Act 01` ([CinematicEntryScene.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/CinematicEntryScene.tsx)): Photographic broadsheet (`entrance-sanctuary.jpg`, `earthy-editorial-portrait.jpg`) — avoids replaying the door video immediately after the entrance.
  - `Act 02` ([Act02ThreadScene.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/Act02ThreadScene.tsx)): Photographic skein & loom study (`traditional-yarn-dyeing.jpg`, `jamdani-weaver-loom.jpg`).
  - `Act 03` ([Act03TextileScene.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/Act03TextileScene.tsx)): `textile-pavilion-ambience.mp4` (ambient) + `macro-weave-bengal-cotton.mp4` (Phase 2 scrubbed).
  - `Act 04` ([Act04GarmentScene.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/Act04GarmentScene.tsx)): `garment-approach-perspective.mp4` (Phase 1 scrubbed) + `gallery-corridor-traversal.mp4` (Phase 4 reverse-dolly gateway into Act 05 — separated from Stage 05 by Stage 06 and Acts 01–04 Phase 3, so never consecutive).
  - `Act 05` ([Act05CollectionScene.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/Act05CollectionScene.tsx)): Interactive collection catalog, filters, and Inquiry Folio integration.
- **Footage Evaluated & Intentionally Retained Outside Acts 01–05:**
  - `macro-weave-matka-silk.mp4`: Depicts woven bordered cloth rather than raw unspun yarn, so placing it in Act 02 (*The Thread*) would contradict the pre-weave narrative; adding it alongside `macro-weave-bengal-cotton.mp4` in Act 03 would double macro video decoding. It remains actively mapped to production `OVL-03` (`TextileDetailSheet.tsx` for `specimen-02`).
  - `macro-weave-khadi-textile.mp4`: Contains a burned-in `"MITTIKĀ"` wordmark watermark in the top-right corner that collides visually with HUD/phase headers in the dark cinematic acts. It remains actively mapped to production `OVL-03` (`TextileDetailSheet.tsx` for `specimen-03` and `specimen-04`).

---

## 6. Components Modified & Created

- **Created:** [src/views/cinematic/CinematicEntranceSequence.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/CinematicEntranceSequence.tsx) — Unified 6-stage entrance state machine, 2-slot sequential video pipeline, reduced-motion direct entry, and failure/stall recovery UI.
- **Modified:** [src/views/cinematic/CinematicPrototype.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/CinematicPrototype.tsx) — Replaced the 2-step `DOORWAY`/`SANCTUARY_TRANSITION` split with `CinematicEntranceSequence`, deferred `<main>` mount until handoff reveal, added `ScrollTrigger.refresh()` synchronization, added `aria-live` motion announcements, and mounted `OrderReviewModal`, `CustomerDetailsModal`, and `InquiryConfirmationModal`.
- **Modified:** [src/views/cinematic/hooks/useCinematicVideo.ts](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/hooks/useCinematicVideo.ts) — Fixed stale `state` closures via `stateRef` and callback refs so `IntersectionObserver` does not re-subscribe across state transitions.
- **Modified:** [src/views/cinematic/CinematicEntryScene.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/CinematicEntryScene.tsx) — Added `tabIndex={-1}` and `focus:outline-none` on `#act-01` so programmatic focus handoff succeeds.

---

## 7. Components Preserved

- **Production `/` Experience (Unmodified):** [src/App.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/App.tsx), [src/main.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/main.tsx), `EntranceThresholdView.tsx`, `CentralFashionGalleryView.tsx`, `TextilePavilionView.tsx`, `BrandStoryView.tsx`, `LookbookView.tsx`, `ProductDetailDrawer.tsx`, `TextileDetailSheet.tsx`, `SpatialTransitionOverlay.tsx`, `AmbientVideo.tsx`.
- **Cinematic Acts & Commerce (Unmodified):** `Act02ThreadScene.tsx`, `Act03TextileScene.tsx`, `Act04GarmentScene.tsx`, `Act05CollectionScene.tsx`, `CollectionSpecimenCard.tsx`, `CollectionFolioBar.tsx`, `BagContext.tsx`, `NavigationContext.tsx`, `ShoppingBagDrawer.tsx`, `src/data/catalog.ts`, `src/data/videos.ts`.
- **Legacy Entrance Files Preserved on Disk (Not Bundled):** `DoorwayEntryScene.tsx` and `SanctuaryTransitionScene.tsx` remain untouched on disk and are tree-shaken out of the production bundle because `CinematicPrototype.tsx` no longer imports them.

---

## 8. Build & Browser Playback Verification Results

### 8.1 TypeScript & Vite Production Build (`npx tsc --noEmit && npm run build`)
- **Result:** **PASSED** (Exit code `0`, built in `2.02s`).
- **Bundle Output:**
  - `dist/index.html`: `1.15 kB` (gzip `0.61 kB`)
  - `dist/assets/index-BV9QTCoO.css`: `59.58 kB` (gzip `10.20 kB`)
  - `dist/assets/index-DTecfWCF.js`: `274.87 kB` (gzip `74.63 kB`)
  - `dist/assets/CinematicPrototype-BhU00fQr.css`: `0.88 kB` (gzip `0.40 kB`)
  - `dist/assets/CinematicPrototype-CfbdRlJ5.js`: `210.71 kB` (gzip `64.60 kB`)

### 8.2 Headless Chromium (`Chrome 159.0.8154.34`) CDP Runtime Verification (`vite preview` at `http://localhost:4173`)
All 5 automated end-to-end scenarios passed with **zero console errors** and **zero failed local asset requests**:

1. **Scenario A — Production `/` Bundle Isolation (`passed: true`):** Visiting `/` rendered `Mittka` with `hasCinematicChunk: false`.
2. **Scenario B — Full 6-Stage Entrance & Post-Handoff Website (`passed: true`, `1440×900`):**
   - `Stage 01`: `entrance-indigo-door.mp4` (`1920×1080`, `readyState: 4`) paused at `currentTime: 0.02s`; `"ENTER MITTIKĀ"` visible, enabled, focused; `<main>` unmounted (`mainMounted: false`); `body.style.overflow === 'hidden'`.
   - `Stage 02 → 03`: Clicking `"ENTER MITTIKĀ"` started `entrance-indigo-door.mp4` (`paused: false`, observed at `0.89s`).
   - `Stage 04` (`+7.14s`): `spatial-minimalist-traversal.mp4` played (`currentTime: 0.46s`, footer `"02 / 04 SPATIAL TRAVERSAL"`).
   - `Stage 05` (`+15.12s`): `gallery-corridor-traversal.mp4` played (`currentTime: 0.47s`, footer `"03 / 04 GALLERY CORRIDOR"`).
   - `Stage 06` (`+23.06s`): `gallery-exploration-vista.mp4` played (`currentTime: 0.43s`, footer `"04 / 04 GALLERY VISTA"`).
   - `Website Handoff`: `handoffComplete: true`, `body.style.overflow` cleared, all 5 acts (`act-01`..`act-05`) mounted, zero horizontal overflow, Act 05 category filter (`COATS` → 2 cards, `ALL` → 5 cards), `+ ADD TO INQUIRY FOLIO`, `ShoppingBagDrawer`, and `OrderReviewModal` all verified operational.
3. **Scenario C — Reduced Motion (`passed: true`):** With `prefers-reduced-motion: reduce`, Stage 01 rendered 0 `<video>` elements with `"REDUCED MOTION · DIRECT ENTRY"`, and clicking `"ENTER MITTIKĀ"` transitioned directly to `#act-01`.
4. **Scenario D — Video Failure & Recovery (`passed: true`):** Blocking `spatial-minimalist-traversal.mp4` triggered the `role="alert"` recovery modal over the static architectural still with working Retry / Continue / Direct Website Entry buttons; clicking `"ENTER MITTIKĀ WEBSITE DIRECTLY →"` transitioned cleanly to `#act-01`.
5. **Scenario E — Mobile Viewport (`passed: true`, `390×844`):** Closed door and `"ENTER MITTIKĀ"` (`240×52px` touch target) fit inside viewport with zero horizontal overflow.

---

## 9. Outstanding Items

- **Physical Mobile Hardware & Screen-Reader Audio QA:** Verified in headless Chromium desktop/mobile emulation; physical iOS Safari / Android Chrome touch testing and live NVDA/VoiceOver audio walkthrough remain unexecuted in this environment.
- **Catalog & Media Confirmation:** Catalog pricing and secondary garment imagery discrepancies documented in [CATALOG_INTEGRITY_AND_ASSET_GOVERNANCE.md](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/CATALOG_INTEGRITY_AND_ASSET_GOVERNANCE.md) remain awaiting atelier sign-off.
- **Git Status:** All work remains uncommitted on `cinematic-redesign` per governance rules.

---

## 10. Final Implementation Verdict

**COMPLETE & VERIFIED (Headless Chromium & Production Build).**  
The six-stage architectural entrance (`Closed Door → Entrance Button → Door Opening → Spatial Traversal → Gallery Corridor → Gallery Vista → Existing Website`) is implemented, sequentially pre-warmed without black-frame gaps, resilient to reduced-motion and media failures, and cleanly hands off into the preserved Acts 01–05 and Inquiry Folio experience while keeping the `/` production bundle isolated.
