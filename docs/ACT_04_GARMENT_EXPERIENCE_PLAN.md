# MITTIKĀ — ACT 04: THE GARMENT
## EXPERIENCE DESIGN, CHOREOGRAPHY & TECHNICAL ARCHITECTURE SPECIFICATION

**Document Version:** 1.1 (Stage 4.0.1 Revised & Verified Master Blueprint)  
**Status:** Approved Blueprint for Stage 4.1 Implementation  
**Stage:** Stage 4.0.1 — Blueprint Revision & Implementation Authorization  
**Project:** Mittka — Editorial Fashion Website  
**Working Directory:** `D:\Portfolio projects\Mittika\WEBSITE`  
**Git Branch:** `cinematic-redesign` (Baseline Commit: `ba02af8`)  
**Route:** `http://localhost:3000/?cinematic`  
**Author:** Senior Creative Technologist & Multidisciplinary Design Team  
**Date:** 2026-11-24  

---

## 1. Executive Summary

Act 04 (**The Garment**) is the conceptual and physical heart of the Mittka cinematic digital experience. 
Where Act 01 introduced the serene architectural threshold, Act 02 investigated raw thread tension and natural dye vats, and Act 03 manifested the woven plane suspended in light and gravity, Act 04 realizes the transformation of two-dimensional cloth into **three-dimensional wearable architecture and human presence**.

The garment is not introduced as a transactional product thumbnail or a static catalog entry. It is introduced as **inhabited volume**—a sculpted physical form that rises from a raw stone plinth, yields to the living contours of the human body, flexes with posture, and carries the identity of the wearer.

> **"Structure, shaped into presence."**

This specification establishes the creative direction, narrative objectives, asset audit, visual storyboard, GSAP ScrollTrigger timeline, responsive behavior down to 320px, reduced-motion strategy, technical architecture, and risk mitigations for Act 04 before any implementation code is authored.

---

## 2. Creative Direction

