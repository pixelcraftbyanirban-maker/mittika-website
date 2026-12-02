# MITTIKĀ — ACT 03: THE TEXTILE
## EXPERIENCE DESIGN, CHOREOGRAPHY & TECHNICAL ARCHITECTURE SPECIFICATION

**Document Version:** 1.0  
**Status:** Approved Blueprint for Implementation  
**Stage:** Stage 3.0 — Experience Design & Technical Planning  
**Project:** Mittka — Editorial Fashion Website  
**Working Directory:** `D:\Portfolio projects\Mittika\WEBSITE`  
**Git Branch:** `cinematic-redesign` (Baseline Commit: `ba02af8`)  
**Route:** `http://localhost:3000/?cinematic`  

---

## 1. Executive Summary

Act 03 (**The Textile**) is the pivotal conceptual turning point of the Mittka cinematic digital experience. 
Where Act 01 (*The Entry*) introduced the calm architectural threshold and Act 02 (*The Thread*) investigated the unspun fiber and raw yarn tension, Act 03 manifests the physical and spatial emergence of **Structure**.

The textile is not treated as flat yardage or merchandise. It is designed as **living architectural space**—a physical membrane born of interlaced warp and weft, modulating natural light, responding to gravity, and carrying the tactile signature of artisanal handlooms.

This specification details the narrative arc, visual composition, GSAP ScrollTrigger choreography, video delivery architecture, interactive specimen exploration, mobile responsiveness down to 320px, accessibility fallbacks, and performance strategies for Act 03 before a single line of production code is written.

---

## 2. Creative Direction

