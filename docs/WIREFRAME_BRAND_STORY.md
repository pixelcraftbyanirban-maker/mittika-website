# MITTIKĀ — DETAILED WIREFRAME SPECIFICATION
## ENV-04 Brand Story: The Curatorial Manifesto & Spatial Editorial Sanctuary
**Document ID:** `/docs/WIREFRAME_BRAND_STORY.md`  
**Stage:** Stage 03 — UI/UX Design  
**Task:** Task 03 — Screen & Interaction Wireframes  
**Step:** Step 12B — Detailed Screen & Interaction Wireframe Specification  
**Status:** Implementation-Ready Detailed Wireframe & Interaction Specification  
**Authority Reference:** Approved Stage 12A Architecture (`docs/ENV04_BRAND_STORY_ARCHITECTURE.md`)  
**Last Updated:** 2026-11-22  

---

## 01 — DOCUMENT METADATA

| Metadata Field | Specification Value |
|---|---|
| **Project** | MITTIKĀ — Spatial Fashion Editorial & Curatorial Commerce |
| **Component Specified** | `ENV-04` (Brand Story Spatial Environment & Curatorial Broadsheet) |
| **Governing Direction** | Concept 2: The Spatial Editorial Sanctuary (The Curatorial Broadsheet) [Approved in Step 12A] |
| **Lead Roles** | Senior UI/UX Architect, Spatial Interface Designer, Editorial Interaction Designer, Accessibility Specialist |
| **Target Viewport Range** | Large Desktop (`≥ 1440px`), Standard Desktop (`1024px–1439px`), Tablet (`768px–1023px`), Mobile (`375px–767px`), Small Mobile (`320px–374px`) |
| **Execution Gating Rule** | Specification-only document. Zero production React, TypeScript, Three.js shaders, CSS, or binary asset generation. |

---

## 02 — STEP STATUS & UPSTREAM TRACEABILITY

```
PROJECT PIPELINE STATUS:
[Stage 01: Experience Blueprint]             ──► APPROVED & CLOSED
[Stage 02: Screen & Interaction Inventory]   ──► APPROVED & CLOSED
[Stage 03: Task 01 Design Foundation]        ──► APPROVED & CLOSED
[Stage 03: Task 02 Design System Specs]      ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 01–06 UI Wireframes] ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 07–10 Commerce Flow] ──► APPROVED & CLOSED WITH DEFERRED TESTING (DEC-022)
[Stage 03: Task 03 Step 11 Textile Pavilion] ──► APPROVED & CLOSED WITH DEFERRED TESTING (DEC-023)
[Stage 03: Task 03 Step 12A Story Arch]      ──► ARCHITECTURE DEFINED & REVIEWED (docs/ENV04_BRAND_STORY_ARCHITECTURE.md)
[Stage 03: Task 03 Step 12B Detailed Spec]   ──► AUTHORITATIVE WIREFRAME SPECIFICATION (This Document)
[Stage 03: Task 03 Step 12C Validation Audit]──► PENDING NEXT (Awaiting Step 12B Sign-Off)
```

---

## 03 — ARCHITECTURAL INVARIANTS & CORE DESIGN PRINCIPLES

### 3.1 Architectural Invariants (Inherited from Step 12A)
1. **The Spatial Editorial Sanctuary Model:** The 3D architectural courtyard functions as a quiet, atmospheric stage; the centered curatorial broadsheet folio (`#FAFAFA` Paper on `#E3DDD5` Linen) is the primary, uncompromising reading interface. Body copy is never mapped onto angled 3D geometry.
2. **The Five-Chapter Narrative Sequence:** The narrative structure is fixed, sequential, and cumulative:
   - *Chapter 01:* The Soil (*Mitti*)
   - *Chapter 02:* The Living Hand (*Karigar*)
   - *Chapter 03:* Architecture & Form (*Poshak*)
   - *Chapter 04:* The Curatorial Mind
   - *Chapter 05:* An Unhurried Wardrobe (*The Invitation*)
3. **Pure Native Scroll (Zero Scroll Hijacking):** The document scrolls using standard browser physics. No custom momentum overrides, stepped scroll traps, or scroll locking are permitted.
4. **Passive Camera Synchronization (Desktop Only):** Background camera translation along its fixed rail ($z = 8.0\text{m} \rightarrow 2.0\text{m}$) is driven strictly by passive `ScrollTrigger` listeners with dampening ($0.8\text{s}$ scrub). If the user halts scrolling, the camera immediately settles.
5. **Mobile Decoupling:** On viewports $< 768\text{px}$, scroll-driven 3D camera tracking is completely disabled. The 3D canvas renders a stationary, low-overhead ambient vista to preserve battery life and eliminate frame drops.
6. **Equal-Citizen Editorial Folio Fallback:** If WebGL is absent, context is lost, or low-motion settings are active, the broadsheet rests on a solid `#E3DDD5` Linen ground with zero narrative loss, functioning as a complete printed art book.
7. **Commerce Invariance:** The universal cart store (`OVL-04` through `OVL-07`) remains 100% immutable. Navigating into or out of `ENV-04` never discards bag items or active customer inquiries.

---

