# MITTIKĀ — CINEMATIC STORYBOARD & VIDEO MAPPING SPECIFICATION
## Motion Architecture Refinement & Implementation Readiness

**Document Reference:** `docs/CINEMATIC_STORYBOARD_AND_VIDEO_MAPPING.md`  
**Document Version:** 1.1.0 (Refined Implementation-Ready Specification)  
**Date:** December 1, 2026  
**Project:** MITTIKĀ Editorial Fashion Website  
**Working Directory:** `D:\Portfolio projects\Mittika\WEBSITE`  
**Git Branch:** `cinematic-redesign`  
**Baseline Commit:** `ba02af8`  
**Stage:** Stage 5.4A — Motion Architecture Refinement & Implementation Readiness  
**Status:** APPROVED ARCHITECTURAL SPECIFICATION (Planning & Controlled Specification — Zero Code Modification)

---

## 1. Executive Summary & Audit Context

### 1.1 Objective & Strategic Mandate
This specification establishes the authoritative, implementation-ready motion architecture, cinematic storyboard, and video integration strategy for the MITTIKĀ cinematic web experience (`http://localhost:3000/?cinematic`). 

Building upon the Stage 5.4 audit, this document removes speculative performance claims, refines video concurrency policies into an actionable engineering model, critically resolves multi-video playback in Acts 03 and 05, enforces strict catalog data governance, replaces generic UI styling (such as glassmorphism or blanket gradients) with restrained architectural surfaces, and outlines a controlled, phased implementation plan.

### 1.2 Current State of the Implementation
1. **Production Storefront (`/`):** Completely decoupled, stable, and verified.
2. **Cinematic Prototype (`/?cinematic`):**
   - **Sequence 00 (The Doorway):** Implemented and verified in `DoorwayEntryScene.tsx`. Interactive latch triggers `entrance-indigo-door.mp4` with a verified 9.5s fallback safety ceiling, 800ms reveal crossfade, idempotency guards, and reduced-motion bypass.
   - **Act 01 (The Sanctuary):** Implemented in `CinematicEntryScene.tsx`. Pinned 280vh viewport with static architectural still (`entrance-sanctuary.jpg`) and hero garment plate (`indigo-slub-suit.png`).
   - **Act 02 (The Thread):** Implemented in `Act02ThreadScene.tsx`. Pinned 280vh viewport with static craft plates (`traditional-yarn-dyeing.jpg`, `jamdani-weaver-loom.jpg`) and SVG tension lines.
   - **Act 03 (The Textile):** Implemented in `Act03TextileScene.tsx`. Pinned 280vh viewport with dual-video scaffolding: ambient background video (`textile-pavilion-ambience.mp4`) and centerpiece macro video (`macro-weave-bengal-cotton.mp4`).
   - **Act 04 (The Garment):** Implemented in `Act04GarmentScene.tsx`. Pinned 340vh viewport with desktop scroll-scrubbed video seeking for Phase 1 (`garment-approach-perspective.mp4`) and Phase 4 (`gallery-corridor-traversal.mp4`), with static image fallbacks on mobile.
   - **Act 05 (The Collection):** Implemented in `Act05CollectionScene.tsx`. Editorial gallery concourse displaying 5 draft catalog exhibits with unconfirmed badges, price confirmation notices, category filters, and live `ShoppingBagDrawer` integration.

---

## 2. Canonical Video Asset Archive

The project contains exactly **nine canonical Full HD master video files** in `public/assets/videos/`. All nine files share an identical capture standard: Full HD (`1920 × 1080`), progressive scan, `24.00 FPS`, encoded in `H.264 / AVC High @ L4.0` with silent stereo AAC audio tracks. Each video has an exact temporal duration of **7.92 to 7.93 seconds (190 frames)**.

The total uncompressed motion asset payload is **44.35 MB (46,507,580 bytes)**.