### 2.1 The Spatial Editorial Aesthetic
The visual direction bridges the austere elegance of high-fashion printed broadsheets (*L'Étiquette*, *The Gentlewoman*, *Self Service*) with the spatial gravitas of architectural sculpture (Carlo Scarpa, Isamu Noguchi, Tadao Ando).

- **Architectural Volume:** Garments are treated as structural enclosures—the first room a human body inhabits. The environment features warm travertine walls, floor-to-ceiling slit windows casting raking morning sunlight, and raw monolithic stone plinths.
- **Human Connection:** Shifting from cold museum pedestals to the breathing human form. Garments are shown both in contemplative architectural isolation and worn by models whose quiet posture conveys dignity, comfort, and organic ease.
- **Tactile Honesty:** Celebrating observable tailoring features: the clean roll of a notched lapel, contrast collar piping, button fastenings with reinforced stitch anchors, and visible handloom slub striations under raking natural light.
- **Restrained Choreography:** Avoiding kinetic gimmicks, floating badges, discount banners, or artificial 3D rotations. Every camera move and image transition is motivated directly by the visitor's vertical scroll velocity.

### 2.2 Color Tokens & Atmosphere
- **Primary Canvas Dark:** `#181716` (Deep earthen umber/charcoal background)
- **Secondary Canvas Accent:** `#1E1C1A` (Architectural wall shadow)
- **Warm Light Accent (Ochre / Brass):** `#D4AF37` / `#C8A858` (Highlight rays, telemetry borders, active badges)
- **High-Key Textile Light (Paper Ecru):** `#F7F5F0` (Headlines, body typography, natural linen plates)
- **Textile Indigo Contrast:** `#1B2A47` / `#233858` (Deep vat-dyed indigo garments)
- **Terracotta & Rust Trim:** `#A0522D` / `#8B4513` (Collar piping, cuff details, selvedge contrast)

---

## 3. Narrative Objectives

### 3.1 Place in the 7-Act Journey
```
┌────────────────────────────────────────────────────────────────────────┐
│                        MITTIKĀ NARRATIVE ARC                           │
├─────────┬─────────┬─────────┬──────────┬──────────┬──────────┬─────────┤
│ ACT 01  │ ACT 02  │ ACT 03  │  ACT 04  │  ACT 05  │  ACT 06  │ ACT 07  │
│  ENTRY  │ THREAD  │ TEXTILE │ GARMENT  │COLLECTION│ LOOKBOOK │ INQUIRY │
│Threshold│ Raw Skein│Pavilion │Form/Body │ Gallery  │Human Form│ Archival│
└─────────┴─────────┴─────────┴──────────┴──────────┴──────────┴─────────┘
                                   ▲
                              YOU ARE HERE
```

### 3.2 Core Conceptual Premise
> **THREAD → TEXTILE → GARMENT → IDENTITY**  
> "A woven textile is a surface waiting for an intention. Cut and joined by thread, it leaves the plane behind to become volume. When draped upon the shoulders of a human being, it ceases to be an object—it becomes presence, posture, and living form."

Act 04 answers the visual question left open at the close of Act 03: *How does the suspended architectural textile become wearable clothing?*

---

## 4. Media Audit & Empirical Video Verification (Act 04 Specific)

Every candidate media asset has been inspected directly in the local repository and verified frame-by-frame in the browser runtime:

### 4.1 Motion Media Candidates (`public/assets/videos/`)

| Asset Name | Dimensions | Duration / FPS | File Size | Empirical Visual Verification Findings | Act 04 Role & Suitability |
|---|---|---|---|---|---|
| `garment-approach-perspective.mp4` | 1920×1080 | 7.92s (190 f) @ 24fps | 6.21 MB | **Subject:** Knee-length tailored coat / sherwani with standing inner collar, notched/peak lapels, and botanical/floral jacquard or brocade weave, mounted on a headless torso mannequin on a rectangular limestone plinth.<br>**Camera Movement:** Disciplined, linear forward axial dolly push-in.<br>**Composition:** Starts medium-wide; tall vertical window on far left casts dramatic raking sunlight across dark concrete floor. Alcove on right.<br>**Ending Frame ($t = 7.8s$):** Tight medium-close shot focused directly on chest, lapels, collar, and shoulder seam.<br>**Scrub Suitability:** **EXCELLENT (9.5/10)**. Ideal for scroll-scrubbed physical approach. | **Hero Motion Anchor (Phase 1).** Sets the initial architectural silhouette on the plinth before tightening. |
| `gallery-corridor-traversal.mp4` | 1920×1080 | 7.92s (190 f) @ 24fps | 2.90 MB | **Subject:** High-ceilinged colonnade corridor with travertine walls, cove ceiling lighting, and polished stone floor.<br>**Camera Movement:** **REVERSE DOLLY / PULLING BACKWARD.** At $t=0.1s$, the camera is close to a central rectangular portal framing a plinth with a garment and canopy in the background. As time advances ($t=2.0s \rightarrow 7.8s$), the camera **withdraws down the hallway**, widening the field of view to reveal monumental wall returns and side portals.<br>**Destination:** Does **not** enter a multi-plinth room; it pulls back into the grand colonnade gallery hall.<br>**Scrub Suitability:** **HIGH (9/10)** as a **receding spatial reveal**. | **Exit Bridge (Phase 4).** Expands spatial scale from the intimate singular plinth outward into the grand gallery, bridging toward Act 05. |
| `gallery-exploration-vista.mp4` | 1920×1080 | 7.92s (190 f) @ 24fps | 4.64 MB | Wide sweeping crane shot across multi-plinth gallery showing several draped garments in architectural dialogue. | Reserved for **Act 05 Hero Exhibition**. (Too broad for single garment focus). |
| `spatial-minimalist-traversal.mp4` | 1920×1080 | 7.92s (190 f) @ 24fps | 3.73 MB | Forward tracking dolly from outdoor courtyard through open doorway into an expansive gallery with multiple plinths and hanging textiles. | Alternative transition asset; reserved for Act 05 opening sequence. |

### 4.2 Garment Still Photography Candidates (`public/assets/garments/` & `3D VIEWS/`)

| Asset Path | Dimensions | File Size | Subject & Observable Physical Traits | Composition & Background | Act 04 Suitability & Role |
|---|---|---|---|---|---|
| `public/assets/garments/mandarin-collar-shirt.png` | 1199×1312 (0.91) | 2.80 MB | Handloom Indigo Mandarin-Collar Shirt with terracotta/rust collar band and cuff trims. Observable slub yarn texture. | Front view on textured linen ecru background. Centered framing, crisp shoulder line. | **Phase 2 Hero Silhouette Plate.** Directly corresponds to model portrait in Phase 3. **RATING: 10/10.** |
| `public/assets/garments/navy-tweed-suit.png` | 1024×1536 (0.67) | 2.43 MB | Tailored Navy Tweed Suit with rust notched lapel trim over ecru shirt. Three-dimensional torso mannequin. | Full-length vertical portrait on warm linen backdrop. Clean silhouette, clear lapel roll. | **Phase 2 Secondary Form Plate.** Demonstrates structural suiting. **RATING: 9/10.** |
| `public/assets/garments/navy-suit-detail.png` | 1536×1024 (1.50) | 3.22 MB | Close-up macro of notched lapel roll, chest welt pocket edge, horn button fastening with visible stitch anchors, and textured weave relief. | Macro horizontal shot, shallow depth of field, warm raking light. | **Phase 2 Construction Macro Inset.** Grounded observational craft plate. **RATING: 10/10.** |
| `public/assets/garments/red-matka-silk-suit.png` | 1024×1536 (0.67) | 2.03 MB | Three-piece tailored crimson matka silk suit (jacket, vest, trousers) on torso stand. | Full-length vertical portrait on neutral ecru backdrop. Sharp tailoring lines. | Optional collection preview in transition phase. **RATING: 8/10.** |
| `3D VIEWS/Back View of Textured Indigo Shirt.png` | 1199×1312 (0.91) | 2.52 MB | Rear perspective of Handloom Indigo Shirt showing shoulder yoke, central pleat, and sleeve drape. | Centered rear framing matching front view dimensions exactly. | **Multi-angle perspective asset.** Can crossfade with front view. **RATING: 9/10.** |

### 4.3 Editorial Model Photography Candidates (`public/assets/models/` & `3 MODELS/`)

| Asset Path | Dimensions | File Size | Subject & Styling | Mood & Posture | Act 04 Suitability & Role |
|---|---|---|---|---|---|
| `public/assets/models/earthy-editorial-portrait.png` | 1024×1536 (0.67) | 2.30 MB | Male model wearing the **exact same** handloom indigo mandarin shirt with rust collar/cuff trim seen in `mandarin-collar-shirt.png`, paired with ecru linen trousers. | Relaxed, contemplative contrapposto standing against warm oatmeal linen backdrop. Natural light. | **Phase 3 Hero Inhabited Form Plate.** Direct visual correspondence to the unpopulated garment plate. **RATING: 10/10.** |
| `public/assets/models/indigo-woven-dress.png` | 1024×1536 (0.67) | 2.30 MB | Female model wearing sculptural A-line indigo handloom midi dress with terracotta accent border along vertical pleat. | Poised standing pose with hands resting quietly in deep pockets. Strong silhouette. | **Phase 3 Human Presence Plate.** Celebrates dress drape and feminine volume. **RATING: 10/10.** |
| `public/assets/models/textured-ivory-kurta.png` | 1024×1536 (0.67) | 2.14 MB | Male model in structured ivory handloom kurta with slate trim and earth-grey trousers. | Full-length editorial stance. Clean minimal lines. | High quality; excellent candidate for Act 05 collection roster. **RATING: 8/10.** |
| `3 MODELS/Man_wearing_white_blazer_2K_20260928235426.jpg` | 1792×2400 (0.75) | 591 KB | Model in contemporary white blazer. | Cold studio lighting; cool tone balance diverges from Mittka warm earth palette. | **REJECTED.** Color temperature mismatch. |
| `3 MODELS/Model_wearing_chanderi_midi_dress_2K_20260929202059.jpg` | 2752×1536 (1.79) | 600 KB | Model seated on patio bench in sunlight. | Complex outdoor architectural context; breaks continuity of gallery sanctuary. | **REJECTED.** Background distraction. |

---

## 5. Selected Assets vs. Rejected Assets

### 5.1 The Canonical Act 04 Asset Suite

```
ACT 04 CANONICAL ASSET SUITE
├── Hero Motion Anchor (Phase 1):
│   └── public/assets/videos/garment-approach-perspective.mp4 (Axial approach / silhouette on plinth)
├── Exit Motion Bridge (Phase 4):
│   └── public/assets/videos/gallery-corridor-traversal.mp4 (Receding colonnade spatial reveal)
├── Garment Architecture Plates (Phase 2):
│   ├── public/assets/garments/mandarin-collar-shirt.png (Front architectural silhouette)
│   ├── 3D VIEWS/Back View of Textured Indigo Shirt.png (Back shoulder yoke & drape)
│   └── public/assets/garments/navy-suit-detail.png (Macro tailoring detail: lapel & buttons)
├── Inhabited Form Plates (Phase 3 - Human Presence):
│   ├── public/assets/models/earthy-editorial-portrait.png (Direct correspondence: model wearing indigo shirt)
│   └── public/assets/models/indigo-woven-dress.png (Complementary volume: female dress silhouette)
└── Environmental & Fallback Backdrops:
    ├── public/assets/architecture/wide-gallery.png (Still background for mobile/reduced motion)
    └── public/assets/architecture/colonnade-gallery.png (Corridor traversal still fallback)
```

### 5.2 Rejected Assets & Justification
1. **`3 MODELS/ChatGPT Image Sep 29 & 30.png`:** Synthetically generated images with erratic lighting vectors and non-standard artifacting. Incompatible with Mittka's museum-grade editorial standard.
2. **`3 MODELS/Man_wearing_white_blazer_2K_20260928235426.jpg`:** Cool, fluorescent studio strobe lighting contradicting the warm amber/travertine natural lighting established across Acts 01–03.
3. **`3 MODELS/Model_wearing_chanderi_midi_dress_2K_20260929202059.jpg`:** Outdoor courtyard with patio furniture that disrupts the enclosed gallery narrative.
4. **`macro-weave-bengal-cotton.mp4`:** Already served as the hero centerpiece of Act 03. Re-using it in Act 04 would create narrative repetition and dilute the progression from textile into garment.

---

## 6. Storyboard & Cinematic Experience

Act 04 unfolds across **four distinct, sequentially choreographed phases** within a single pinned viewport container. The scroll distance is calibrated to narrative pacing rather than a locked pixel height:

```
0.00                   0.22                   0.52                   0.80          1.00
├──────────────────────┼──────────────────────┼──────────────────────┼─────────────┤
│      PHASE 1         │      PHASE 2         │      PHASE 3         │   PHASE 4   │
│   The Silhouette     │  Form Lives in the   │  Cloth Meets the     │ Beyond the  │
│   Emerges on Plinth  │  Details (Progress.) │  Human Form (Pivot)  │ Singular Form│
└──────────────────────┴──────────────────────┴──────────────────────┴─────────────┘
```

### 6.1 Scene 01: The Silhouette Emerges on the Plinth (Scroll 0.00 – 0.22)
- **Visual Composition:** The screen opens in high-contrast architectural chiaroscuro. On the far left, natural morning sunlight pours through a tall vertical slit window. In the center-right of the frame stands a monolithic stone plinth supporting a tailored jacquard coat on a torso stand.
- **Narrative Motion:** As the user scrolls, `garment-approach-perspective.mp4` executes its slow, disciplined forward axial push-in. The camera moves toward the plinth, tightening toward the upper chest and lapel.
- **Typography:** Deep umber backdrop with luminous ecru text:
  - Header Tag: `ACT 04 / 07 · THE GARMENT`
  - Headline: `A SHAPE TAKES FORM`
  - Subtitle: `Structure, shaped into presence.`
  - Narrative Copy: *"In the quiet of the gallery, cloth rises from the stone plinth into three dimensions—an architectural outline shaped by light and gravity."*
- **Spatial Focus:** Negative space dominates the right third. The garment stands solitary, like a sculpture in a minimalist museum gallery.

### 6.2 Scene 02: Form Lives in the Details — The Editorial Progression (Scroll 0.22 – 0.52)
Rather than a static two-column diptych, Phase 02 unfolds as an **editorial visual progression** driven by the visitor's scroll:

```
PHASE 02 EDITORIAL VISUAL PROGRESSION
[Step 1: Full Silhouette] ──> [Step 2: Controlled Tightening] ──> [Step 3: Detail Reveal] ──> [Step 4: Silhouette Restored]
 (mandarin-collar-shirt.png)     (optical scale & focus)          (navy-suit-detail inset)       (ready for human presence)
```

1. **Step 1: Full Silhouette Reveal:** As the video approach concludes, the Handloom Indigo Shirt (`mandarin-collar-shirt.png`) occupies the primary focal plane in generous negative space. The visitor takes in the overall proportion: shoulder line, standing band collar, button placket, and hemline.
2. **Step 2: Controlled Visual Tightening:** With ongoing scroll, the silhouette plate subtly scales and centers, drawing the eye toward the collar and chest structure.
3. **Step 3: Observable Detail Reveal:** The macro plate (`navy-suit-detail.png`) enters as an architectural inset plate, revealing observable craft features: the roll of the lapel, the contrast band piping, the horn button fastening, and the slubbed surface texture.
4. **Step 4: Relationship Between Form and Detail:** The detail plate does not replace the silhouette; it sits in balanced visual tension, providing tactile evidence while the silhouette maintains structural presence.
5. **Step 5: Return to Silhouette:** As the scroll approaches Phase 03, the detail plate recedes cleanly, leaving the pure silhouette standing alone—primed for the arrival of the human body.
- **Grounded Craft Callouts (Observable Only):**
  - `COLLAR: STRUCTURED BAND WITH CONTRAST PIPING`
  - `SURFACE: TEXTURED SLUB RELIEF`
  - `FASTENING: BUTTON ANCHORS WITH REINFORCED STITCHING`

### 6.3 Scene 03: Cloth Meets the Human Form — The Emotional Pivot (Scroll 0.52 – 0.80)
- **The Core Storytelling Mechanism: Unoccupied Garment → Human Presence:**
  - In Phase 02, the visitor thoroughly absorbed the unoccupied Handloom Indigo Shirt (`mandarin-collar-shirt.png`).
  - At the transition to Phase 03, the unoccupied garment plate gently resolves as the male model portrait (`earthy-editorial-portrait.png`) emerges in the **exact same shirt** and natural lighting.
  - This visual correspondence creates an immediate moment of authentic recognition: the abstract architectural cut has found its true proportion upon living shoulders.
- **The Coexistence of the Female Silhouette (`indigo-woven-dress.png`):**
  - Following the shirt correspondence, the sculptural indigo dress (`indigo-woven-dress.png`) enters the composition.
  - *Narrative Purpose:* Mittka creates modern-day dresses using traditional thread. While the shirt illustrates tailored structure, the A-line dress demonstrates fluid drape, feminine volume, and relaxed everyday ease (hands resting in deep pockets).
  - Together, they demonstrate that handloom cloth is a universal material language that breathes with human movement across diverse silhouettes.
- **Editorial Copy:**
  - Tag: `PHASE 03 · THE LIVING BODY`
  - Headline: `CLOTH MEETS THE HUMAN FORM`
  - Narrative Copy: *"Worn upon the shoulders, the garment ceases to be a static object. It yields to posture, moves with the body, and takes on living presence."*

### 6.4 Scene 04: Beyond the Singular Form — The Colonnade Gateway (Scroll 0.80 – 1.00)
- **Visual Composition:** The human portraits gracefully fade as the background activates `gallery-corridor-traversal.mp4`.
- **Verified Motion Dynamics (Receding Spatial Reveal):**
  - The camera pulls backward down the high-ceilinged colonnade corridor away from the doorway portal.
  - The framing widens dramatically, revealing monumental travertine wall pillars, lateral cove lighting, and stone floor reflections.
  - This pull-back creates a powerful cinematic sensation: withdrawing from the intimate encounter with the singular garment and stepping out into the grand architectural expanse of the entire gallery.
- **Editorial Copy:**
  - Tag: `PHASE 04 · THE GATEWAY`
  - Headline: `BEYOND THE SINGULAR FORM`
  - Narrative Copy: *"The perspective widens down the colonnade, leaving the single silhouette behind as the space opens toward the collection."*
  - Exit Indicator: `APPROACHING ACT 05 · THE COLLECTION ↓`

---

## 7. Scene Descriptions & Visual Framing

### Scene 1: The Plinth in Chiaroscuro
- **Framing:** Medium-wide axial shot (`16:9` desktop, centered portrait crop on mobile).
- **Light Vector:** 75-degree raking angle from window on left, casting warm 3200K sunlight across dark concrete floor.
- **Palette:** Charcoal stone (`#181716`), warm limestone (`#D8CBB5`), deep brocade tones.
- **Pacing:** Disciplined forward dolly push-in decelerating as it frames the chest and collar.

### Scene 2: The Silhouette & Detail Progression
- **Framing:** Centered vertical silhouette flanked by an architectural macro inset.
- **Plate Alignment:** Asymmetric placement ensuring the garment silhouette remains the primary anchor while the detail plate provides microscopic context.
- **Pacing:** Ample scroll progression allowing the visitor to observe proportions before tightening into craft details.

### Scene 3: The Human Inhabitation
- **Framing:** Hero vertical portrait (`earthy-editorial-portrait.png`) paired sequentially with the sculptural dress plate (`indigo-woven-dress.png`).
- **Mood:** Quiet dignity, unforced elegance, natural posture. The model looks calmly beyond the lens, embodying effortless presence.
- **Palette:** Oatmeal linen backdrop (`#EAE3D2`), deep indigo cotton (`#1B2A47`), terracotta piping (`#8B4513`).

### Scene 4: The Colonnade Threshold
- **Framing:** Symmetrical central perspective down the travertine colonnade corridor.
- **Pacing:** Smooth receding dolly that widens the spatial horizon toward Act 05.

---

## 8. Phase Architecture & Dynamic Timeline Distribution

Scroll length is determined by choreography and narrative pacing rather than a rigid height assumption. Estimated travel: `260vh` to `320vh` total container height (calibrated during Stage 4.1 runtime testing).

| Phase | Scroll Range | Normalized Timeline | Dominant Visual Element | Secondary Element | Narrative Focus |
|---|---|---|---|---|---|
| **Phase 1: The Silhouette** | `0.00 – 0.22` | `0.00s – 0.22s` | `garment-approach-perspective.mp4` (video scrub / poster) | Broadsheet Title & Act Header | Cloth rises into 3D volume; silhouette on plinth. |
| **Phase 2: Form in Detail** | `0.22 – 0.52` | `0.22s – 0.52s` | Front Silhouette Plate (`mandarin-collar-shirt.png`) | Macro Inset (`navy-suit-detail.png`) | 5-step visual progression: proportion, tightening, detail, return. |
| **Phase 3: The Human Form** | `0.52 – 0.80` | `0.52s – 0.80s` | Male Portrait (`earthy-editorial-portrait.png`) | Dress Plate (`indigo-woven-dress.png`) | Unoccupied garment $\rightarrow$ living presence; masculine & feminine dialogue. |
| **Phase 4: The Gateway** | `0.80 – 1.00` | `0.80s – 1.00s` | Corridor Pull-Back (`gallery-corridor-traversal.mp4`) | Act 05 Exit Banner & Telemetry | Receding spatial reveal down colonnade toward collection. |

---

## 9. Scroll Choreography & GSAP ScrollTrigger Design

### 9.1 GSAP Timeline Choreography Logic

```typescript
// Proposed GSAP ScrollTrigger Sequence for Act 04 (Dynamic Height)
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top top',
    end: '+=220%', // Calibrated dynamically during Stage 4.1 testing
    pin: true,
    scrub: 0.75,   // Smooth physical inertia
    anticipatePin: 1,
    onUpdate: (self) => {
      // Telemetry update bypassing React re-renders
      if (progressRef.current) {
        progressRef.current.textContent = `${Math.round(self.progress * 100)}%`;
      }
    }
  }
});

// Phase 1 -> Phase 2 Transition (0.18 - 0.28)
tl.to(phase1GroupRef.current, { opacity: 0, y: -20, duration: 0.10, ease: 'power1.in' }, 0.18)
  .fromTo(phase2SilhouetteRef.current, 
    { opacity: 0, y: 30, scale: 0.98 }, 
    { opacity: 1, y: 0, scale: 1.0, duration: 0.14, ease: 'power2.out' }, 0.22);

// Phase 2 Internal Progression: Macro Detail Reveal & Recede (0.32 - 0.48)
tl.fromTo(phase2DetailRef.current,
    { opacity: 0, x: 20, scale: 0.95 },
    { opacity: 1, x: 0, scale: 1.0, duration: 0.12, ease: 'power2.out' }, 0.32)
  .to(phase2DetailRef.current,
    { opacity: 0, x: -10, duration: 0.08, ease: 'power1.in' }, 0.46);

// Phase 2 -> Phase 3 Transition: Unoccupied Garment -> Human Presence (0.50 - 0.60)
tl.to(phase2SilhouetteRef.current, { opacity: 0, duration: 0.08, ease: 'power1.in' }, 0.50)
  .fromTo(phase3ModelPortraitRef.current,
    { opacity: 0, scale: 0.98 },
    { opacity: 1, scale: 1.0, duration: 0.12, ease: 'power2.out' }, 0.52)
  .fromTo(phase3DressPlateRef.current,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' }, 0.60);

// Phase 3 -> Phase 4 Transition: Receding Colonnade Gateway (0.76 - 0.88)
tl.to(phase3GroupRef.current, { opacity: 0, y: -20, duration: 0.10, ease: 'power1.in' }, 0.76)
  .fromTo(phase4GroupRef.current, 
    { opacity: 0, scale: 1.03 }, 
    { opacity: 1, scale: 1.0, duration: 0.14, ease: 'power2.out' }, 0.80)
  .fromTo(exitCalloutRef.current, 
    { opacity: 0, y: 15 }, 
    { opacity: 1, y: 0, duration: 0.08, ease: 'power1.out' }, 0.88);
```

### 9.2 Animation Discipline & Rules
1. **GPU Acceleration Only:** Animations are strictly limited to `transform` (`x`, `y`, `scale`) and `opacity`. Zero animated layout properties.
2. **Phase Isolation:** To prevent visual collision on compact mobile screens, outgoing phase elements completely fade out before incoming phase elements reach full visibility.
3. **Stacked Grid Cell Alignment:** Text elements share identical CSS Grid coordinates (`grid-cols-1 grid-rows-1 items-center`, `col-start-1 row-start-1`) to eliminate layout jumps.
4. **Reverse Scroll Determinism:** Scrubbing backward from 100% to 0% restores every visual plate and opacity state reliably without stuck pins or visual glitches.

---

## 10. Video & Media Strategy

### 10.1 Video Deployment Architecture
Act 04 employs a two-tier video architecture:
1. **Tier 1: Scrubbed Hero Approach (`garment-approach-perspective.mp4`):**
   - *Desktop:* Scrubbed directly via ScrollTrigger or played as a seamless autonomous loop during Phase 1.
   - *Mobile / Low-Bandwidth:* Automatically replaced by a high-resolution still poster frame (`wide-gallery.png` / garment still) to eliminate mobile video decoding latency and battery drain.
2. **Tier 2: Ambient Exit Traversal (`gallery-corridor-traversal.mp4`):**
   - Acts as an ambient spatial backdrop for Phase 4.
   - Controlled by `IntersectionObserver`: video is paused when Act 04 is out of viewport, resuming only when the user scrolls into Phase 4 range.

### 10.2 Video Fallback Strategy
- Every `<video>` element is paired with an inline `<img poster>` fallback.
- If video loading encounters an error (`onError`), the component automatically toggles to high-res still photography without breaking the layout.
- Media elements use `preload="metadata"` to minimize initial bandwidth consumption.

---

## 11. Transitions: Act 03 → Act 04 → Act 05

### 11.1 The Transition from Act 03 (The Textile)
- **Act 03 Conclusion State:** Act 03 finishes with the crimson draped fabric settling in gravity (`red-draped-fabric.png`) and the indicator: `APPROACHING ACT 04 · THE GARMENT ↓`.
- **Act 04 Entry Connection:** As Act 03 unpins, the visitor glides directly into Act 04. The organic draped cloth of Act 03 dissolves into the high-contrast raking light of the garment plinth. The transition feels like stepping around a pavilion partition wall into the adjacent sculpture alcove.
- **Zero Black Frames:** No arbitrary blackout screens or abrupt white flashes. Tone continuity is maintained through shared earthen backgrounds (`#181716`).

### 11.2 The Transition into Act 05 (The Collection)
- **Act 04 Exit State:** Phase 4 activates the colonnade corridor traversal (`gallery-corridor-traversal.mp4`).
- **Visual Continuity:** The camera pulls backward down the long colonnade hallway, expanding the visual scale from the singular garment encounter into the grand architectural space of the gallery.
- **Hand-off to Act 05:** Act 05 will begin where this corridor perspective establishes its context—ready for the curated gathering of multiple garments in dialogue.

---

## 12. Responsive Experience Strategy

### 12.1 Breakpoint Matrix

| Viewport Tier | Width Range | Layout Strategy | Media Adaptation | Typography Scaling |
|---|---|---|---|---|
| **Large Desktop** | `1440px+` | Multi-column asymmetric broadsheet, generous negative space. | Full 1080p scrubbed video + high-res plates side-by-side. | Headline: `text-4xl` / `text-5xl`<br>Body: `text-base` |
| **Desktop / Laptop** | `1024px – 1439px` | Two-column balanced diptych, 32px margins. | Video on left, editorial plates and text on right. | Headline: `text-3xl`<br>Body: `text-sm` |
| **Tablet** | `768px – 1023px` | Stacked column, centered plates with compact telemetry. | Compressed aspect ratios (`4:3` or `1:1`), video muted. | Headline: `text-2xl`<br>Body: `text-xs` |
| **Compact Mobile** | `320px – 428px` | Single-column vertical stream, centered plates, zero side overflow. | Static photography fallbacks; video suppressed to conserve memory. | Headline: `text-lg` / `text-xl`<br>Body: `text-[11px]` |

### 12.2 Mobile Overflow Prevention (320px – 390px)
- Strict `max-w-full`, `overflow-hidden`, and `box-border` applied to all containers.
- All absolute overlays constrained by `inset-x-2` or `max-w-[calc(100vw-32px)]`.
- Image aspect ratios locked to `aspect-[3/4]` or `aspect-[4/5]` with `object-contain` or `object-cover`.
- Zero unmasked horizontal overflow (`document.documentElement.scrollWidth === document.documentElement.clientWidth`).

---

## 13. Reduced-Motion Strategy (`prefers-reduced-motion: reduce`)

For visitors who have enabled reduced motion at the system level:

1. **Unpinned Document Flow:**
   - The scene container height is set to `auto`.
   - ScrollTrigger pinning is completely disabled (`pin: false`).
   - The phases render as an elegant, vertical editorial catalog that scrolls naturally like an art monograph.
2. **Animation Suppression:**
   - GSAP scrubbed tweens are bypassed; all element opacities default to `1` and transforms to `0`.
   - No kinetic text reveals or scale morphs.
3. **Video Handling:**
   - Autoplaying and scrubbed videos are replaced with high-resolution static photographic posters.
4. **Preserved Information:**
   - 100% of narrative copy, craft telemetry, and garment photography remains accessible. No content is hidden or sacrificed.

---

## 14. Content & Editorial Copy

All copy is grounded strictly in observable visual features, avoiding unsupported technical claims or empty marketing hyperbole.

### Chapter Metadata
- **Act Identifier:** `ACT 04 / 07 · THE GARMENT`
- **Act Title:** `THE GARMENT`
- **Subtitle:** `Structure, shaped into presence.`

### Phase 1: The Emergence of Silhouette
- **Tag:** `PHASE 01 · THE SILHOUETTE`
- **Headline:** `A SHAPE TAKES FORM`
- **Narrative Copy:**  
  *"In the quiet of the gallery, cloth rises from the stone plinth into three dimensions—an architectural outline shaped by light and gravity."*

### Phase 2: Form Lives in the Details
- **Tag:** `PHASE 02 · THE CUT`
- **Headline:** `FORM LIVES IN THE DETAILS`
- **Narrative Copy:**  
  *"Proportion emerges through the collar, the fold, and the clean edge of the lapel. The surface weave catches the raking light, revealing subtle variations in the thread."*
- **Observable Craft Callouts:**
  - `COLLAR: STRUCTURED BAND WITH CONTRAST PIPING`
  - `SURFACE: TEXTURED SLUB RELIEF`
  - `FASTENING: BUTTON ANCHORS WITH REINFORCED STITCHING`

### Phase 3: Cloth Meets the Human Form
- **Tag:** `PHASE 03 · THE LIVING BODY`
- **Headline:** `CLOTH MEETS THE HUMAN FORM`
- **Narrative Copy:**  
  *"Worn upon the shoulders, the garment ceases to be a static object. It yields to posture, moves with the body, and takes on living presence."*

### Phase 4: Beyond the Singular Form
- **Tag:** `PHASE 04 · THE GATEWAY`
- **Headline:** `BEYOND THE SINGULAR FORM`
- **Narrative Copy:**  
  *"The perspective widens down the colonnade, leaving the single silhouette behind as the space opens toward the collection."*
- **Exit Callout:**  
  `APPROACHING ACT 05 · THE COLLECTION ↓`

---

## 15. Technical Architecture & React Integration

### 15.1 Component Structure
- **Target File:** `src/views/cinematic/Act04GarmentScene.tsx`
- **Integration Target:** `src/views/cinematic/CinematicPrototype.tsx` (mounted directly between `Act03TextileScene` and the Stage 05 narrative horizon).
- **Props Contract:**
  ```typescript
  interface Act04GarmentSceneProps {
    prefersReducedMotion: boolean;
    onPhaseChange?: (phaseIndex: number) => void;
  }
  ```

### 15.2 State & DOM Decoupling
- **Zero React Re-Renders on Scroll:** Scroll progress and telemetry numbers are written directly to DOM elements via ref callbacks (`progressRef.current.textContent = ...`).
- **Context Preservation:** Uses `gsap.context()` inside a `useLayoutEffect` / `useEffect` hook to guarantee atomic cleanup on unmount, hot reloading, or route changes.

---

## 16. Performance Considerations & Budget

| Metric | Target Budget | Strategy / Mitigation |
|---|---|---|
| **Max Cumulative Layout Shift (CLS)** | `< 0.05` | Pinned container with fixed height; absolute phase stacking in grid. |
| **Max Frame Drop Rate** | `< 2 frames / s` | Strict transform-only animation; avoid layout re-calculations on scroll. |
| **Mobile Image Payload** | `< 3.5 MB total` | Responsive `srcSet` or optimized WebP variants; lazy loading. |
| **Video Memory Footprint** | `< 25 MB GPU RAM` | Video paused and decoding suspended when off-screen via `IntersectionObserver`. |
| **DOM Nodes in Act 04** | `< 95 nodes` | Lean semantic markup; reuse container elements. |

---

## 17. Accessibility (A11y) & Inclusivity

- **WCAG 2.2 Level AA Compliance:**
  - Foreground text (`#F7F5F0`) on dark canvas (`#181716`): Contrast ratio **14.2:1** (exceeds 4.5:1 requirement).
  - Ochre accents (`#D4AF37`) on dark canvas: Contrast ratio **6.8:1**.
- **Semantic Structure:** Complete hierarchy using `<section>`, `<article>`, `<header>`, `<footer>`, `<h2>`, `<p>`, and screen-reader-only labels (`sr-only`) where visual abbreviations are present.
- **Alt Text Integrity:** Comprehensive descriptive alt text for all garment silhouettes and model portraits.
- **Keyboard Navigation:** All interactive elements support visible `:focus-visible` outline rings with `outline-offset-2`.

---

## 18. Risk Assessment & Mitigation Matrix

| Risk Factor | Impact | Likelihood | Mitigation Strategy |
|---|---|---|---|
| **Video Scrub Stutter on Low-Tier Devices** | HIGH | MEDIUM | Detect hardware concurrency / connection speed. On low-tier devices, substitute scroll-scrubbed video with CSS-faded high-resolution still image sequence. |
| **Mobile Aspect Ratio Cropping** | MEDIUM | HIGH | Tailored vertical framing (`aspect-[3/4]`) with centered background positioning (`object-center object-contain`). |
| **Simultaneous Video Decoding with Act 03** | HIGH | LOW | Enforce strict `IntersectionObserver` policy: pause Act 03 video immediately when Act 04 enters the viewport. |
| **Colonnade Motion Interpretation Mismatch** | LOW | LOW | Grounded description: the video pulls backward as a spatial reveal, avoiding false claims of walking into an unrepresented room. |
| **Typography Collisions on 320px Screens** | MEDIUM | MEDIUM | Stack all phase copy within a single CSS Grid cell (`col-start-1 row-start-1`) with staggered opacity tweens. |

---

## 19. Implementation Plan for Stage 4.1

When authorized to begin Stage 4.1, implementation will follow this structured, incremental sequence:

1. **Step 1: Component Scaffolding (`Act04GarmentScene.tsx`)**
   - Create skeleton component with TypeScript props, semantic tags, and Tailwind grid structure.
   - Wire reduced-motion fallback layout.
2. **Step 2: Media Asset Wiring & Error Fallbacks**
   - Wire `garment-approach-perspective.mp4`, `mandarin-collar-shirt.png`, `navy-suit-detail.png`, `earthy-editorial-portrait.png`, and `gallery-corridor-traversal.mp4`.
   - Implement `IntersectionObserver` video lifecycle management.
3. **Step 3: GSAP ScrollTrigger Choreography**
   - Build the 4-phase scrubbed timeline with calibrated scroll height.
   - Test forward scrub, reverse scrub, and pin stability.
4. **Step 4: Integration into CinematicPrototype**
   - Mount `Act04GarmentScene` directly into `CinematicPrototype.tsx`.
   - Update header telemetry and horizon markers.
5. **Step 5: Multi-Viewport Responsive & Motion QA**
   - Verify layout on 1280px (Desktop), 768px (Tablet), 390px (iPhone), and 320px (Compact Mobile).
   - Verify zero unmasked horizontal overflow (`scrollWidth === clientWidth`).
   - Verify `prefers-reduced-motion` toggle.
   - Run `npx tsc --noEmit` and `npm run build` verification.

---

## 20. Conclusion

Stage 4.0.1 finalizes the master experience plan for **Act 04: The Garment**. By eliminating unsupported manufacturing claims, grounding the choreography in empirical video audits, establishing a 5-step editorial progression for Phase 02, anchoring Phase 03 in the exact garment-to-model correspondence, and removing rigid scroll height assumptions, this blueprint provides an unambiguous, rock-solid foundation for Stage 4.1 implementation.

---

## 21. STAGE 4.1 — IMPLEMENTATION AUTHORIZATION SPECIFICATION

The following strict technical and creative constraints govern the Stage 4.1 implementation phase. Any implementation diverging from these specifications must be stopped:

### 21.1 Narrative Architecture & Phase Boundaries
1. **Phase 01 (`0.00 – 0.22`):** The Silhouette Emerges. Visual anchor: `garment-approach-perspective.mp4` (or static poster on mobile). Forward axial dolly push-in toward jacquard overcoat on rectangular stone plinth beside vertical light-slit window.
2. **Phase 02 (`0.22 – 0.52`):** Form Lives in the Details. Visual anchor: `mandarin-collar-shirt.png` undergoing a 5-step editorial progression: full silhouette reveal $\rightarrow$ optical tightening $\rightarrow$ `navy-suit-detail.png` macro inset reveal $\rightarrow$ structural relationship $\rightarrow$ clean return to silhouette.
3. **Phase 03 (`0.52 – 0.80`):** Cloth Meets the Human Form. Visual anchor: `earthy-editorial-portrait.png` directly replacing `mandarin-collar-shirt.png` (exact same shirt, collar trim, and lighting), followed by the complementary feminine volume of `indigo-woven-dress.png`.
4. **Phase 04 (`0.80 – 1.00`):** Beyond the Singular Form. Visual anchor: `gallery-corridor-traversal.mp4` pulling backward down the monumental colonnade, widening the architectural horizon toward Act 05.

### 21.2 Media Assets to Mount
- Video 1: `/assets/videos/garment-approach-perspective.mp4` (Phase 01)
- Video 2: `/assets/videos/gallery-corridor-traversal.mp4` (Phase 04)
- Garment Silhouette: `/assets/garments/mandarin-collar-shirt.png` (Phase 02)
- Macro Craft Inset: `/assets/garments/navy-suit-detail.png` (Phase 02)
- Male Model Portrait: `/assets/models/earthy-editorial-portrait.png` (Phase 03)
- Female Dress Plate: `/assets/models/indigo-woven-dress.png` (Phase 03)
- Fallback Backgrounds: `/assets/architecture/wide-gallery.png` and `/assets/architecture/colonnade-gallery.png`

### 21.3 Cross-Act Transitions
- **Act 03 $\rightarrow$ Act 04:** Natural flow from Act 03's unpinning into Act 04's chiaroscuro plinth. Zero blackout screens.
- **Act 04 $\rightarrow$ Act 05:** Phase 04 colonnade pull-back concludes with `APPROACHING ACT 05 · THE COLLECTION ↓`. Act 05 begins where the colonnade perspective establishes its context.

### 21.4 Responsive Constraints
- **Desktop (1024px+):** Pinned multi-phase choreography with video scrub or autonomous ambient play.
- **Mobile (320px – 428px):** Videos replaced with high-resolution static photography. Single-column stacked layout. Zero unmasked horizontal overflow (`scrollWidth === clientWidth`). Staggered text opacity inside shared grid cells to prevent height jumps.

### 21.5 Reduced-Motion Mode
- If `prefers-reduced-motion: reduce` is active: `pin: false`, container height `auto`, all scrubbed tweens disabled, opacity `1`, transforms `0`. Renders as an unpinned, museum-grade editorial broadsheet.

### 21.6 Technical & Code Discipline
- Component isolated in `src/views/cinematic/Act04GarmentScene.tsx`.
- Integrated solely into `src/views/cinematic/CinematicPrototype.tsx`.
- All scrubbed animations restricted to `transform` and `opacity`.
- Telemetry writes directly to DOM via ref callbacks, zero React state re-renders on scroll.
- Off-screen video paused via `IntersectionObserver`.
- Production routes (`src/App.tsx`, `ExperienceRouter.tsx`, etc.) must remain completely untouched.
- Clean TypeScript compilation (`npx tsc --noEmit` $\rightarrow$ 0 errors) and successful Vite build (`npm run build` $\rightarrow$ 0 errors).

*Stage 4.1 implementation may proceed strictly within the boundaries of this specification upon client instruction.*