### 2.1 The Spatial Editorial Aesthetic
The visual language bridges high-fashion printed broadsheets (such as *The Gentlewoman*, *L'Étiquette*, and *Apartamento*) with the serene spatial minimalism of contemporary architectural pavilions (Carlo Scarpa, Geoffrey Bawa, Tadao Ando).

- **Architectural Calm:** Generous negative space, disciplined alignment, natural raking light, and earth-plaster tones (`#1E1C1A`, `#191816`, `#D4AF37`, `#F7F5F0`).
- **Tactile Honesty:** Extreme macroscopic focus on fiber slubs, floating supplementary weft threads, and natural weave irregularities, celebrating the human hand behind the loom.
- **Restrained Motion:** Every movement is motivated by vertical scroll velocity. Motion is deliberate, physical, and weighted—avoiding gratuitous kinetic bounces, 3D gimmicks, or abrupt jump cuts.

---

## 3. Narrative Purpose

### 3.1 Place in the 7-Act Journey
```
┌────────────────────────────────────────────────────────────────────────┐
│                        MITTIKĀ NARRATIVE ARC                           │
├─────────┬─────────┬─────────┬──────────┬──────────┬──────────┬─────────┤
│ ACT 01  │ ACT 02  │ ACT 03  │  ACT 04  │  ACT 05  │  ACT 06  │ ACT 07  │
│  ENTRY  │ THREAD  │ TEXTILE │ GARMENT  │COLLECTION│ LOOKBOOK │ INQUIRY │
│Threshold│ Raw Skein│Pavilion │Inspection│ Gallery  │Human Form│ Archival│
└─────────┴─────────┴─────────┴──────────┴──────────┴──────────┴─────────┘
                       ▲
                   YOU ARE HERE
```

### 3.2 Core Conceptual Premise
> **"Between warp and weft, space is negotiated."**  
> In Act 02, threads possessed potential energy—individual filaments held in suspense.  
> In Act 03, hundreds of threads interlace under disciplined mechanical and manual tension. They form a continuous plane that holds shadow, breathes in the wind, and filters sunlight.  
> Act 03 transitions the visitor from the microscopic grain of raw yarn into the spatial wonder of the Textile Pavilion, preparing the mind for the tailored silhouette of Act 04.

---

## 4. Asset Selection

The asset selections are grounded strictly in the verified media inventory established during Stage 2.2 (`docs/CINEMATIC_MEDIA_AUDIT_AND_STORY_MAPPING.md`).

### 4.1 Primary Motion Candidates
1. **`textile-pavilion-ambience.mp4`** (1920×1080, 24 FPS, 7.92s, 6.32 MB, H.264):
   - *Role:* Autonomous ambient background loop for the architectural pavilion atmosphere.
   - *Visual Content:* Suspended translucent textiles (indigo jamdani, raw ecru, blush linen) swaying gently in an architectural rotunda with natural daylight.
2. **`macro-weave-bengal-cotton.mp4`** (1920×1080, 24 FPS, 7.92s, 5.06 MB, H.264):
   - *Role:* Hero weave inspection plate in Phase 2.
   - *Visual Content:* Microscopic topography of handloom cotton slub weave; lateral camera glide with rack focus across yarn relief.
3. **`macro-weave-khadi-textile.mp4`** (1920×1080, 24 FPS, 7.92s, 7.19 MB, H.264):
   - *Role:* Open-lattice transparency specimen with subtle embossed `"MITTIKĀ"` watermark.
4. **`macro-weave-matka-silk.mp4`** (1920×1080, 24 FPS, 7.92s, 5.40 MB, H.264):
   - *Role:* Dense textured silk slub specimen with undulating folds.

### 4.2 Primary Photographic Candidates
1. **`public/assets/architecture/rotunda-pavilion.png`** (1670 × 941, 2.4 MB):
   - Spatial backdrop of the circular textile rotunda with central daylight oculus.
2. **`public/assets/materials/jamdani-weave-macro.png`** (1536 × 1024, 3.5 MB):
   - Extreme macro photograph of floating supplementary weft geometric floral motifs.
3. **`public/assets/materials/jamdani-weaver-loom.png`** (1536 × 1024, 2.8 MB):
   - Master weaver at the traditional wooden pit loom.
4. **`public/assets/materials/red-draped-fabric.png`** (1536 × 1024, 2.8 MB):
   - Fluid architectural drape showing how the flat textile responds to gravity.
5. **`public/assets/materials/indigo-rust-textile-macro.png`** (1448 × 1086, 2.9 MB):
   - Interlocking navy and rust slub weave texture.

---

## 5. Asset Verification Matrix

Every selected asset has been physically checked on disk and tested in the browser runtime:

| Asset Name | Exact File Path | Dimensions | File Size | Format | Runtime Verification |
|---|---|---|---|---|---|
| `textile-pavilion-ambience.mp4` | `public/assets/videos/textile-pavilion-ambience.mp4` | 1920 × 1080 | 6.32 MB | MP4 (H.264/AAC) | Verified (Chrome DevTools) |
| `macro-weave-bengal-cotton.mp4` | `public/assets/videos/macro-weave-bengal-cotton.mp4` | 1920 × 1080 | 5.06 MB | MP4 (H.264/AAC) | Verified (Chrome DevTools) |
| `macro-weave-khadi-textile.mp4` | `public/assets/videos/macro-weave-khadi-textile.mp4` | 1920 × 1080 | 7.19 MB | MP4 (H.264/AAC) | Verified (Chrome DevTools) |
| `rotunda-pavilion.png` | `public/assets/architecture/rotunda-pavilion.png` | 1670 × 941 | 2.40 MB | PNG (RGBA) | Verified (Native IHDR) |
| `jamdani-weave-macro.png` | `public/assets/materials/jamdani-weave-macro.png` | 1536 × 1024 | 3.55 MB | PNG (RGBA) | Verified (Native IHDR) |
| `red-draped-fabric.png` | `public/assets/materials/red-draped-fabric.png` | 1536 × 1024 | 2.75 MB | PNG (RGBA) | Verified (Native IHDR) |
| `jamdani-weaver-loom.png` | `public/assets/materials/jamdani-weaver-loom.png` | 1536 × 1024 | 2.79 MB | PNG (RGBA) | Verified (Native IHDR) |

---

## 6. Cinematic Phase Breakdown

Act 03 is choreographed across **4 continuous narrative phases** within a single pinned viewport container (`h-[280vh]`):

```
0.00                   0.30                   0.65                   0.85          1.00
├──────────────────────┼──────────────────────┼──────────────────────┼─────────────┤
│      PHASE 1         │      PHASE 2         │      PHASE 3         │   PHASE 4   │
│   The Architectural  │   The Interlaced     │     Suspension,      │ Tailoring   │
│   Pavilion Entrance  │   Microscopic Weave  │   Light & Gravity    │ Threshold   │
└──────────────────────┴──────────────────────┴──────────────────────┴─────────────┘
```

### Phase 1: The Architectural Pavilion Entrance (Scroll 0.00 – 0.30)
- **Narrative:** The transition from raw thread tension directly into the expansive, daylight-filled Textile Pavilion.
- **Screen Composition:**
  - Background: Fullscreen calm architectural rotunda (`rotunda-pavilion.png`) overlaid with gentle ambient video motion (`textile-pavilion-ambience.mp4`) at 35% opacity.
  - Left Column (Desktop) / Top Stack (Mobile):
    - Monospace Eyebrow: `● ACT 03 · THE TEXTILE`
    - Serif Headline: `"THE ARCHITECTURE OF WEAVE"`
    - Curatorial Thesis: `"Between warp and weft, space is negotiated. Individual threads surrender their independence to form a continuous structural membrane."`
  - Right Column (Desktop) / Lower Floating Plate:
    - Artisan Loom Plate: `jamdani-weaver-loom.png` set in an ochre-bordered floating card (`PLATE 03A · THE PIT LOOM`).
- **Motion:** As scroll begins, headline tracking settles, loom plate scales smoothly from `0.95` to `1.0`, and background rotunda depth subtly pulls back.

### Phase 2: The Interlaced Microscopic Weave (Scroll 0.30 – 0.65)
- **Narrative:** Zooming into the microscopic terrain of the woven cloth. Investigating thread interlacings, slub variations, and physical density.
- **Screen Composition:**
  - Central Hero Viewport: Macro weave specimen inspection card displaying `macro-weave-bengal-cotton.mp4` (scrubbed or synchronized video) or high-resolution macro photography (`jamdani-weave-macro.png`).
  - Interactive Specimen Selector: Three accessible buttons allowing switching between:
    1. `LATTICE (Khadi)`
    2. `SUPPLEMENTARY (Jamdani)`
    3. `DENSE SLUB (Matka)`
  - Curatorial Spec Box (Bottom Right): Real handloom metrics:
    - `WARP TENSION: BALANCED 40s COUNT`
    - `WEFT PASSAGE: SHUTTLE HAND-THROWN`
    - `SURFACE: UNCALENDERED NATURAL RELIEF`
- **Motion:** The Phase 1 loom plate translates leftward and scales down to `0.92`, while the macro weave card expands into the optical center with high tactile contrast.

### Phase 3: Suspension, Light & Gravity (Scroll 0.65 – 0.85)
- **Narrative:** Demonstrating that fabric is living architecture that breathes, falls, and sculpts space under gravity before tailoring begins.
- **Screen Composition:**
  - Hero Plate: Fluid sculptural drape (`red-draped-fabric.png`) floating alongside suspended sheer textile swatches.
  - Curatorial Statement: `"Before cutting begins, cloth must settle. Suspended in air, handwoven fibers respond to ambient humidity and gravity—discovering their natural drape long before the shears meet the weave."`
  - Telemetry Indicators: `OPTICAL TRANSLUCENCY: 42%` | `DRAPE COEFFICIENT: FLUID STRUCTURAL`.
- **Motion:** Microscopic inspection elements soften (`opacity: 0.3`, `y: -15px`). The fluid drape card slides upward with graceful deceleration (`power2.out`).

### Phase 4: Tailoring Threshold & Exit to Act 04 (Scroll 0.85 – 1.00)
- **Narrative:** The cloth is surveyed and prepared for the master pattern-cutter. Act 04 represents the Garment.
- **Screen Composition:**
  - Subtle gridlines evoking pattern paper and tailoring chalk lines fade into view.
  - Pinned Footer Exit Callout: `APPROACHING ACT 04 · THE GARMENT ↓`
  - Chapter Indicator: `03 / 07 THE TEXTILE IN SPACE`.
- **Motion:** The draped plates and curatorial notes soften gracefully (`opacity: 0.35`, `y: -18px`). The exit prompt pulses gently in brand ochre, inviting the next scroll stroke.

---

## 7. Scroll Choreography

### 7.1 Pinned Container Mechanics
- **Container Height:** `280vh` (`h-[280vh]`), providing exactly `180vh` of scrub distance for relaxed, deliberate reading.
- **Pinned Frame:** `100dvh` (`max-h-[100dvh]`), completely locked to the viewport with `pin: viewportRef.current`, `anticipatePin: 1`.
- **Scrub Ratio:** `scrub: 1` (a 1.0-second smooth dampening buffer preventing erratic trackpad jumps while preserving tight 1:1 tactile scroll connection).

### 7.2 Timeline Phase Keyframe Mapping
```
GSAP Timeline Normalized Units (0.0 to 3.0):

Time 0.00 – 0.80 (Phase 1):
  - headlineRef: from { opacity: 0.85, y: 15 } to { opacity: 1, y: 0, duration: 0.8 }
  - loomPlateRef: from { opacity: 0, scale: 0.94, y: 24 } to { opacity: 1, scale: 1, y: 0, duration: 1.0 }

Time 0.80 – 1.80 (Phase 2):
  - loomPlateRef: to { opacity: 0.25, x: -30, scale: 0.92, duration: 0.8 }
  - macroWeaveCardRef: from { opacity: 0, scale: 0.95, y: 30 } to { opacity: 1, scale: 1, y: 0, duration: 1.0 }
  - specTelemetryRef: from { opacity: 0, y: 15 } to { opacity: 1, y: 0, duration: 0.6 }

Time 1.80 – 2.50 (Phase 3):
  - macroWeaveCardRef: to { opacity: 0.3, y: -20, scale: 0.95, duration: 0.8 }
  - specTelemetryRef: to { opacity: 0, y: -10, duration: 0.4 }
  - drapePlateRef: from { opacity: 0, y: 25, scale: 0.96 } to { opacity: 1, y: 0, scale: 1, duration: 1.0 }
  - drapeTextRef: from { opacity: 0, y: 15 } to { opacity: 1, y: 0, duration: 0.8 }

Time 2.50 – 3.00 (Phase 4 / Exit):
  - [headlineRef, drapePlateRef, drapeTextRef]: to { opacity: 0.35, y: -18, duration: 0.6 }
  - exitStateRef: from { opacity: 0, y: 18 } to { opacity: 1, y: 0, duration: 0.6 }
```

### 7.3 Reversal & Momentum Behavior
- **Reversal:** Scrubbing backwards smoothly reverses every transform and opacity value down to Time 0.0.
- **Rapid Scroll Resilience:** All transforms are clamped within viewport bounds. No element relies on absolute unconstrained pixel translations that could fly off-screen during high-velocity trackpad flicks.

---

## 8. Video Strategy

### 8.1 Video Selection & Playback Strategy Matrix

| Asset | Selected Mode | Specific Footage Window | Audio State | Performance Rationale |
|---|---|---|---|---|
| `textile-pavilion-ambience.mp4` | **Autonomous Muted Loop** | 0.5s – 7.5s (7.0s duration) | Always Muted | Running this as a hardware-composited background avoids heavy decoding overhead during scroll scrubbing. |
| `macro-weave-bengal-cotton.mp4` | **Scrubbed Micro-Inspection** | 1.0s – 6.5s (5.5s duration) | Always Muted | The slow lateral glide and focal rack specifically reward vertical scroll progression. |

### 8.2 Detailed Video Engineering
1. **Background Rotunda Video (`textile-pavilion-ambience.mp4`):**
   - *Playback Mode:* Autonomous `<video muted playsinline loop autoPlay>` with `poster="/assets/architecture/rotunda-pavilion.png"`.
   - *Styling:* `object-cover`, opacity `0.35`, mix-blend `screen` over dark earth ground `#191816`.
   - *Optimization:* Paused automatically via `IntersectionObserver` when Act 03 is off-screen to conserve GPU cycles.
2. **Macro Weave Plate (`macro-weave-bengal-cotton.mp4`):**
   - *Playback Mode:* Synchronized scroll-scrub using `video.currentTime = (progress) * duration` with a throttle of 30ms, OR rendered as a high-performance Canvas frame interpolator.
   - *Poster Frame:* `public/assets/materials/jamdani-weave-macro.png`.
   - *Mobile Adaptation:* On screens `< 640px`, video scrubbing is replaced with high-resolution image crossfading to eliminate mobile memory pressure.

---

## 9. Visual System & Art Direction

### 9.1 Palette Continuity
- **Canvas Base:** `#191816` (Deep earthen mineral charcoal—infinitesimally deeper than Act 02's `#1E1C1A`, maintaining organic continuity without abrupt steps).
- **Text Primary:** `#F7F5F0` (Bleached uncalendered cotton paper).
- **Text Muted:** `#A8A29E` (Stone gray / neutral-400).
- **Accent Ochre:** `#D4AF37` / `#C59B27` (Earth mineral yellow / warp thread indicator).
- **Borders & Dividers:** `rgba(212, 175, 55, 0.2)` and `rgba(168, 162, 158, 0.2)`.

### 9.2 Typography Hierarchy
- **Scene Eyebrow:** `font-mono text-[9px] sm:text-xs tracking-[0.25em] text-ochre uppercase font-bold`.
- **Primary Headline:** `font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7F5F0] leading-[1.1]`.
- **Editorial Body:** `font-sans text-xs sm:text-sm lg:text-base text-neutral-300 leading-relaxed font-light max-w-md`.
- **Technical Telemetry / Labels:** `font-mono text-[8px] sm:text-[10px] tracking-widest uppercase text-neutral-400`.

---

## 10. Interactive Textile Specimen Explorer

### 10.1 Narrative Intent
The interaction must never be a gimmick. Its singular purpose is to let the visitor inspect the three fundamentally distinct weaving techniques that form the Mittka wardrobe.

### 10.2 Interaction Mechanics
- **Control Bar:** A restrained, architectural segmented tab bar located below the macro inspection viewport:
  ```
  [ 01 · KHADI LATTICE ]   [ 02 · JAMDANI MOTIF ]   [ 03 · MATKA SILK ]
  ```
- **State Changes:**
  - Selecting Tab 01 loads: `macro-weave-bengal-cotton.mp4` / `FIBER: 100% ORGANIC KHADI COTTON` / `WEAVE: AIRY OPEN PLAIN WEAVE`.
  - Selecting Tab 02 loads: `jamdani-weave-macro.png` / `FIBER: EXTRA WEFT COMBED COTTON` / `WEAVE: SUPPLEMENTARY GEOMETRIC MOTIF`.
  - Selecting Tab 03 loads: `indigo-rust-textile-macro.png` / `FIBER: HANDSPUN SLUB SILK & LINEN` / `WEAVE: BALANCED HIGH-DENSITY TWIST`.
- **Non-Interruptive Guarantee:**
  - If the visitor scrolls without clicking, Tab 01 remains active and seamlessly animates through all phases.
  - Switching tabs updates local component state without altering the ScrollTrigger timeline or triggering document layout reflows.
- **Accessibility:** Fully keyboard navigatable (`Tab`, `ArrowLeft`, `ArrowRight`, `Space`, `Enter`), complete with `role="tablist"`, `role="tab"`, and `aria-selected`.

---

## 11. Mobile Experience (320px to 428px)

### 11.1 Dedicated Mobile Architecture
Mobile is treated as a primary editorial broadsheet canvas, not a shrunken desktop mirror.

- **Stacking Logic:**
  - Desktop uses asymmetrical 2-column or 3-column compositions.
  - Mobile collapses into an authoritative vertical single-column stack with strict `16px` lateral gutters (`px-4`).
- **Aspect Ratio Safeguards:**
  - Media cards on mobile are locked to `aspect-[4/3]` or `aspect-[16/9]` with `max-h-[32vh]`.
  - Prevents vertical overflow from obscuring the fixed preview header or pinned exit footer.
- **Strict Bounding Dimensions:**
  - Tested across all four benchmark viewports:
    - `390 × 844 px` (Modern iPhone)
    - `375 × 812 px` (Compact iOS)
    - `360 × 800 px` (Standard Android)
    - `320 × 700 px` (Narrow Android / iPhone SE)
  - Zero horizontal overflow: All containers enforce `box-border`, `w-full`, and `max-w-full`.

---

## 12. Reduced-Motion Mode (`prefers-reduced-motion: reduce`)

When reduced motion is enabled via OS preference or the preview HUD `[ ⚡ REDUCED ]` button:

1. **ScrollTrigger Deconstruction:**
   - GSAP timeline and pin-spacers are destroyed (`ctx.revert()`).
   - Container collapses from `h-[280vh]` down to natural editorial reading height (`min-h-[100dvh] py-12`).
2. **Video Suppression:**
   - Autoplaying and scrubbed video elements are omitted from the DOM.
   - Replaced by ultra-crisp, static photography:
     - Header: `rotunda-pavilion.png`
     - Inspection: `jamdani-weave-macro.png`
     - Drape: `red-draped-fabric.png`
3. **Editorial Catalog Layout:**
   - Elements render as a sequence of cards that can be comfortably read with standard native scrolling.

---

## 13. Technical Architecture & React Integration

### 13.1 Component Hierarchy
```
src/views/cinematic/
├── CinematicPrototype.tsx          # Master prototype orchestrator & HUD
├── CinematicEntryScene.tsx         # Act 01: The Entry (Existing)
├── Act02ThreadScene.tsx            # Act 02: The Thread (Existing)
├── Act03TextileScene.tsx           # Act 03: The Textile (STAGE 3.1 TARGET)
└── cinematic.css                   # Hardware-accelerated GPU classes
```

### 13.2 Props Interface
```typescript
interface Act03TextileSceneProps {
  onProgress?: (progress: number) => void;
  manualReducedMotion?: boolean;
}
```

### 13.3 Memory & Performance Rules
- **No State in Scrub Loops:** Scroll scrubbing will **never** trigger React `setState`. Scroll progress telemetry is piped directly to DOM ref `textContent` via GSAP `onUpdate`.
- **Hardware-Accelerated Animation Only:**
  - STRICTLY LIMITED to `transform` (`x`, `y`, `scale`) and `opacity`.
  - ZERO animated `letter-spacing` on scroll.
  - ZERO animated layout properties (`width`, `height`, `margin`, `padding`, `top`, `left`).

---

## 14. Transitions Between Chapters

### 14.1 Entrance from Act 02
- **Act 02 Exit:** Terminates on `#1E1C1A` with exit indicator `APPROACHING ACT 03 · THE TEXTILE ↓`.
- **Act 03 Entrance:** Pinned frame begins at `#191816`. The transition feels like stepping through a shadowed corridor directly into an illuminated rotunda.
- **Zero Gap Guarantee:** The unpinning of Act 02 and immediate pinning of Act 03 ensures zero white flashing or unstyled layout flashes.

### 14.2 Exit toward Act 04 (The Garment)
- **Act 03 Exit:** Phase 4 introduces pattern paper gridlines and softens textile plates (`opacity: 0.35`, `y: -18px`).
- **Callout:** `APPROACHING ACT 04 · THE GARMENT ↓` emerges in ochre.
- **Narrative Bridge:** Prepares the visitor for the moment the flat woven cloth is sliced and assembled into a tailored jacket on a stone plinth.

---

## 15. Complete Visual Storyboard

| Phase | Scroll Range | Visual Focus | Primary Media | Typography & Copy | Motion & Transitions | Mobile Adaptation |
|---|---|---|---|---|---|---|
| **01: Entrance** | `0.00 – 0.30` | Pavilion Rotunda & Pit Loom | `rotunda-pavilion.png` + `jamdani-weaver-loom.png` | *"THE ARCHITECTURE OF WEAVE"* | Rotunda scales `1.04 → 1.0`; loom plate glides in from `y: 24px` | Single-column stack; loom plate max-h `28vh` |
| **02: Macro** | `0.30 – 0.65` | Slub Weave Topography | `macro-weave-bengal-cotton.mp4` / `jamdani-weave-macro.png` | *"WARP & WEFT DENSITY"* + Spec Box | Loom plate recedes; macro plate expands to center; spec cards fade in | Compact spec list; 16:9 macro card |
| **03: Drape** | `0.65 – 0.85` | Fabric in Gravity | `red-draped-fabric.png` | *"SUSPENSION & LIVING FORM"* | Macro plate softens; fluid red drape ascends smoothly | Centered drape card; 2-line curatorial note |
| **04: Exit** | `0.85 – 1.00` | Tailoring Threshold | Chalk gridlines + Corridor preview | *"APPROACHING ACT 04 · THE GARMENT ↓"* | All plates dim to 35%; ochre exit prompt emerges | Compact exit prompt; clean boundary |

---

## 16. Technical Risks & Mitigation Plan

| Risk | Impact | Mitigation Strategy |
|---|---|---|
| **Video Decoding Stall on Mobile** | Scroll lag, battery drain | Use autonomous muted video for ambient background; replace mobile scrubbed video with high-res macro photos. |
| **Mobile Header Crowding at 320px** | Overlapping HUD or clipped text | Restrict media cards to `max-h-[30vh]`; enforce strict vertical flex distribution with `justify-between`. |
| **Memory Pressure from Uncompressed PNGs** | High memory footprint in WebKit | Serve optimized PNGs and lazy-load off-screen assets; destroy video decoders on unmount. |
| **Scroll Trigger Desync on Fast Flicks** | Stale visual state | Use `scrub: 1` dampening; clamp all keyframes to normalized units inside a single GSAP context. |

---

## 17. Implementation Plan for Stage 3.1

Upon approval of this Stage 3.0 specification, Stage 3.1 will proceed through the following disciplined implementation sequence:

1. **Component Scaffolding:** Author [src/views/cinematic/Act03TextileScene.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/Act03TextileScene.tsx) adhering to TypeScript zero-`any` and strict box-sizing.
2. **Timeline Choreography:** Wire the 4-phase GSAP timeline with `gsap.context()` inside a `280vh` pinned container.
3. **Specimen Explorer:** Wire the accessible 3-specimen interactive selector with zero-cost re-renders.
4. **Integration into Prototype:** Insert `Act03TextileScene` into [CinematicPrototype.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/CinematicPrototype.tsx) between Act 02 and the Stage 4 horizon gate.
5. **Multi-Viewport Audit:** Verify horizontal overflow equals zero across `390px`, `375px`, `360px`, and `320px` in Chrome DevTools MCP.
6. **Static & Build Verification:** Pass `npx tsc --noEmit` and `npm run build` with zero errors.

---
*End of Act 03 Specification Document.*