| Canonical Filename | File Size | Duration | Camera Movement | Primary Visual Subject | Proposed Narrative Role |
|:---|:---:|:---:|:---|:---|:---|
| **`entrance-indigo-door.mp4`** | `2.92 MB` | 7.93s | Locked tripod; 0° $\rightarrow$ 80° door swing | Symmetrical indigo double door opening inward into sunlit gallery | **Sequence 00 (The Doorway Gate)** |
| **`spatial-minimalist-traversal.mp4`** | `3.73 MB` | 7.92s | Axial forward tracking dolly | Sandstone portal with dancing tree shadows entering inner gallery | **Act 01 (Sanctuary Spatial Entry)** |
| **`macro-weave-matka-silk.mp4`** | `5.40 MB` | 7.92s | Diagonal glide; shallow DOF ($<1\text{mm}$) | Undulating golden-amber slubbed silk/cotton dune ridges in raking light | **Act 02 (The Thread / Fiber Tension)** |
| **`textile-pavilion-ambience.mp4`** | `6.32 MB` | 7.92s | Floating orbital drift with subtle yaw | Translucent layered textiles hanging from museum ceiling rails | **Act 03 (Pavilion Ambient Background)** |
| **`macro-weave-bengal-cotton.mp4`** | `5.06 MB` | 7.92s | Lateral glide across weave ridges | Macroscopic raw ecru slub cotton weave with floating fiber fuzz | **Act 03 (Weave Geometry Centerpiece)** |
| **`macro-weave-khadi-textile.mp4`** | `7.19 MB` | 7.92s | Slow horizontal drift; backlit lattice | Suspended open-mesh handloom textile with fringe & terracotta slub *(Watermarked "MITTIKĀ")* | **Act 03 (Secondary Heritage Plate)** |
| **`garment-approach-perspective.mp4`** | `6.21 MB` | 7.92s | Axial forward push-in to lapel roll | Tailored jacket on stone plinth beside vertical light-slit window | **Act 04 (Garment Inspection Hero)** |
| **`gallery-corridor-traversal.mp4`** | `2.90 MB` | 7.92s | Symmetrical 1-point axial dolly | Rectilinear colonnade corridor leading to illuminated terminal plinth | **Act 04 $\rightarrow$ Act 05 (Exit Traversal)** |
| **`gallery-exploration-vista.mp4`** | `4.64 MB` | 7.92s | Panoramic sweeping crane & arc drift | Expansive wide gallery vista; limestone plinths displaying garments | **Act 05 (Arrival Vista / Header)** |

---

## 3. The Single-Active-Motion-Video Policy

### 3.1 Policy Definition & Technical Rationale
The previously proposed "Single-Decoder Rule" was overly rigid and did not accurately reflect browser capabilities. Modern desktop GPUs and high-end mobile SoCs can handle multiple paused or ambient video elements. However, running multiple uncoordinated motion videos simultaneously causes severe practical problems:
1. **Cognitive Distraction:** Competing motion vectors dilute editorial focus and disorient the viewer.
2. **GPU Raster Contention:** Continuous full-screen texture uploads at 60 FPS create thread contention with GSAP scroll animations.
3. **Mobile Battery & Thermal Throttling:** Simultaneous hardware video decoding quickly induces thermal throttling on mobile devices.

To replace the absolute rule, the MITTIKĀ motion architecture enforces the **Single-Active-Motion-Video Policy**:

> **SINGLE-ACTIVE-MOTION-VIDEO POLICY:**  
> The experience must prioritize **exactly one actively progressing primary cinematic video** at any given moment.  
> Any secondary video in the viewport must remain visually subdued, run at a low rendering priority, or be kept paused. When an interactive, high-detail, or scroll-scrubbed video is active, all secondary videos must be paused or transitioned to static fallback plates.