## 04 — WIREFRAME STATE DEFINITIONS (WFS-01 THROUGH WFS-12)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                     ENV-04 WIREFRAME STATE MAP                                         │
├────────┬──────────────────────────────────────────┬────────────────────────────────────────────────────┤
│ WFS-01 │ Arrival Vista (Zone 0)                   │ Initial viewport, Display Hero, courtyard entry.   │
│ WFS-02 │ Chapter 01: The Soil (Mitti)             │ Biological truth, rain-fed fibers, earth origin.   │
│ WFS-03 │ Chapter 02: The Living Hand (Karigar)    │ Human rhythm, handloom craft, inline footnotes.    │
│ WFS-04 │ Chapter 03: Architecture & Form (Poshak) │ Deconstructed silhouette, contemporary tailoring.  │
│ WFS-05 │ Chapter 04: The Curatorial Mind          │ Rejection of seasonal retail, slow permanence.     │
│ WFS-06 │ Chapter 05: An Unhurried Wardrobe        │ The departure, terminal navigation gateways.       │
│ WFS-07 │ Chapter Navigation (Left Rail / Dock)    │ Fixed jump indicators, progress tracking.          │
│ WFS-08 │ Inline Editorial Reference / Footnote    │ Non-modal inline card for craft lineage context.   │
│ WFS-09 │ Exit Transitions                         │ Return to Gallery (ENV-02) or Textiles (ENV-03).   │
│ WFS-10 │ Editorial Folio Fallback (Non-WebGL)     │ Complete 2D Swiss-grid art book publication.       │
│ WFS-11 │ Loading & Progressive Enhancement        │ Narrative-first DOM delivery -> 3D mounting.       │
│ WFS-12 │ Error, Interruption & Recovery States    │ Context loss, network drop, resize & orientation.  │
└────────┴──────────────────────────────────────────┴────────────────────────────────────────────────────┘
```

---

## 05 — DETAILED ASCII WIREFRAMES

### WFS-01: ENV-04 Arrival View (Desktop 1440px+ Benchmark)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [PERSISTENT HUD: FIXED TOP (72px) — Z-INDEX: 50 — TRANSPARENT OVER 3D WITH TOP SCRIM (rgba(28,42,57,0.15))]            │
│  ❖ BRAND STORY ▾                                     M I T T I K Ā                                 [INDEX]  🔇  BAG(0) │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ LAYER C: SPATIAL BACKGROUND (3D WEBGL COURTYARD SANCTUARY — CAMERA: 0, 1.6, 8.0)                                       │
│ (Monolithic warm lime-plaster colonnade, soft raking sunlight pouring at 40° azimuth, still water basin reflection)     │
│                                                                                                                        │
│  ┌────────────────────────┐         ┌────────────────────────────────────────────────────────┐                         │
│  │ [CHAPTER RAIL: LEFT]   │         │ LAYER A: THE CURATORIAL BROADSHEET FOLIO               │                         │
│  │ (Fixed, z:45, 120px W) │         │ (SURFACE: #FAFAFA PAPER — 760px W — Z-INDEX: 40)       │                         │
│  │                        │         │ [TOP PADDING: 96px — BORDER-L/R: 1px rgba(44,36,30,.06)│                         │
│  │  01 THE SOIL   ◄[ACTV] │         │                                                        │                         │
│  │  02 THE HAND           │         │  THE CURATORIAL MANIFESTO                              │                         │
│  │  03 ARCHITECTURE       │         │  (Akzidenz-Grotesk Medium 11px / Uppercase / +0.15em)  │                         │
│  │  04 CURATION           │         │                                                        │                         │
│  │  05 INVITATION         │         │  "Traditional threads of India into a                  │                         │
│  │                        │         │   modern world of fashion."                            │                         │
│  │  ────────────────────  │         │  (Recoleta Medium 56px / Line Height: 1.1 / #2C241E)   │                         │
│  │  Progress: [ 0% ]      │         │                                                        │                         │
│  └────────────────────────┘         │  ────────────────────────────────────────────────────  │                         │
│                                     │  CHAPTER 01                                            │                         │
│                                     │  THE SOIL (MITTI)                                      │                         │
│                                     │  (Recoleta Regular 36px / Line Height: 1.2 / #2C241E)  │                         │
│                                     │                                                        │                         │
│                                     │  "Everything we construct begins in the earth. Before  │                         │
│                                     │   the garment there is the cloth; before the cloth,    │                         │
│                                     │   the yarn; before the yarn, the seed and the soil."   │                         │
│                                     │  (Akzidenz-Grotesk Regular 16px / Leading: 1.6)        │                         │
│                                     │                                                        │                         │
│                                     │  [ SCROLL TO CONTEMPLATE THE MANIFESTO ▾ ]             │                         │
│                                     └────────────────────────────────────────────────────────┘                         │
│                                                                                                                        │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│ [SPATIAL STATUS DOCK: FIXED BOTTOM (48px) — Z-INDEX: 30]                                                               │
│  [ ← RETURN TO CENTRAL GALLERY ]                     ATMOSPHERE: COURTYARD TRANQUILITY        [ ↕ NATURAL SCROLL ]     │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### WFS-02 THROUGH WFS-06: CHAPTER-BY-CHAPTER SPECIFICATIONS

#### WFS-02: Chapter 01 — The Soil (*Mitti*)
- **Narrative Purpose:** Establish the biological, terrestrial foundation of MITTIKĀ. Ground fashion in rain-fed organic fibers, indigenous cotton species, and earthen authenticity.
- **Folio Layout:** 
  - Centered reading column ($760\text{px}$ width).
  - Editorial Eyebrow: `CHAPTER 01 · ORIGIN`.
  - Chapter Headline: `THE SOIL (MITTI)` (`Recoleta 36px`).
  - Narrative Prose: Two measured paragraphs in `Akzidenz-Grotesk 16px` on line-height 1.6.
  - Still-Life Photographic Plate: Full-width inline plate ($760\times 380\text{px}$, 2:1 ratio) showing unbleached hand-spun cotton bolls and raw earthen clay pigments.
  - Caption: `Plate 01: Raw indigenous desi cotton harvested from rain-fed black cotton soils.` (`Akzidenz 12px`, muted).
- **Background Camera State:** Camera rests at Zone 0 Vista ($0, 1.6, 8.0$), daylight grazing across the dry textured lime-plaster wall.

#### WFS-03: Chapter 02 — The Living Hand (*Karigar*)
- **Narrative Purpose:** Celebrate the human rhythm of slow artisanal production. Frame hand-spinning and wooden pit-looms not as historical museum oddities, but as active living technologies of human patience.
- **Folio Layout:**
  - Editorial Eyebrow: `CHAPTER 02 · CRAFT ETHOS`.
  - Chapter Headline: `THE LIVING HAND (KARIGAR)` (`Recoleta 36px`).
  - Narrative Prose: Explores the non-linear rhythm of master weavers. Features two interactive craft reference markers: `[† Jamdani]` and `[‡ Natural Indigo]`.
  - Inline Editorial Reference Card (WFS-08): Activating either marker expands a subtle $1\text{px}$ bordered card explaining the technique with a direct route to `ENV-03`.
  - Photographic Diptych: Side-by-side $360\times 270\text{px}$ dual plates: Left: Weaver's hands guiding bamboo extra-weft needle; Right: Sunken terracotta indigo vat.
- **Background Camera State:** Camera glides slowly forward along the pool margin ($0, 1.4, 5.2$), with warm ambient amber reflections emerging on the water surface.

#### WFS-04: Chapter 03 — Architecture & Form (*Poshak*)
- **Narrative Purpose:** Articulate the tailoring philosophy. Deconstruct traditional Indian drapes into clean, modern, architectural garments (Mandarin-collar relaxed shirts, slub tailored suits, structured kurtas).
- **Folio Layout:**
  - Editorial Eyebrow: `CHAPTER 03 · THE SILHOUETTE`.
  - Chapter Headline: `ARCHITECTURE & FORM (POSHAK)` (`Recoleta 36px`).
  - Pull Quote: *"We do not apply decoration to cloth; the structure of the weave dictates the drape of the garment."* (`Recoleta Italic 24px`, centered with $32\text{px}$ top/bottom margin).
  - Narrative Prose: Explains the dialogue between drape, negative space, and tailored structure.
  - Architectural Silhouette Plate: Full-width plate showing the tailored Navy Slub Suit framed against minimalist concrete.
- **Background Camera State:** Camera elevates slightly to frame the stone portal ($1.2, 1.8, 3.5$), shadows lengthening across the colonnade.

#### WFS-05: Chapter 04 — The Curatorial Mind
- **Narrative Purpose:** Present the curatorial alternative to mass-market fashion. Reject seasonal sales, deadstock liquidation, and forced consumption in favor of perpetual, slow-released capsule collections.
- **Folio Layout:**
  - Editorial Eyebrow: `CHAPTER 04 · PHILOSOPHY`.
  - Chapter Headline: `THE CURATORIAL MIND` (`Recoleta 36px`).
  - Curatorial Manifesto Pillars (3-Column Text Grid, $220\text{px}$ columns with $24\text{px}$ gutters):
    1. *Pillar 1: Conscious Scarcity* — Limited handloom meters dictate edition size.
    2. *Pillar 2: Material Ageing* — Fabrics engineered to soften and patina over decades.
    3. *Pillar 3: Bespoke Inquiry* — Direct dialogue between atelier and patron.
- **Background Camera State:** Camera settles into an intimate courtyard alcove ($0, 1.5, 2.0$), deep twilight indigo tones settling over the courtyard peristyle.

#### WFS-06: Chapter 05 — An Unhurried Wardrobe (*The Invitation*)
- **Narrative Purpose:** Synthesize the manifesto into a welcoming departure; provide clear, non-disruptive gateways back into the fashion collection (`ENV-02`) or the textile archive (`ENV-03`).
- **Folio Layout:**
  - Editorial Eyebrow: `CHAPTER 05 · THE INVITATION`.
  - Chapter Headline: `AN UNHURRIED WARDROBE` (`Recoleta 36px`).
  - Narrative Conclusion: *"Step into the collection. Touch the slub, inspect the weave, and commission pieces cut for a lifetime."*
  - Terminal Action Gateway (Dual Card Block, $360\text{px}$ each):
    - *Gateway Card A:* `[ EXPLORE THE FASHION GALLERY → ]` (Routes smoothly to `ENV-02` Central Gallery).
    - *Gateway Card B:* `[ DISCOVER THE TEXTILE ARCHIVE → ]` (Routes smoothly to `ENV-03` Textile Pavilion).
- **Background Camera State:** Camera glides back to a grand contemplative vista ($0, 1.6, 6.0$), framing the illuminated exit portals.

---

### WFS-07: Chapter Navigation System (Desktop & Tablet Specification)

To resolve the open decision from Step 12A regarding chapter jump indicator placement:
- **Selected Placement:** **Anchored Left Rail (Desktop)** transitioning to **Sticky Horizontal Sub-Bar (Tablet)**.
- **Desktop Architecture:** The chapter indicator is pinned to the left of the broadsheet folio at $x = \text{calc}(50\% - 380\text{px} - 160\text{px})$. It sits outside the reading column, completely preventing text obstruction while remaining within natural peripheral glance.

```
┌────────────────────────────────────────────────────────┐
│ CHAPTER NAVIGATION RAIL (DESKTOP DETAIL — 140px WIDTH) │
├────────────────────────────────────────────────────────┤
│  01  THE SOIL                  ◄ [ACTIVE: 2px CLAY RED]│
│  02  THE LIVING HAND           (Warm Black, 12px)      │
│  03  ARCHITECTURE & FORM       (Muted 55%, 12px)       │
│  04  THE CURATORIAL MIND       (Muted 55%, 12px)       │
│  05  THE INVITATION            (Muted 55%, 12px)       │
│  ────────────────────────────                          │
│  READING PROGRESS: [ 32% ]                             │
└────────────────────────────────────────────────────────┘
```

#### Behavior & Interaction Rules:
- **Scroll Sync:** As the reader scrolls, passive IntersectionObserver triggers update the active chapter indicator with an understated $2\text{px}$ Clay Red (`#993333`) left border.
- **Click / Key Jump:** Clicking any chapter label initiates a smooth, dampened scroll jump to that chapter's `<section>` anchor. Programmatic focus shifts to the target heading (`tabindex="-1"`).
- **Hover / Focus:** Hovering or focusing an inactive item transitions opacity from $55\%$ to $100\%$ with a `2px solid #1C2A39` focus ring.