### 3.2 Video State Architecture

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              VIDEO LIFECYCLE STATE MACHINE                             │
├─────────────────┬──────────────────────────────────────────────────────────────────────┤
│ State           │ Technical Behavior & Decoder Status                                  │
├─────────────────┼──────────────────────────────────────────────────────────────────────┤
│ ACTIVE_MOTION   │ Primary active video (e.g. Doorway trigger, Act 04 scrubbed seek).   │
│                 │ Full framerate, hardware decoder pipeline active. Only 1 per screen. │
├─────────────────┼──────────────────────────────────────────────────────────────────────┤
│ SUBDUED_AMBIENT │ Low-opacity background wash (e.g. Act 03 Pavilion).                  │
│                 │ Permitted ONLY when no scrubbed seeking video is active.             │
├─────────────────┼──────────────────────────────────────────────────────────────────────┤
│ PAUSED_HOLD     │ Video paused at a specific frame (holding current texture).           │
│                 │ Zero decoding cycles consumed; ready for instantaneous resumption.   │
├─────────────────┼──────────────────────────────────────────────────────────────────────┤
│ DORMANT_UNLOAD  │ Video paused, source detached, decoder buffer flushed.               │
│                 │ Mandatory for off-screen acts (>100px outside viewport).             │
└─────────────────┴──────────────────────────────────────────────────────────────────────┘
```

### 3.3 Permissible Concurrency Conditions
Simultaneous video playback (one ambient background loop + one localized foreground plate) is permitted **only** when all of the following conditions are met:
- Viewport width $\ge 1024\text{px}$ (Desktop/Large Tablet).
- OS Reduced Motion preference is inactive (`prefers-reduced-motion: no-preference`).
- Neither video is undergoing scroll-scrubbed seeking (both are playing at fixed temporal cadence).
- Background video opacity is $\le 35\%$.
- Device memory (via `navigator.deviceMemory`) is $\ge 4\text{GB}$ or undefined.

If any condition fails, the background video must transition to its high-resolution static poster still.

---

## 4. Act 03 Dual-Video Review & Decision

### 4.1 Evaluation of Current Act 03 Implementation
Act 03 (`Act03TextileScene.tsx`) currently scaffolds two simultaneous videos:
1. `textile-pavilion-ambience.mp4` (Full-screen ambient rotunda loop at 35% opacity).
2. `macro-weave-bengal-cotton.mp4` (Phase 2 centerpiece macro inspection plate).

**Visual Hierarchy Analysis:**  
The ambient pavilion video establishes spatial scale (floating sheer textiles swaying in high museum light), while the macro weave video reveals microscopic yarn architecture. In Phase 2, both videos attempt to animate simultaneously: the background curtains sway while the foreground yarn ridges glide laterally. This splits visual attention and weakens the dramatic impact of the microscopic zoom.

### 4.2 Comparison of Strategic Options

| Dimension | Option A: Maintain Dual-Video | Option B: One Video + Static Secondary | Option C: Sequential Playback |
|:---|:---|:---|:---|
| **Description** | Both videos run simultaneously during Phase 2. | Static image `rotunda-pavilion.jpg` in background; macro video in Phase 2. | **Phase 1:** Pavilion video loops. **Phase 2:** Pavilion video pauses/fades; macro video activates. **Phase 3:** Macro pauses; drape plate enters. |
| **Visual Focus** | Divided attention; background sway competes with micro fibers. | Clean focus on macro yarn; background feels static. | **Superior.** Dynamic spatial arrival in Phase 1, followed by focused microscopic immersion in Phase 2. |
| **GPU / Decoder** | 2 concurrent decoders; potential frame hitching on mobile. | 1 active decoder throughout Act 03. | **1 active decoder at any microsecond.** Predictable 60 FPS rendering. |
| **Mobile Suitability**| Poor; high battery drain and potential decoder drops. | Good; low resource demand. | **Excellent.** Desktop gets full narrative dynamism; mobile effortlessly falls back. |

### 4.3 Architectural Recommendation: Option C (Sequential Playback)
**Act 03 will implement Option C (Sequential Playback):**
- **Phase 1 (The Pavilion Arrival, 0%–25% scroll):** `textile-pavilion-ambience.mp4` plays as the ambient background, establishing the architectural rotunda.
- **Phase 2 (The Weave Anatomy Centerpiece, 25%–60% scroll):** As the centerpiece macro plate scales in, the background pavilion video smoothly pauses and dims. `macro-weave-bengal-cotton.mp4` activates as the sole moving subject.
- **Phase 3 (Living Material / Drape, 60%–85% scroll):** The macro video pauses. Focus transitions to the static draped fabric plate (`red-draped-fabric.jpg`).
- **Phase 4 (Tailoring Threshold, 85%–100% scroll):** Both videos remain paused as tailoring chalk lines guide the eye toward Act 04.

*Mobile Adaptation ($< 768\text{px}$):* Ambient background is strictly rendered via static poster `rotunda-pavilion.jpg`. The macro plate renders a high-resolution still with optional tap-to-inspect motion.

---

## 5. Act 05 Video Review & Decision

### 5.1 Evaluation of `gallery-exploration-vista.mp4` Against Act 05 Interface
Act 05 (`Act05CollectionScene.tsx`) is the **curatorial and inquiry concourse** of the website. It is an unpinned, naturally scrolling interface containing:
- 5 draft catalog specimen cards with unconfirmed badge plaques.
- Category filter buttons (`ALL`, `COATS`, `TUNICS`, `TROUSERS`).
- Interactive size selection chips.
- Add-to-Folio triggers wired to `BagContext`.
- Global `ShoppingBagDrawer` integration.

### 5.2 Comparison of Strategic Options

| Dimension | Option A: Full Ambient Background Loop | Option B: Framed One-Shot Arrival Header | Option C: Static Curatorial Poster Plate |
|:---|:---|:---|:---|
| **Description** | Full-viewport looping video behind the entire specimen grid. | Framed architectural video plate in the Act 05 header; plays arrival sequence then settles. | High-resolution static photographic plate in the header; zero video in Act 05. |
| **Collection Usability** | **Severe degradation.** Shifting background motion behind product cards impairs legibility of prices and sizes. | **High.** Motion is contained strictly within the header; catalog cards sit on calm, solid surfaces. | **Highest.** Complete editorial tranquility for product appraisal and inquiry. |
| **Visual Hierarchy** | Cluttered; visual competition between video and product cards. | Clear narrative closure; establishes the gallery volume before commerce. | Restrained and architectural; aligns with luxury fashion monograph design. |
| **Performance** | Continuous GPU rasterization under unpinned long-page scrolling. | Video pauses automatically once scrolled past header. Minimal overhead. | Zero decoding overhead; instant paint. |
| **Transition Continuity** | Fails to feel like a destination; feels like a repeating screen saver. | **Exceptional.** Matches the colonnade forward pull-back of Act 04 into arrival vista. | Smooth fade from colonnade corridor still. |

### 5.3 Architectural Recommendation: Option B (Framed Arrival Vista Header)
**Act 05 will implement Option B (Framed Arrival Vista Header):**
- `gallery-exploration-vista.mp4` will **not** run as a full-page background under the specimen grid.
- Instead, it will be housed within an **architectural header datum plate** at the top of Act 05.
- As the visitor arrives from Act 04, the vista video plays a single continuous establishing traversal (7.92s) showing the wide gallery room, then rests on its serene final frame.
- The specimen grid below rests on a clean, solid, brutalist dark surface (`bg-canvas-dark`), providing zero distraction for garment evaluation, size selection, and inquiry folio interaction.
- On mobile devices ($< 768\text{px}$), the header renders a curated high-resolution still (`wide-gallery.jpg`).

---

## 6. Performance Claims Reevaluation & Validation Plan

### 6.1 Reclassification of Performance Statements

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        PERFORMANCE STATEMENT CLASSIFICATION                            │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ 1. VERIFIED FACTS (Empirical Evidence in Current Repo):                                │
│    • All 9 canonical video assets exist, are Full HD 1080p, 24.00 FPS, and 7.92–7.93s. │
│    • Total video weight is exactly 44.35 MB (46,507,580 bytes).                        │
│    • Doorway timeout is verified at 9.5s with an 800ms reveal crossfade.               │
│    • TypeScript compiles cleanly with zero errors (`npx tsc --noEmit`).                │
│    • Bundle isolation separates production and cinematic code chunks cleanly.          │
│    • Act 04 implements desktop scroll-scrub seeking with seeking idempotency guards.    │
│    • Act 05 touch targets comply with 44px minimum sizing requirements.                │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ 2. ARCHITECTURAL TARGETS (Design Objectives to be Verified in Testing):                │
│    • Animation fluidity targeting 60 FPS on desktop under smooth scroll.               │
│    • Initial Core Web Vitals target: LCP < 2.5s on broadband connections.              │
│    • JavaScript heap memory target: < 120 MB during continuous act traversal.          │
│    • Zero cumulative layout shift (CLS < 0.05) across scene transitions.               │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ 3. UNTESTED ASSUMPTIONS (Requiring Real-World Empirical Benchmarking):                 │
│    • Cross-browser seek latency across non-Apple mobile chipsets.                      │
│    • Autoplay reliability under aggressive OS battery-saver modes.                     │
│    • Hardware video decoder concurrency ceilings on diverse mobile devices.            │
│    • Garbage collection efficacy upon unmounting video DOM nodes across browser engines│
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### 6.2 Empirical Performance Validation Plan
Future implementation stages must validate performance using the following test battery:
1. **Frame Rate Profiling:** Chrome DevTools Performance panel recording during full Act 00–05 scroll. Metric: No Long Tasks $> 50\text{ms}$; 95th percentile frame time $< 16.6\text{ms}$.
2. **Memory Leak Audit:** Heap allocation timeline before entering cinematic mode, after reaching Act 05, and upon returning to production. Metric: Zero detached HTMLVideoElement nodes; heap delta $< 15\text{MB}$.
3. **Seek Latency Benchmarking:** Instrument `performance.now()` between `currentTime` assignment and `seeked` event in Act 04. Metric: Average seek duration $< 35\text{ms}$ on desktop.

---

## 7. Accessibility Refinement & Contrast Architecture

### 7.1 Rejection of Glassmorphism & Blanket Gradients
Generic tech-aesthetic patterns—such as frosted glass cards (`backdrop-blur-md`), semi-transparent floating bubbles, or heavy gradient overlays—are **explicitly rejected**. They conflict with MITTIKĀ's earthen, architectural, and luxury craft aesthetic, and they frequently fail WCAG contrast audits when underlying video frames change.

### 7.2 Restrained Architectural Contrast Strategy
Contrast and legibility must be established through physical layout and solid surfaces:
1. **Negative Space Placement:** Editorial typography is positioned within dedicated architectural zones (e.g. left-hand columns, structured alcoves) rather than floating directly across high-motion video subjects.
2. **Solid Editorial Surfaces:** Specimen cards, curatorial plaques, and navigation controls sit on solid, opaque, or high-opacity planar surfaces (`bg-neutral-900`, `bg-canvas-dark`, `border border-neutral-800`).
3. **Localized Text Containers:** Contrast is guaranteed by the container background, completely independent of the video frame behind it.
4. **Contrast Verification:** All body copy maintains $\ge 4.5:1$ contrast against its container; title displays maintain $\ge 3.0:1$.
5. **Keyboard & Focus States:** Clear, high-contrast, unblurred focus rings (`focus-visible:ring-1 focus-visible:ring-ochre`, `outline-none`) across all interactive elements.
6. **Reduced Motion Graceful Fallback:** When `prefers-reduced-motion` is active:
   - Sequence 00 bypasses video playback, executing an immediate, calm 400ms crossfade.
   - Acts 01–04 disable GSAP pinning and scrub seeking, presenting clean vertical editorial monographs.
   - All videos are substituted with static high-resolution photographic plates.

---

## 8. Catalog Data Governance & Terminology Discipline

### 8.1 Strict Terminology Audit
To prevent misleading claims regarding product status, all project documentation and UI copy must adhere to five strictly defined terms:

| Term | Strict Architectural Definition | Current Status in Repo |
|:---|:---|:---:|
| **Catalog Entry** | Raw product data structure defined in `src/data/catalog.ts` conforming to the `Garment` interface. | 5 entries exist |
| **Draft Exhibit** | A catalog specimen displayed within the Act 05 prototype whose visual, material, and commercial details remain unconfirmed. | 5 draft exhibits active |
| **Verified Content** | Editorial descriptions, artisan provenance, and fiber specifications that have been formally audited and signed off by the brand. | **Pending brand confirmation** |
| **Verified Imagery** | Garment photography confirmed to depict the exact finished physical garment without mismatch or temporary staging. | **Pending asset confirmation** |
| **Verified Pricing** | Commercial retail pricing formally authorized by Mittka for commercial sale. | **Pending commercial confirmation** |

### 8.2 Preservation of Public Safeguards
The following user-facing safeguards must remain active across all catalog cards and detail drawers until formal brand sign-off is completed:
- Badge: `WORKING CATALOG IMAGE · DETAILS UNCONFIRMED` (`bg-neutral-800`, `text-neutral-400`, `border-neutral-700`).
- Price Notice: `PRICE AWAITING CONFIRMATION` (`text-neutral-400 font-mono text-[9px]`).
- Pricing state in data: `pricing.state: 'AWAITING_CONFIRMATION'`.

---

## 9. Controlled Phased Implementation Roadmap

Future implementation of the cinematic video experience must follow an eight-phase plan. No phase may proceed without formal verification of the preceding phase.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        REFINED 8-PHASE IMPLEMENTATION ROADMAP                          │
├─────────┬──────────────────────────────────┬───────────────────┬───────────────────────┤
│ Phase   │ Title                            │ Primary Files     │ Status in Repository  │
├─────────┼──────────────────────────────────┼───────────────────┼───────────────────────┤
│ PHASE 1 │ Video Lifecycle Infrastructure   │ `useCinematic...` │ **Pending (New)**     │
│ PHASE 2 │ Act 01 Sanctuary Integration     │ `CinematicEntry`  │ Planned               │
│ PHASE 3 │ Act 02 Thread Integration        │ `Act02Thread`     │ Planned               │
│ PHASE 4 │ Act 03 Textile Refinement        │ `Act03Textile`    │ Scaffolded (Refining) │
│ PHASE 5 │ Act 04 Motion Refinement         │ `Act04Garment`    │ **Substantially Done**│
│ PHASE 6 │ Act 05 Transition & Header Vista │ `Act05Collection` │ Planned               │
│ PHASE 7 │ Performance & Accessibility QA   │ All scenes        │ Planned               │
│ PHASE 8 │ Production Asset Optimization    │ Public assets     │ Deferred to Prod      │
└─────────┴──────────────────────────────────┴───────────────────┴───────────────────────┘
```

### Phase 1: Video Lifecycle Infrastructure
- **Scope:** Create a lightweight custom hook or coordinator (`useCinematicVideo`) that manages video playback, enforces the Single-Active-Motion-Video Policy, handles `IntersectionObserver` auto-pausing, and cleans up memory on unmount.
- **Relevant Files:** `src/views/cinematic/hooks/useCinematicVideo.ts` (new).
- **Dependencies:** React 19 core hooks.
- **Risks:** Premature pause triggers during fast scrolling.
- **Testing:** Verify zero memory leaks and proper pause execution via DevTools.
- **Exclusions:** No scene visual changes.

### Phase 2: Act 01 Sanctuary Integration
- **Scope:** Introduce `spatial-minimalist-traversal.mp4` as the background architectural entry layer in `CinematicEntryScene.tsx`.
- **Relevant Files:** `src/views/cinematic/CinematicEntryScene.tsx`.
- **Dependencies:** Phase 1 lifecycle hook.
- **Risks:** High contrast background obscuring curatorial monologue.
- **Testing:** Verify WCAG AA contrast against solid text containers; verify mobile static fallback.
- **Exclusions:** Hero garment plate logic unchanged.

### Phase 3: Act 02 Thread Integration
- **Scope:** Introduce `macro-weave-matka-silk.mp4` as the material background in `Act02ThreadScene.tsx`.
- **Relevant Files:** `src/views/cinematic/Act02ThreadScene.tsx`.
- **Dependencies:** Phase 1 lifecycle hook.
- **Risks:** SVG tension lines vibrating against moving fabric ridges.
- **Testing:** Test SVG visibility; ensure video auto-pauses when scrolling to Act 03.
- **Exclusions:** Telemetry layout unchanged.