---

### WFS-08: Inline Editorial Reference (Footnote Card)

When craft traditions or historical techniques are referenced in prose, visitors can inspect context without leaving the reading flow:

```
┌─────────────────────────────────────────────────────────────────────────┐
│ INLINE REFERENCE CARD (EXPANDED BELOW PROSE LINE — 100% FOLIO WIDTH)    │
├─────────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────────────┐ │
│ │ CRAFT REFERENCE: JAMDANI EXTRA-WEFT WEAVING                         │ │
│ │ Bengal Delta Heritage · Verified Handloom Tradition                  │ │
│ │ ─────────────────────────────────────────────────────────────────── │ │
│ │ Jamdani is an unbroken technique where geometric floral motifs are   │ │
│ │ inlaid by hand using fine bamboo needles during pit-loom weaving.    │ │
│ │ Each motif floats weightlessly within a translucent cotton gauze.   │ │
│ │                                                                     │ │
│ │ [ → Explore Jamdani Specimen in Textile Pavilion (ENV-03) ]         │ │
│ │ [ × Close Reference Note ]                                          │ │
│ └─────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

- **Activation:** Clicking the inline reference trigger (`[† Jamdani]`) expands the card directly below the line of text using an accordion slide ($240\text{ms}$ ease).
- **Dismissal:** Clicking `[ × Close Reference Note ]`, clicking the trigger again, or pressing `Escape` collapses the card and returns focus to the trigger.
- **Screen Reader Model:** Wrapped in an `<aside aria-label="Craft Reference: Jamdani">`.

---

### WFS-09: ENV-04 Exit & Cross-Section Transitions

```
┌─────────────────────────────────────────────────────────────────────────┐
│ TERMINAL NAVIGATION DOCK (BASE OF CHAPTER 05 — 760px WIDTH)             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────┐   ┌─────────────────────────────┐  │
│  │ GATEWAY 01: FASHION GALLERY     │   │ GATEWAY 02: TEXTILE ARCHIVE │  │
│  │ [Image: Navy Slub Suit Plinth]  │   │ [Image: Jamdani Weave Float]│  │
│  │                                 │   │                             │  │
│  │ Step into the Central Colonnade │   │ Inspect the living archive  │  │
│  │ and inspect tailored garments.  │   │ of looms, fibers, and dyes. │  │
│  │ ─────────────────────────────── │   │ ─────────────────────────── │  │
│  │ [ EXPLORE GALLERY (ENV-02) → ]  │   │ [ VIEW TEXTILES (ENV-03) → ]│  │
│  │ (Min 44×44px Touch Target)      │   │ (Min 44×44px Touch Target)  │  │
│  └─────────────────────────────────┘   └─────────────────────────────┘  │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Exit Behavior Rules:
- **Destination Routing:** Clicking Gateway 01 smoothly routes to `ENV-02` (Central Fashion Gallery). Clicking Gateway 02 routes to `ENV-03` (Textile Pavilion).
- **State Continuity:** Shopping bag items, selected variants, and active inquiry drafts are completely preserved.
- **Scroll Memory:** If the patron subsequently returns to `ENV-04` during the same session, they are returned to Chapter 01 Arrival Vista unless a specific deep link hash (`#story-chapter-03`) is invoked.

---

### WFS-10: Editorial Folio Fallback (Non-WebGL Specification)