### Phase 4: Act 03 Textile Refinement
- **Scope:** Refactor existing dual-video pipeline in `Act03TextileScene.tsx` to enforce **Option C (Sequential Playback)**: Phase 1 ambient pavilion loop $\rightarrow$ Phase 2 macro weave plate $\rightarrow$ Phase 3/4 pause.
- **Relevant Files:** `src/views/cinematic/Act03TextileScene.tsx`.
- **Dependencies:** GSAP ScrollTrigger phase hooks.
- **Risks:** Abrupt pause transitions between phases.
- **Testing:** Verify only one video decodes at any microsecond; verify smooth crossfades.
- **Exclusions:** Specimen copy and layout unchanged.

### Phase 5: Act 04 Motion Refinement
- **Scope:** Harden the already-functioning desktop scrubbed seeking for `garment-approach-perspective.mp4` and `gallery-corridor-traversal.mp4`. Ensure mobile static poster transitions are seamless.
- **Relevant Files:** `src/views/cinematic/Act04GarmentScene.tsx`.
- **Dependencies:** Existing GSAP context.
- **Risks:** Seeking micro-stutter on mid-tier desktop GPUs.
- **Testing:** Measure seek latency; verify mobile `< 768px` receives static stills.
- **Exclusions:** 5-step detail progression unchanged.

### Phase 6: Act 05 Transition & Header Vista Integration
- **Scope:** Implement **Option B (Framed Arrival Vista Header)** in `Act05CollectionScene.tsx`. Embed `gallery-exploration-vista.mp4` in the top header datum; play once on entry from Act 04, then settle into resting state.
- **Relevant Files:** `src/views/cinematic/Act05CollectionScene.tsx`.
- **Dependencies:** Sequence 00 / Act 04 transition markers.
- **Risks:** Interference with catalog filter performance.
- **Testing:** Verify zero background video beneath specimen cards; test inquiry drawer interaction.
- **Exclusions:** Product cards, badges, and folio bar logic unchanged.

### Phase 7: Performance, Responsive & Accessibility QA
- **Scope:** Comprehensive audit across devices (macOS Safari, Windows Chrome, iOS Safari, Android Chrome).
- **Relevant Files:** All cinematic scenes.
- **Testing:** Chrome DevTools trace, Lighthouse mobile audit, axe-core contrast audit, screen reader testing (NVDA/VoiceOver).
- **Exclusions:** No feature development.

### Phase 8: Production Asset Optimization
- **Scope:** Transcode all 9 master videos into AV1 (`.webm`) and H.264 (`.mp4`) at 1080p, 720p, and 540p. Implement byte-range streaming headers.
- **Relevant Files:** Build scripts, CDN configuration.
- **Exclusions:** Deferred to production launch.

---

## 10. Deferred Decisions & Explicit Scope Boundaries

### 10.1 Explicitly Deferred Decisions
1. **Audio Synthesis & Spatial Soundscape:** Silent audio stream maintained. Sound design deferred until all visual transitions are verified.
2. **Video Transcoding to AV1/WebM:** Deferred to Phase 8. The prototype will continue to run directly on the canonical 1080p H.264 masters.
3. **WebGL Interactive Shaders:** Procedural cloth simulation shaders remain out of scope; CSS hardware-accelerated transforms and SVG vectors satisfy design criteria.
4. **Commercial Product Verification:** Formal catalog copy, confirmed pricing, and verified lookbook photography remain deferred until brand executive review.

### 10.2 Strict Governance Confirmation
- **ZERO APPLICATION CODE WAS MODIFIED IN STAGE 5.4A.**
- **ZERO STYLES, CONFIGURATIONS, OR ASSETS WERE MODIFIED.**
- **ZERO PACKAGES WERE INSTALLED.**
- **GIT WORKING TREE DISCIPLINE HAS BEEN STRICTLY MAINTAINED.**

---

*End of Specification — MITTIKĀ Motion Architecture Refinement (Stage 5.4A)*