When WebGL2 context creation fails, the browser blocks hardware acceleration, or the patron enables low-motion/high-contrast settings, `ENV-04` renders the **Editorial Folio Fallback**:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [PERSISTENT HUD: FIXED TOP (72px) — SOLID PAPER (#FAFAFA) — BORDER-B: 1px HAIRLINE]                                    │
│  ❖ BRAND STORY ▾                                     M I T T I K Ā                                 [INDEX]  🔇  BAG(0) │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ BACKGROUND: SOLID LINEN SURFACE (#E3DDD5) WITH SUBTLE TACTILE PAPER GRAIN                                              │
│                                                                                                                        │
│                 ┌────────────────────────────────────────────────────────────────────────┐                             │
│                 │ THE CURATORIAL BROADSHEET FOLIO (760px W — #FAFAFA PAPER SURFACE)      │                             │
│                 │ Notice: [ High-Fidelity Editorial Mode Active · WebGL Bypassed ]       │                             │
│                 │                                                                        │                             │
│                 │ THE MITTIKĀ MANIFESTO                                                  │                             │
│                 │ (Recoleta Medium 56px / Warm Black #2C241E)                            │                             │
│                 │                                                                        │                             │
│                 │ CHAPTER 01: THE SOIL (MITTI)                                           │                             │
│                 │ Full narrative copy with inline high-resolution photography plates     │                             │
│                 │                                                                        │                             │
│                 │ CHAPTER 02: THE LIVING HAND (KARIGAR)                                  │                             │
│                 │ Full craft narrative with verified Jamdani & Indigo documentation       │                             │
│                 │                                                                        │                             │
│                 │ CHAPTER 03: ARCHITECTURE & FORM (POSHAK)                               │                             │
│                 │ Full tailoring manifesto with architectural silhouette plates          │                             │
│                 │                                                                        │                             │
│                 │ CHAPTER 04: THE CURATORIAL MIND                                        │                             │
│                 │ 3-pillar curatorial manifesto on slow fashion and permanence           │                             │
│                 │                                                                        │                             │
│                 │ CHAPTER 05: AN UNHURRIED WARDROBE                                      │                             │
│                 │ Direct navigation gateways to Gallery (ENV-02) and Textiles (ENV-03)   │                             │
│                 └────────────────────────────────────────────────────────────────────────┘                             │
│                                                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

#### Fallback Parity Checklist:
- 100% of the five manifesto chapters are rendered in native semantic HTML.
- All photographic plates are delivered in high-resolution WebP.
- Both exit gateways to `ENV-02` and `ENV-03` function identically.
- Zero visual degradation: the experience reads as an intentional, museum-grade publication.

---

### WFS-11: Loading & Progressive Enhancement Specification

```
TIMELINE: PROGRESSIVE NARRATIVE DELIVERY
0ms        150ms                     400ms                      800ms
├──────────┼─────────────────────────┼──────────────────────────┼──────────────────────►
HTML & CSS  WebFonts (Recoleta)       Three.js Scene Mount       Ambient Water Shader
Delivered  Active Broadsheet Render  Geometry & Lightmaps Ready Reflections & Damped Camera
(Readable) (100% Readable Content)   (Spatial Background On)    (Complete Immersion)
```

1. **Phase 1 (0–150ms):** Semantic HTML and critical typography deliver immediate, unhindered reading capability.
2. **Phase 2 (150–400ms):** `Recoleta` and `Akzidenz-Grotesk` render; the broadsheet is fully legible.
3. **Phase 3 (400–800ms):** Asynchronous WebGL initialization mounts the low-poly courtyard behind the broadsheet.
4. **Phase 4 (800ms+):** Raking light, ambient water surface shaders, and dampened camera tracking engage smoothly without jolting the reader.

---

### WFS-12: Error, Interruption & Recovery States

- **`ERR-STORY-01` (WebGL Context Crash):** If `webglcontextlost` fires, the 3D canvas is instantly unmounted, the background switches to solid `#E3DDD5` Linen, and a subtle toast notification confirms: *"Viewing in High-Fidelity Editorial Mode"*. The broadsheet scroll position is 100% preserved.
- **`ERR-STORY-02` (Rapid Scroll Interruption):** If the reader flings the scroll wheel rapidly through all five chapters, passive `requestAnimationFrame` dampening clamps camera translation velocity to safe limits, completely preventing visual jitter or camera clipping through 3D walls.
- **`ERR-STORY-03` (Network Loss on Asset Plates):** If inline photographic plates fail to load (404), a `#E3DDD5` Linen placeholder card is rendered with the plate caption and craft icon, preventing text reflow.

---

## 06 — CHAPTER-LEVEL WIREFRAME SPECIFICATION MATRIX

| Field | Chapter 01: The Soil | Chapter 02: The Hand | Chapter 03: The Form | Chapter 04: The Curation | Chapter 05: The Invitation |
|---|---|---|---|---|---|
| **Wireframe ID** | `WFS-CH-01` | `WFS-CH-02` | `WFS-CH-03` | `WFS-CH-04` | `WFS-CH-05` |
| **Chapter Name** | The Soil (*Mitti*) | The Living Hand (*Karigar*) | Architecture & Form (*Poshak*) | The Curatorial Mind | An Unhurried Wardrobe |
| **Narrative Purpose** | Earthen origin & raw fibers | Artisanal human rhythm | Contemporary tailoring stance | Rejection of seasonal retail | Terminal commerce invitation |
| **Chapter Entry** | Scroll $0\%–20\%$ | Scroll $20\%–40\%$ | Scroll $40\%–60\%$ | Scroll $60\%–80\%$ | Scroll $80\%–100\%$ |
| **Section Title** | `THE SOIL (MITTI)` | `THE LIVING HAND (KARIGAR)`| `ARCHITECTURE & FORM` | `THE CURATORIAL MIND` | `AN UNHURRIED WARDROBE` |
| **Eyebrow Tag** | `CHAPTER 01 · ORIGIN` | `CHAPTER 02 · CRAFT ETHOS` | `CHAPTER 03 · SILHOUETTE` | `CHAPTER 04 · PHILOSOPHY` | `CHAPTER 05 · INVITATION` |
| **Body Content** | 2 paragraphs (biological truth) | 2 paragraphs (weaver patience)| 2 paragraphs (drape & cut) | 3-column pillar manifesto | 1 summary paragraph |
| **Supporting Content** | Single raw cotton plate | Diptych: loom & indigo vat | Full-width suit plate | 3 curatorial pillar cards | 2 gateway navigation cards |
| **Visual Composition** | Symmetrical centered text | Asymmetric text + diptych | Centered text + pull quote | 3-column modular grid | Dual card departure dock |
| **Editorial Hierarchy**| Recoleta 36px / Akzidenz 16px | Recoleta 36px / Akzidenz 16px | Recoleta 36px / 24px Quote | Recoleta 36px / Akzidenz 15px | Recoleta 36px / CTA pills |
| **Folio Geometry** | $760\text{px}$ W $\times$ auto H | $760\text{px}$ W $\times$ auto H | $760\text{px}$ W $\times$ auto H | $760\text{px}$ W $\times$ auto H | $760\text{px}$ W $\times$ auto H |
| **Chapter Marker** | Rail index `01` active | Rail index `02` active | Rail index `03` active | Rail index `04` active | Rail index `05` active |
| **Interaction** | Natural scroll | Click inline craft reference | Natural scroll | Natural scroll | Click gateway card pills |
| **Navigation** | Scroll to Ch 02 or HUD | Scroll or jump via rail | Scroll or jump via rail | Scroll or jump via rail | Route to `ENV-02` or `ENV-03` |
| **State Transition** | Vista $\rightarrow$ Ch 01 active | Ch 01 $\rightarrow$ Ch 02 active | Ch 02 $\rightarrow$ Ch 03 active | Ch 03 $\rightarrow$ Ch 04 active | Ch 04 $\rightarrow$ Ch 05 (Terminal) |
| **Scroll Behavior** | Native browser scroll | Native browser scroll | Native browser scroll | Native browser scroll | Native browser scroll |
| **Background Cam** | Atrium Vista ($0, 1.6, 8.0$) | Pool Margin ($0, 1.4, 5.2$) | Stone Portal ($1.2, 1.8, 3.5$) | Twilight Alcove ($0, 1.5, 2.0$)| Exit Portals ($0, 1.6, 6.0$) |
| **Accessibility** | Semantic `<section>` | `<section>` + `<aside>` note | `<section>` + `<blockquote>` | `<section>` + list semantics | `<section>` + native `<button>`|
| **Responsive Diff** | Left rail $\rightarrow$ mobile dock | Left rail $\rightarrow$ mobile dock | Pull quote scales to 20px | 3 columns $\rightarrow$ vertical stack| Dual cards $\rightarrow$ vertical stack |
| **Content Dependency**| Verified raw cotton photo | Verified Jamdani/Dye photos | Verified Navy Suit photo | Approved manifesto pillars | Verified environment links |
| **Fallback Behavior** | Identical 2D layout | Identical 2D layout | Identical 2D layout | Identical 2D layout | Identical 2D layout |

---

## 07 — DETAILED LAYOUT & GEOMETRY SPECIFICATION

### 7.1 Editorial Folio Dimensions
- **Large Desktop (`≥ 1440px`):** Max-width **$760\text{px}$** centered horizontally. Margins: $\text{calc}((100\text{vw} - 760\text{px})/2)$. Internal padding: $64\text{px}$ left/right, $96\text{px}$ top/bottom.
- **Standard Desktop (`1024px–1439px`):** Max-width **$680\text{px}$** centered. Internal padding: $48\text{px}$ left/right, $80\text{px}$ top/bottom.
- **Tablet (`768px–1023px`):** Width **$90\%$** of viewport (capped at $600\text{px}$). Internal padding: $40\text{px}$ left/right, $64\text{px}$ top/bottom.
- **Mobile (`375px–767px`):** Width **$100\%$** of viewport. Internal padding: $24\text{px}$ left/right, $48\text{px}$ top/bottom.
- **Small Mobile (`320px–374px`):** Width **$100\%$** of viewport. Internal padding: $16\text{px}$ left/right, $36\text{px}$ top/bottom.
- **Surface Styling:** `#FAFAFA` Paper fill with a subtle vertical side border: `1px solid rgba(44, 36, 30, 0.08)`.

### 7.2 Typographic Roles & Metrics (Strict Design Foundation Alignment)

| Text Role | Typeface | Weight | Size (Desktop / Mobile) | Line Height | Tracking | Color Token |
|---|---|---|---|---|---|---|
| **Display Hero** | Recoleta | Regular / Medium | `56px` / `32px` | `1.1` | `-0.02em` | `#2C241E` (Warm Black) |
| **Chapter Title (H1)** | Recoleta | Regular | `36px` / `24px` | `1.15` | `-0.015em` | `#2C241E` (Warm Black) |
| **Pull Quote** | Recoleta | Regular Italic | `24px` / `18px` | `1.3` | `-0.01em` | `#2C241E` (Warm Black) |
| **Eyebrow Meta** | Akzidenz-Grotesk | Medium | `11px` / `11px` | `1.3` | `+0.15em` (Caps)| `rgba(44, 36, 30, 0.60)` |
| **Body Primary** | Akzidenz-Grotesk | Regular | `16px` / `14px` | `1.6` | `0` | `#2C241E` (Warm Black) |
| **Body Secondary** | Akzidenz-Grotesk | Regular | `13px` / `12px` | `1.5` | `+0.01em` | `rgba(44, 36, 30, 0.70)` |
| **Navigation Labels** | Akzidenz-Grotesk | Medium | `12px` / `11px` | `1.3` | `+0.08em` (Caps)| `#2C241E` / `#993333` |
| **Footnote Copy** | Akzidenz-Grotesk | Regular | `13px` / `12px` | `1.5` | `0` | `#2C241E` |

---

## 08 — CHAPTER NAVIGATION SPECIFICATION

### 8.1 Desktop Left-Rail Geometry & States
- **Breakpoint Rule:** Active on viewports `≥ 1200px` (Wide Desktop). For viewports `768px–1199px` (Tablet and Compact Desktop), navigation smoothly transitions to the Sticky Horizontal Sub-Bar (Section 8.2) to prevent screen edge collision or text overlap.
- **Placement:** Fixed at `left: max(24px, calc(50% - (var(--folio-width) / 2) - 160px))`, `top: 180px`. Width: $140\text{px}$ (Large Desktop $\ge 1440\text{px}$) / $120\text{px}$ (Standard Desktop $1200\text{px}–1439\text{px}$). Minimum clearance from broadsheet: $20\text{px}$.
- **Item States:**
  - *Inactive State:* `rgba(44, 36, 30, 0.45)`, 12px Akzidenz-Grotesk, zero border.
  - *Hover State:* `rgba(44, 36, 30, 0.85)`, subtle underline. Cursor: `pointer`.
  - *Active State:* Solid `#2C241E`, font weight Medium, left accent line: `2px solid #993333` (Clay Red).
  - *Focus-Visible State:* `2px solid #1C2A39` focus ring with `2px` offset.
- **Scroll Sync:** Updates active index when the corresponding `<section>` reaches $30\%$ viewport height from top.

### 8.2 Tablet Horizontal Sub-Bar
- **Placement:** Sticky horizontal bar docked immediately below HUD at `top: 64px`, `height: 48px`.
- **Item Layout:** Horizontal flex row with 5 text pills; scrollable horizontally if viewport $< 800\text{px}$.
- **Touch Target:** $44\times 44\text{px}$ minimum bounding box for each chapter pill.

### 8.3 Mobile Floating Chapter Pill
- **Placement:** Floating bottom pill centered at `bottom: 24px`, $h = 40\text{px}$.
- **Display:** `[ Ch. 02/05: The Living Hand ▾ ]` (`#1C2A39` fill, `#FAFAFA` text).
- **Interaction:** Tapping expands an understated 5-row bottom sheet allowing direct chapter jumping.

---

## 09 — INTERACTION MATRIX (ENV-04)

| ID | Interaction Element | Trigger | System Response | State Transition | Failure Behavior | Keyboard Access | Screen Reader | Mobile Touch |
|---|---|---|---|---|---|---|---|---|
| **INT-ST-01** | Arrival View | Route `/story` or HUD Wayfinder | Camera glides to Zone 0 ($0, 1.6, 8.0$); folio renders Chapter 01 | Idle $\rightarrow$ Reading Active | WebGL fail $\rightarrow$ mounts 2D Folio Fallback | Tab to first heading | Announces: *"MITTIKĀ Brand Story: The Soil"* | Instant render, no 3D glide |
| **INT-ST-02** | Natural Scroll | Mouse wheel / trackpad / touch swipe | Broadsheet moves via browser physics; camera glides along rail | Ch $N$ $\rightarrow$ Ch $N+1$ | Fling $\rightarrow$ camera tween clamped to max speed | `ArrowDown`, `PageDown`, `Space` | Reads text in natural DOM order | Touch drag with inertia |
| **INT-ST-03** | Chapter Jump (Rail) | Click rail chapter item | Smooth scroll animated to target section heading | Section jump | Target missing $\rightarrow$ scroll stays at current pos | `Enter`/`Space` jumps to section | Programmatic focus to `h2` heading | Tap chapter in bottom sheet |
| **INT-ST-04** | Craft Footnote Open | Click `[† Jamdani]` trigger | Footnote card expands inline directly below sentence line | Inline open | Card fail $\rightarrow$ text fallback link | `Enter` toggles open | Announces: *"Craft Reference Expanded"* | Tap reference marker |
| **INT-ST-05** | Craft Footnote Close| Click `[ × Close ]` or Escape | Footnote card collapses smoothly ($240\text{ms}$) | Inline closed | Stuck $\rightarrow$ collapse on next scroll | `Escape` closes footnote | Focus restores to trigger link | Tap `[ × ]` or tap outside |
| **INT-ST-06** | Gateway to Gallery | Click `[ EXPLORE GALLERY → ]` | Crossfades 3D courtyard and glides into `ENV-02` Primary Vista | `ENV-04` $\rightarrow$ `ENV-02` | Route error $\rightarrow$ safe reset to Gallery | `Enter` activates route | Announces: *"Navigating to Central Fashion Gallery"* | Tap gateway card |
| **INT-ST-07** | Gateway to Textiles | Click `[ VIEW TEXTILES → ]` | Crossfades 3D courtyard and glides into `ENV-03` Arrival Vista | `ENV-04` $\rightarrow$ `ENV-03` | Route error $\rightarrow$ safe reset to Textiles | `Enter` activates route | Announces: *"Navigating to Textile Pavilion"* | Tap gateway card |
| **INT-ST-08** | Persistent HUD Wayfinder | Click `❖ BRAND STORY ▾` | Expands global environment dropdown drawer | Menu Open | Click outside $\rightarrow$ collapses menu | `ArrowDown`/`Escape` navigation | Announces environment options | Tap Wayfinder menu |
| **INT-ST-09** | Persistent Bag Trigger | Click `[ Bag (n) ]` | Slides over `OVL-04` Shopping Bag at `z:70` | Bag Overlay Open | Network drop $\rightarrow$ offline cart displayed | `Enter` opens drawer | Announces: *"Shopping Bag Drawer Open"* | Tap bag icon in HUD |
| **INT-ST-10** | Reduced Motion Mode | System setting enabled | Disconnects camera rail; 3D canvas locks to stationary vista | Motion Disabled | CSS media query fallback | Standard keyboard traversal | Standard screen reader reading | Static background view |

---

## 10 — STATE TRANSITION MODEL

```mermaid
stateDiagram-v2
    [*] --> ST_Arrival: Route /story or HUD Select
    
    ST_Arrival --> ST_Reading_Ch1: Natural Scroll Active (Top 0-20%)
    ST_Reading_Ch1 --> ST_Reading_Ch2: Scroll reaches 20-40%
    ST_Reading_Ch2 --> ST_Footnote_Open: Click [† Jamdani] Reference
    ST_Footnote_Open --> ST_Reading_Ch2: Click [x Close] or Escape
    
    ST_Reading_Ch2 --> ST_Reading_Ch3: Scroll reaches 40-60%
    ST_Reading_Ch3 --> ST_Reading_Ch4: Scroll reaches 60-80%
    ST_Reading_Ch4 --> ST_Reading_Ch5: Scroll reaches 80-100%
    
    ST_Reading_Ch1 --> ST_Jump_ChN: Click Rail Chapter Jump
    ST_Reading_Ch2 --> ST_Jump_ChN: Click Rail Chapter Jump
    ST_Reading_Ch3 --> ST_Jump_ChN: Click Rail Chapter Jump
    ST_Reading_Ch4 --> ST_Jump_ChN: Click Rail Chapter Jump
    ST_Jump_ChN --> ST_Reading_Ch5: Target Anchor Reached
    
    ST_Reading_Ch5 --> ST_Route_Gallery: Click [ Explore Gallery (ENV-02) ]
    ST_Reading_Ch5 --> ST_Route_Textiles: Click [ View Textiles (ENV-03) ]
    
    ST_Arrival --> ST_Fallback_Folio: WebGL Unavailable / Context Lost
    ST_Reading_Ch2 --> ST_Fallback_Folio: Context Lost during read
    
    ST_Route_Gallery --> [*]
    ST_Route_Textiles --> [*]
```

### State-Transition Event Table:

| Current State | Trigger | Next State | System Action | Scroll Action | Focus Target | Recovery Mechanism |
|---|---|---|---|---|---|---|
| `ST_Arrival` | Scroll Down | `ST_Reading_Ch1` | Camera begins rail tween | Natural scroll | Retains DOM position | Instant scroll clamp |
| `ST_Reading_Ch1` | Reach Section 2 | `ST_Reading_Ch2` | Camera advances to Pool ($0, 1.4, 5.2$) | Natural scroll | Passive reading | Re-sync on pause |
| `ST_Reading_Ch2` | Click Reference | `ST_Footnote_Open` | Footnote expands inline ($240\text{ms}$) | Height expands | Shifts to footnote `<aside>` | `Escape` collapses note |
| `ST_Footnote_Open`| Press Escape | `ST_Reading_Ch2` | Footnote collapses | Height contracts | Restores to trigger link | Auto-collapse on scroll |
| `ST_Reading_Ch4` | Reach Section 5 | `ST_Reading_Ch5` | Camera settles at Exit Vista | Natural scroll | Passive reading | Settle camera |
| `ST_Reading_Ch5` | Click Gateway 01 | `ST_Route_Gallery` | Unmounts `ENV-04`, mounts `ENV-02` | Reset to top | Shifts to `ENV-02` main | Route fallback to `/` |
| `ST_Any` | Context Lost | `ST_Fallback_Folio`| 3D canvas unmounts, solid Linen on | Preserves position| Retains active reading line| Toast notice offered |

---

## 11 — ENTRY, EXIT & CONTEXT PRESERVATION

### 11.1 Entry Lifecycle
1. **Route Initialization:** Loading `/story` initializes the state store: `activeSection = 'story'`.
2. **Scroll Position Anchor:** Initial entry begins at `scrollY = 0`. If a valid anchor hash is present (e.g. `/story#ch-03`), the browser scrolls smoothly to that heading after DOM mount.
3. **Focus Initialization:** Initial keyboard focus lands on the skip link (`#skip-to-manifesto`), allowing keyboard users to jump straight to Chapter 01 or access the Persistent HUD.

### 11.2 Exit Lifecycle
1. **Destination Integrity:** Exiting via Gateway 01 (`ENV-02`) or Gateway 02 (`ENV-03`) smoothly fades out `ENV-04` over $400\text{ms}$.
2. **Universal Cart Immutability:** Shopping bag line items, quantities, and active customer inquiry form data are strictly preserved in local Zustand storage.
3. **History Navigation (`popstate`):** Browser Back and Forward buttons navigate cleanly between sections without breaking 3D canvas rendering or causing duplicate history entries.

---

## 12 — RESPONSIVE WIREFRAME GEOMETRY

```
┌───────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   RESPONSIVE GEOMETRY BENCHMARKS                                      │
├────────────────────┬─────────────────┬─────────────────┬─────────────────┬────────────────────────────┤
│ Viewport Tier      │ Screen Width    │ Folio Width     │ Margins         │ Navigation Treatment       │
├────────────────────┼─────────────────┼─────────────────┼─────────────────┼────────────────────────────┤
│ **Large Desktop**  │ `≥ 1440px`      │ `760px` fixed   │ Centered auto   │ Pinned Left Rail (140px W) │
│ **Wide Desktop**   │ `1200px–1439px` │ `680px` fixed   │ Centered auto   │ Pinned Left Rail (120px W) │
│ **Compact Desktop**│ `1024px–1199px` │ `680px` fixed   │ Centered auto   │ Sticky Sub-Bar (48px H)    │
│ **Tablet**         │ `768px–1023px`  │ `90%` (max 600) │ Centered auto   │ Sticky Sub-Bar (48px H)    │
│ **Mobile**         │ `375px–767px`   │ `100%` width    │ `24px` gutters  │ Floating Bottom Pill (40px)│
│ **Small Mobile**   │ `320px–374px`   │ `100%` width    │ `16px` gutters  │ Minimal Top Wordmark Dock  │
└────────────────────┴─────────────────┴─────────────────┴─────────────────┴────────────────────────────┘
```

#### Background Surface Specification Across All Tiers:
- **Desktop & Tablet (`≥ 768px`):** 3D monumental courtyard WebGL canvas rendered at `z-index: 0`.
- **Small Mobile (`320px–374px`) & Fallback Modes:** The background strictly renders a **solid Linen (`#E3DDD5`) non-gradient matte surface** with an understated tactile paper grain texture overlay. In strict compliance with `DEC-016` and `docs/DESIGN_FOUNDATION.md`, CSS gradients, faux-depth lighting gradients, and unapproved scrims are strictly prohibited.

### Mobile Layout Schematic (375px – 767px):

```
┌─────────────────────────────────────────┐
│ [MOBILE HUD: 60px — SOLID PAPER SCRIM]  │
│  ❖ BRAND STORY ▾       M I T T I K Ā  BAG│
├─────────────────────────────────────────┤
│                                         │
│  THE CURATORIAL MANIFESTO               │
│  (Recoleta Medium 32px / #2C241E)       │
│                                         │
│  CHAPTER 01 · THE SOIL (MITTI)          │
│  (Recoleta Regular 24px)                │
│                                         │
│  "Everything we construct begins in the │
│   earth. Before the garment there is    │
│   the cloth; before the cloth, the      │
│   yarn; before the yarn, the seed."     │
│  (Akzidenz-Grotesk 14px / Lead: 1.6)    │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │ [RAW INDIGENOUS COTTON PLATE]     │  │
│  │ (Full-width 100% responsive crop) │  │
│  └───────────────────────────────────┘  │
│                                         │
│  CHAPTER 02 · THE LIVING HAND           │
│  Prose with tap-friendly craft marker:  │
│  [† Jamdani Extra-Weft]                 │
│                                         │
│  ─────────────────────────────────────  │
│  CHAPTER 05 · THE INVITATION            │
│  ┌───────────────────────────────────┐  │
│  │ [ EXPLORE GALLERY (ENV-02) → ]    │  │
│  │ (Full width button, 44px height)  │  │
│  └───────────────────────────────────┘  │
│  ┌───────────────────────────────────┐  │
│  │ [ VIEW TEXTILES (ENV-03) → ]      │  │
│  │ (Full width button, 44px height)  │  │
│  └───────────────────────────────────┘  │
│                                         │
├─────────────────────────────────────────┤
│ [FLOATING CHAPTER DOCK: 40px — Z:45]    │
│  [ Ch. 01/05: The Soil ▾ ]              │
└─────────────────────────────────────────┘
```

---

## 13 — ACCESSIBILITY SPECIFICATION (3-TIER FRAMEWORK)

In strict adherence to [`docs/DESIGN_SYSTEM_SPECIFICATION.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/DESIGN_SYSTEM_SPECIFICATION.md) and WCAG 2.2 AA design targets:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        3-TIER ACCESSIBILITY SPECIFICATION MATRIX                       │
├─────────────────────┬──────────────────────────────────────────────────────────────────┤
│ TIER 1:             │ 1. Native semantic DOM hierarchy: <main>, <article>, <section>,  │
│ Architectural       │    <header>, <aside>, <h1>, <h2>, <button>.                      │
│ Requirements        │ 2. Background 3D canvas is aria-hidden="true" and tabindex="-1". │
│                     │ 3. Skip link provided: [ Skip to Curatorial Manifesto ].        │
│                     │ 4. Visible focus indicator: 2px solid #1C2A39 with 2px offset.   │
│                     │ 5. Inline footnote modal trapping & focus restoration on close.  │
├─────────────────────┼──────────────────────────────────────────────────────────────────┤
│ TIER 2:             │ 1. Calculated contrast verification:                             │
│ Design-Level        │    - Warm Black (#2C241E) on Paper (#FAFAFA): 14.58:1 (AAA)      │
│ Targets             │    - Secondary text (70% alpha) on Paper: 5.58:1 (Passes AA)     │
│                     │ 2. Touch envelopes strictly enforced at ≥ 44×44px hit areas.     │
│                     │ 3. Reading line-length capped at 65–75 characters per line.      │
│                     │ 4. Primary text size locked at 16px desktop / 14px mobile.       │
├─────────────────────┼──────────────────────────────────────────────────────────────────┤
│ TIER 3:             │ 1. TEST-STORY-03: NVDA & VoiceOver continuous reading flow and   │
│ Deferred Testing    │    keyboard skip-link verification (Assistive Tech Lab).         │
│ Obligations         │ 2. TEST-STORY-04: Mobile touch target envelope (≥ 44×44px) and   │
│                     │    touch drag scroll decoupling on physical hardware (Device Lab)│
│                     │ 3. TEST-A11Y-01/03 (Inherited): Focus trap & high-contrast mode. │
└─────────────────────┴──────────────────────────────────────────────────────────────────┘
```

---

## 14 — PERFORMANCE & PROGRESSIVE ENHANCEMENT

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                             PERFORMANCE SPECIFICATION MATRIX                           │
├────────────────────────────────┬───────────────────────────────────────────────────────┤
│ Metric / Constraint            │ Architectural Specification Target                    │
├────────────────────────────────┼───────────────────────────────────────────────────────┤
│ Scene Draw Calls               │ < 25 draw calls per frame (Engineering Target)        │
├────────────────────────────────┼───────────────────────────────────────────────────────┤
│ Total Triangle Count           │ < 45,000 polygons total (Engineering Target)          │
├────────────────────────────────┼───────────────────────────────────────────────────────┤
│ Initial DOM Delivery (TTFB)    │ < 200ms (Narrative-first; zero WebGL dependency)      │
├────────────────────────────────┼───────────────────────────────────────────────────────┤
│ Passive Scroll Scrub Damping   │ 0.8s GSAP Bézier smoothing on desktop camera rail      │
├────────────────────────────────┼───────────────────────────────────────────────────────┤
│ Mobile Camera Decoupling       │ 100% disabled on viewports < 768px (Zero scroll sync) │
├────────────────────────────────┼───────────────────────────────────────────────────────┤
│ WebGL Context Loss Recovery    │ Instant, non-destructive switch to 2D Folio Fallback │
└────────────────────────────────┴───────────────────────────────────────────────────────┘
```

---

## 15 — FALLBACK WIREFRAME SPECIFICATION (EDITORIAL FOLIO)

When WebGL2 is unsupported or context initialization fails:
1. **Container Styling:** Solid `#E3DDD5` Linen matte background replaces the 3D canvas with an understated tactile paper grain overlay. **Gradients and artificial drop shadows are strictly prohibited** in accordance with `DEC-016` and `docs/DESIGN_FOUNDATION.md`.
2. **Folio Independence:** The broadsheet folio retains its exact layout, typography, photographic plates, and chapter navigation.
3. **No Missing Features:** Zero content or interaction compromise. The visitor experiences a world-class digital publication.

---

## 16 — EDGE CASES & RESILIENCE MATRIX

| Case ID | Anomaly / Condition | System Detection | User Feedback & Architectural Handling | State & Cart Integrity |
|---|---|---|---|---|
| **ECM-ST-01** | Rapid Multi-Chapter Scroll | Scroll delta exceeds $2000\text{px/s}$ | Passive `requestAnimationFrame` clamps camera translation speed | Camera position safely interpolates without clipping walls. |
| **ECM-ST-02** | Refresh in Chapter 04 | Page reload event with scroll offset | Restores broadsheet scroll position; camera initializes at Ch 04 rail coordinate | Zero disorientation; active reading line preserved. |
| **ECM-ST-03** | Immediate Exit upon Entry | User enters and clicks Exit within $300\text{ms}$ | Cancels pending WebGL camera tweens instantly; crossfades to target section | Smooth transition; zero stuck state or memory leak. |
| **ECM-ST-04** | WebGL Context Lost Mid-Read | `webglcontextlost` event fires | Background 3D canvas unmounts cleanly; solid Linen background mounts; subtle toast | Reading text undisturbed; zero reflow or scroll jump. |
| **ECM-ST-05** | Image Plate 404 Failure | Image load error fires on photographic plate | Renders `#E3DDD5` Linen card with caption and craft vector glyph | Prevents page layout collapse. |
| **ECM-ST-06** | Browser History Back/Forward | User clicks Back to return to `ENV-02` | `popstate` listener triggers smooth section crossfade to Central Gallery | History stack operates natively. |
| **ECM-ST-07** | Deep Link Entry (`/story#ch-03`)| URL hash contains chapter identifier | Mounts broadsheet, scrolls smoothly to Chapter 03 heading, sets camera rail | Direct entry supported flawlessly. |
| **ECM-ST-08** | Exit with Open Footnote | User clicks Gateway CTA while footnote open | Footnote collapses cleanly during transition; unmounts overlay | Clean DOM teardown. |

---

## 17 — MASTER DEFERRED TESTING REGISTER RECONCILIATION

The Master Deferred Testing Register preserves all **33 inherited testing obligations** from Stages 07–11 and integrates **4 new obligations** for Stage 12:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              MASTER DEFERRED TESTING REGISTER                          │
├───────────────┬──────────────────────────────┬──────────────────┬──────────────────────┤
│ Test ID       │ Target Verification Area     │ Execution Lab    │ Status               │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────┤
│ AT-01 to 03   │ Stepper & Drawer A11y (Stg07)│ Assistive Tech   │ Inherited (Deferred) │
│ PERF-01       │ Bag Animation 60 FPS (Stg07) │ Performance Lab  │ Inherited (Deferred) │
│ STORE-01      │ Cart Store Persistence(Stg07)│ Prod QA Sandbox  │ Inherited (Deferred) │
│ TEST-STATE-01 │ Snapshot Immutability (Stg08)│ Prod QA Sandbox  │ Inherited (Deferred) │
│ TEST-STATE-02 │ Subtotal Suppression (Stg08) │ Prod QA Sandbox  │ Inherited (Deferred) │
│ TEST-RESP-01/2│ Review Responsive Tiers(Stg08│ Mobile Hardware  │ Inherited (Deferred) │
│ TEST-A11Y-01/3│ Focus Trap & High Contrast   │ Assistive Tech   │ Inherited (Deferred) │
│ TEST-FORM-01/8│ Form Validation & Keys (Stg09│ Prod QA Sandbox  │ Inherited (Deferred) │
│ TEST-PRIV-01  │ Privacy Notice Dependency    │ Legal / Ops      │ Inherited (Deferred) │
│ TEST-CONF-01/7│ Confirmation State (Stg10)   │ Sandbox / Device │ Inherited (Deferred) │
│ TEST-TX-01/04 │ Textile Pavilion (Stg11)     │ QA / Lab         │ Inherited (Deferred) │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────┤
│ TEST-STORY-01 │ Passive Scroll Camera Damping│ Performance Lab  │ STAGE 12 NEW (Def.)  │
│ TEST-STORY-02 │ WebGL Fallback Folio Parity  │ Browser QA       │ STAGE 12 NEW (Def.)  │
│ TEST-STORY-03 │ Screen Reader Reading Order  │ Assistive Tech   │ STAGE 12 NEW (Def.)  │
│ TEST-STORY-04 │ Mobile Scroll Decoupling     │ Mobile Hardware  │ STAGE 12 NEW (Def.)  │
└───────────────┴──────────────────────────────┴──────────────────┴──────────────────────┘
```

**Distribution Across Future Execution Labs:**
- **Production QA / Browser Sandbox:** 17 obligations
- **Mobile Hardware & Device Lab:** 8 obligations
- **Assistive Technology Lab:** 9 obligations
- **Performance Lab:** 2 obligations
- **Legal & Operations Review:** 1 obligation
- **Cumulative Master Total:** **37 obligations**

---

## 18 — RISK & DEPENDENCY RECONCILIATION

| Risk ID | Risk Summary | Wireframe Resolution | Validation Dependency | Status |
|---|---|---|---|---|
| **RSK-STORY-01** | Text vs. 3D motion conflict | Solid `#FAFAFA` paper fill behind broadsheet; camera motion dampened ($0.8\text{s}$) | `TEST-STORY-01` (Perf Lab) | Mitigated |
| **RSK-STORY-02** | Perceived as generic "About" | Structured into 5 philosophical chapters with monumental courtyard staging | Creative Director review | Mitigated |
| **RSK-STORY-03** | Mobile scroll performance drop| Scroll-driven camera completely decoupled below $768\text{px}$ | `TEST-STORY-04` (Device Lab) | Mitigated |
| **RSK-STORY-04** | Indian visual clichés | Zero filigree or decorative mandalas; monolithic lime-plaster and raw stone only | Design systems review | Resolved |
| **RSK-STORY-05** | Fallback feels degraded | Complete 2D Swiss-grid art book publication specified in Section 15 | `TEST-STORY-02` (QA Sandbox) | Resolved |

---

## 19 — DESIGN SYSTEM CONTINUITY

This specification strictly conforms to the approved design system:
- **Zero Unapproved Colors:** Exclusively uses `#FAFAFA` Paper, `#E3DDD5` Linen, `#2C241E` Warm Black, `#1C2A39` Indigo, `#993333` Clay Red, `#E8A365` Ochre.
- **Zero Unapproved Typography Tokens:** Uses `Recoleta` (Display Hero 56px, Title 36px, Italic Quote 24px) and `Akzidenz-Grotesk` (Body 16px, Secondary 13px, Meta 11px).
- **Universal Cart & Overlay Invariants:** Shopping Bag Drawer (`OVL-04`), Order Review (`OVL-05`), Customer Details (`OVL-06`), and Confirmation (`OVL-07`) remain 100% untouched.

---

## 20 — STRICT EXECUTION BOUNDARIES & SIGN-OFF

This document completes **Stage 03 / Task 03 / Step 12B (Detailed Wireframe Specification)**.
- **Zero Application Code Written:** No React, TypeScript, Three.js shaders, or CSS files authored.
- **Zero Binary Assets Generated:** No 3D models or image assets created.
- **Zero Governance Modifications:** `docs/PROJECT_PROGRESS.md`, `docs/PROJECT_MASTER_PLAN.md`, and `docs/DECISION_LOG.md` remain unmodified pending formal review.

---
*End of Wireframe Specification: `docs/WIREFRAME_BRAND_STORY.md`*
