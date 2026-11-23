# STAGE 03 / TASK 03 / STEP 13B
## MOBILE EXPERIENCE & RESPONSIVE ADAPTATIONS
### Detailed Screen & Interaction Wireframe Specification
**MITTIKĀ — Spatial Fashion Editorial & Curatorial Commerce Website**

```
Document Identifier:    docs/WIREFRAME_MOBILE_EXPERIENCE.md
Stage:                  Stage 03 — UI/UX Design
Task:                   Task 03 — Screen & Interaction Wireframes
Step:                   Step 13 — Mobile Experience & Responsive Adaptations
Substep:                Step 13B — Detailed Mobile Wireframe Specification
Architectural Base:     docs/MOBILE_EXPERIENCE_ARCHITECTURE.md (Step 13A Approved)
Governing Direction:    Concept 2 — The Decoupled Editorial Folio (Hybrid Spatial-Editorial Sanctuary)
Lead Role:              Senior Spatial UX Architect, Mobile Interaction Designer,
                        Responsive Systems Architect, Accessibility Specialist
Specification Type:     Comprehensive Implementation-Ready Wireframe Document (Specification Only)
Date:                   2026-11-22
```

---

## 01 — EXECUTIVE SUMMARY

This document establishes the authoritative, implementation-ready detailed wireframe specification for the mobile and responsive experiences of **MITTIKĀ**.

Translating the approved Step 13A architecture ([`docs/MOBILE_EXPERIENCE_ARCHITECTURE.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/MOBILE_EXPERIENCE_ARCHITECTURE.md)) into exact spatial, typographic, and interactive blueprints, this specification operationalizes **Concept 2: The Decoupled Editorial Folio**.

Under this model:
1. **Vertical reading scroll is 100% native** and decoupled from 3D camera orbits. The 3D canvas provides serene, low-overhead architectural backdrops (stationary ambient vistas) while the foreground editorial surfaces deliver pristine typography on solid `#FAFAFA` Paper or `#E3DDD5` Linen matte grounds.
2. **Textile exploration is tactile and primary.** Horizontal plinth carousels with discrete snap points and in-situ $2.0\times$ macro viewers allow rich tactile inspection without gestural fatigue.
3. **Contextual overlays utilize a granular Bottom Sheet taxonomy**, differentiating contextual peeks ($50\text{dvh}$), expanded inspection sheets ($92\text{dvh}$), and dedicated fullscreen sheets ($100\text{dvh}$) for commerce forms.
4. **All commerce and inquiry invariants are preserved 1:1.** The inquiry workflow (`OVL-04` through `OVL-07`) maintains quad-state pricing resilience, 7-layer submission protection, and backend-confirmed acceptance receipts.
5. **Universal Fallback Dignity:** In non-WebGL or constrained environments, MITTIKĀ operates seamlessly as an equal-citizen digital art publication on a solid Linen (`#E3DDD5`) non-gradient matte surface.

---

## 02 — REPOSITORY PREFLIGHT & GOVERNANCE COMPLIANCE

A physical inspection of the authoritative repository state was conducted prior to authoring:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   STEP 13B PREFLIGHT VERIFICATION MATRIX                               │
├───────────────────────────────┬──────────────────────────────────┬─────────────────┬───────────────────┤
│ Verification Item             │ Authoritative Source Document    │ Verified State  │ Compliance Status │
├───────────────────────────────┼──────────────────────────────────┼─────────────────┼───────────────────┤
│ Active Milestone              │ docs/PROJECT_PROGRESS.md         │ Task 03 Active  │ PASS (Verified)   │
│ Upstream Step Closure         │ docs/DECISION_LOG.md (DEC-024)   │ Steps 01–12C Cl.│ PASS (Verified)   │
│ Step 13A Architecture Deliver.│ docs/MOBILE_EXPERIENCE_ARCHITECTURE.md Complete 30 Sec.│ PASS (Verified)   │
│ Step 13B Authorization        │ User Execution Directive         │ Step 13B Auth.  │ PASS (Verified)   │
│ Step 13C & Step 14 Status     │ docs/PROJECT_MASTER_PLAN.md      │ Pending         │ PASS (Verified)   │
│ Master Roadmap Stage 12       │ docs/PROJECT_MASTER_PLAN.md      │ Pending         │ PASS (Verified)   │
│ Inherited Testing Register    │ docs/DECISION_LOG.md (DEC-024)   │ 37 Obligations  │ PASS (Preserved)  │
│ Governance File Immutability  │ Progress, Master Plan, Dec. Log  │ Unmodified      │ PASS (Verified)   │
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 03 — ARCHITECTURAL AUTHORITY & CORE DECISIONS

This wireframe specification strictly respects the five governing architectural decisions established in Step 13A:
- **`AD-MOB-01` (Decoupled Camera Policy):** Real-time vertical scrolling never drives continuous 3D camera orbits. Cameras glide discretely between scripted vantage points only upon explicit user-initiated navigation.
- **`AD-MOB-02` (Dynamic Viewport Sizing):** All fullscreen containers and mobile sheets bind to CSS `dvh` units and respect `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`.
- **`AD-MOB-03` (Standardized Contextual Sheet Architecture):** Overlays `OVL-02`, `OVL-03`, and `OVL-04` implement a standardized $92\text{dvh}$ bottom sheet with a grab handle, backdrop scrim, and three-tier dismissal.
- **`AD-MOB-04` (Solid Non-Gradient Matte Ground):** All fallback, small-mobile, and recovery surfaces strictly enforce **Solid Linen (`#E3DDD5`) non-gradient matte grounds** per `DEC-016` and [`docs/DESIGN_FOUNDATION.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/DESIGN_FOUNDATION.md). Gradients are strictly prohibited.
- **`AD-MOB-05` (Touch Target Floor):** Every interactive button, chip, text link, and trigger enforces a minimum physical envelope of **$44\times 44\text{px}$** with minimum $8\text{px}$ boundary clearance.

---

## 04 — MOBILE EXPERIENCE PRINCIPLES

1. **Independent Ergonomic Center of Gravity:** Controls are concentrated in the lower thumb zone (bottom $40\%$ of the screen).
2. **Textile Tactility Precedes Commerce:** Fabric specification, weave lineage, and yarn count precede transaction triggers.
3. **Absence of Interaction Gimmicks:** No virtual joysticks, no gyroscopic camera drift, no unconstrained 3D model rotation.
4. **Resilient Reading Typography:** Maximum line length clamped to $42–58$ characters per line (CPL) to ensure effortless vertical scanning.
5. **Deterministic State Continuity:** Cart items, inquiry inputs, and scroll offsets survive tab backgrounding and device rotations.

---

## 05 — DEVICE CLASSES & VIEWPORT TARGETS

This specification details responsive layouts across three explicit benchmark viewports, with dynamic interpolation rules:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       BENCHMARK VIEWPORT SPECIFICATIONS                                │
├──────────────────────┬─────────────────┬─────────────────┬──────────────────┬──────────────────────────┤
│ Viewport Benchmark   │ Screen Width    │ Usable Height   │ Margins (Gutters)│ Primary Architectural UI │
├──────────────────────┼─────────────────┼─────────────────┼──────────────────┼──────────────────────────┤
│ **Tier 1: Small**    │ `320px`         │ `568px` (SE 1st)│ `16px` left/right│ Compact HUD, Docked Dock │
│ **Tier 2: Standard** │ `375px`         │ `667px–844px`   │ `20px` left/right│ Split HUD, Floating Pill │
│ **Tier 3: Tablet**   │ `768px`         │ `1024px`        │ `32px` left/right│ Sticky Sub-Bar, Dual Col │
└──────────────────────┴─────────────────┴─────────────────┴──────────────────┴──────────────────────────┘
```

---

## 06 — RESPONSIVE BREAKPOINT SYSTEM

```
  320px            375px                 768px                   1024px               1200px
    ├────────────────┼─────────────────────┼───────────────────────┼────────────────────┤
    │  SMALL MOBILE  │   STANDARD MOBILE   │    TABLET PORTRAIT    │  COMPACT DESKTOP   │ WIDE DESKTOP
    │ (16px gutters) │   (20px gutters)    │    (32px gutters)     │  (Centered 680px)  │ (Left Rail)
    │ Fullwidth card │ Plinth Snap Carousel│ Dual-column metadata  │ Sticky Sub-Bar     │ Pinned 140px Rail
    │ 92dvh Sheet    │ 92dvh Sheet         │ Centered Modal / Sheet│ Centered Broadsheet│ Centered 760px
```

---

## 07 — RESPONSIVE SYSTEM RULES

1. **Horizontal Containment:** Viewports must never exhibit horizontal scroll (`overflow-x: hidden` on root).
2. **Dynamic Height Clamping:** Fixed pixel heights are barred for primary containers; all heights derive from `dvh` or `min-height: calc(100dvh - 60px)`.
3. **Safe Area Clearances:**
   - Top Header: `padding-top: max(16px, env(safe-area-inset-top))`.
   - Bottom Dock / CTA: `padding-bottom: max(16px, env(safe-area-inset-bottom))`.
4. **Text Scaling Isolation:** Dynamic OS font scaling up to $200\%$ reflows text within full-width containers without clipping or button truncation.
5. **Short-Viewport & Landscape Adaptation (`max-height: 500px`):** When mobile devices are rotated to landscape, sticky headers reduce to $40\text{px}$, bottom docks compress to $36\text{px}$, and bottom sheets expand to full-screen $100\text{dvh}$ with side-anchored sticky actions to maintain visibility.

---

## 08 — NAVIGATION ARCHITECTURE & STATE FLOW

```mermaid
stateDiagram-v2
    [*] --> ENV01_Entrance: Direct Route /
    
    ENV01_Entrance --> ENV02_Gallery: Tap [ ENTER THE GALLERY ]
    
    ENV02_Gallery --> OVL02_PDP: Tap Garment Plinth
    ENV02_Gallery --> VIEW01_Index: Tap [ Index ] in HUD
    ENV02_Gallery --> ENV03_Textiles: Wayfinder or Gateway
    ENV02_Gallery --> ENV04_Story: Wayfinder or Gateway
    
    OVL02_PDP --> OVL04_Bag: Tap [ ADD TO INQUIRY BAG ]
    OVL02_PDP --> ENV02_Gallery: Tap [ × Close ] or Drag Down
    
    ENV03_Textiles --> OVL03_TextileSheet: Tap Textile Plinth
    OVL03_TextileSheet --> OVL02_PDP: Tap Constructed Garment Link
    OVL03_TextileSheet --> ENV03_Textiles: Tap [ × Close ] or Drag Down
    
    ENV04_Story --> ENV02_Gallery: Tap Gateway Card A
    ENV04_Story --> ENV03_Textiles: Tap Gateway Card B
    
    state Commerce_Flow {
        OVL04_Bag --> OVL05_Review: Tap [ PROCEED TO REVIEW ]
        OVL05_Review --> OVL06_Details: Tap [ PROVIDE PATRON DETAILS ]
        OVL05_Review --> OVL04_Bag: Tap [ ← Return to Bag ]
        OVL06_Details --> OVL07_Confirm: Tap [ TRANSMIT INQUIRY ] (Backend Confirmed)
        OVL06_Details --> OVL05_Review: Tap [ ← Return to Review ]
        OVL07_Confirm --> ENV02_Gallery: Tap [ RETURN TO GALLERY ]
    }
```

---

## 09 — ENV-01 WIREFRAMES (ENTRANCE THRESHOLD)

### 9.1 Small Mobile (320px Viewport)

```
┌──────────────────────────────────────┐
│ [TOP SAFE AREA: 16px]                │
│                                      │
│             M I T T I K Ā            │
│       (Akzidenz 12px · +0.20em)      │
│                                      │
│ ──────────────────────────────────── │
│ [3D MONUMENTAL COURTYARD BACKGROUND] │
│ (Stationary view: 0, 1.6, 10.0)      │
│                                      │
│                                      │
│   "Traditional threads of India      │
│    into a modern world of fashion."  │
│   (Recoleta Regular 20px / L: 1.2)   │
│                                      │
│   Rain-fed indigenous cottons and    │
│   architectural tailoring.           │
│   (Akzidenz 13px / L: 1.5)           │
│                                      │
│ ──────────────────────────────────── │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │ [ ENTER THE GALLERY → ]          │ │
│ │ (#1C2A39 Fill · 48px Height)     │ │
│ └──────────────────────────────────┘ │
│ [BOTTOM SAFE AREA: 16px]             │
└──────────────────────────────────────┘
```

### 9.2 Standard Mobile (375px Viewport)

```
┌──────────────────────────────────────────────┐
│ [TOP SAFE AREA: max(16px, env(safe-top))]    │
│                                              │
│                 M I T T I K Ā                │
│           (Akzidenz 14px · +0.20em)          │
│                                              │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ [3D MONUMENTAL COURTYARD CAMERA: 0, 1.6, 10] │
│ (Monolithic lime-plaster portal vista)       │
│                                              │
│                                              │
│       "Traditional threads of India          │
│        into a modern world of fashion."      │
│       (Recoleta Regular 24px / L: 1.25)      │
│                                              │
│       A slow fashion sanctuary celebrating   │
│       living Indian looms, raw desi cottons, │
│       and unhurried architectural form.      │
│       (Akzidenz 14px / L: 1.6 / #2C241E)     │
│                                              │
│                                              │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │ [ ENTER THE GALLERY → ]                  │ │
│ │ (Navy #1C2A39 · #FAFAFA Text · 52px H)   │ │
│ └──────────────────────────────────────────┘ │
│ [BOTTOM SAFE AREA: max(16px, env(safe-bot))] │
└──────────────────────────────────────────────┘
```

### 9.3 Tablet Portrait (768px Viewport)

```
┌────────────────────────────────────────────────────────────────────────┐
│ [TOP HUD: 72px]                                                        │
│  ❖ THRESHOLD ▾                      M I T T I K Ā              BAG (0) │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│                                                                        │
│                 [3D MONUMENTAL COURTYARD CAMERA: 0, 1.8, 10]           │
│                 (Expansive view framing central portal lightwell)      │
│                                                                        │
│                                                                        │
│             "Traditional threads of India into a modern                │
│                      world of fashion."                                │
│             (Recoleta Medium 36px / Line Height: 1.2)                  │
│                                                                        │
│             A curatorial sanctuary honoring rain-fed indigenous        │
│             organic cotton, ancestral pit-looms, and tailored          │
│             silhouettes built for a lifetime.                          │
│             (Akzidenz-Grotesk 16px / Centered 480px width)             │
│                                                                        │
│                                                                        │
│                    ┌──────────────────────────────┐                    │
│                    │ [ ENTER THE GALLERY → ]      │                    │
│                    │ (Navy #1C2A39 · 52px H · 320px W)│                 │
│                    └──────────────────────────────┘                    │
│                                                                        │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 10 — ENV-02 WIREFRAMES (CENTRAL FASHION GALLERY)

### 10.1 Standard Mobile (375px Viewport) — Active Plinth View

```
┌──────────────────────────────────────────────┐
│ [TOP SPLIT HUD: 60px — FIXED TOP — Z:50]     │
│  ❖ GALLERY ▾         M I T T I K Ā    BAG(1) │
├──────────────────────────────────────────────┤
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ [STATIONARY 3D COLONNADE VISTA: 0, 1.6, 4.0] │
│                                              │
│       ┌──────────────────────────────┐       │
│       │ [GARMENT PLINTH 01: 280px W] │       │
│       │                              │       │
│       │                              │       │
│       │   [NAVY RELAXED SLUB SUIT]   │       │
│       │   (High-res 3/4 drape crop)  │       │
│       │                              │       │
│       │   Tap to Inspect Fabric & PDP│       │
│       └──────────────────────────────┘       │
│                                              │
│       EXHIBIT 01 · RAIN-FED DESI COTTON      │
│       (Akzidenz Medium 11px · Caps · +0.12em)│
│                                              │
│       THE NAVY SLUB RELAXED SUIT             │
│       (Recoleta Regular 22px / #2C241E)      │
│                                              │
│       "Hand-spun 100s yarn woven on pit-looms│
│        in coastal Andhra Pradesh."           │
│       (Akzidenz 13px / L: 1.4 / Muted)       │
│                                              │
├──────────────────────────────────────────────┤
│ [FLOATING PLINTH TRACK: 48px — Z:45]         │
│  [ ← PREV ]        ● ○ ○ ○ ○        [ NEXT → ]│
│  (Min 44×44px)   Active: 1/5       (Min 44×44)│
└──────────────────────────────────────────────┘
```

### 10.2 Small Mobile (320px Viewport) — Active Plinth View

```
┌──────────────────────────────────────┐
│ [TOP HUD: 54px — BORDER-B: 1px]      │
│  ❖ GALLERY ▾    M I T T I K Ā  BAG(1)│
├──────────────────────────────────────┤
│ ┌──────────────────────────────────┐ │
│ │ [GARMENT PLINTH: 240px W]        │ │
│ │                                  │ │
│ │  [NAVY SLUB SUIT DRAPE CROP]     │ │
│ │                                  │ │
│ │  Tap to Open Detail Sheet        │ │
│ └──────────────────────────────────┘ │
│  EXHIBIT 01 · DESI COTTON            │
│  (Akzidenz 11px · Caps)              │
│                                      │
│  THE NAVY RELAXED SUIT               │
│  (Recoleta Regular 18px)             │
│                                      │
│  [ TAP TO INSPECT GARMENT (OVL-02) ] │
│  (44px Height · Solid Linen Border)  │
├──────────────────────────────────────┤
│ [DOCK: 44px] [ ← ]  1/5  [ → ]       │
└──────────────────────────────────────┘
```

### 10.3 Tablet Portrait (768px Viewport) — Dual Exhibit View

```
┌────────────────────────────────────────────────────────────────────────┐
│ [TOP SPLIT HUD: 72px — FIXED TOP — Z:50]                               │
│  ❖ CENTRAL GALLERY ▾               M I T T I K Ā          [INDEX]  BAG │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│   ┌─────────────────────────────┐    ┌─────────────────────────────┐   │
│   │ EXHIBIT 01: ACTIVE PLINTH   │    │ EXHIBIT 02: ADJACENT PLINTH │   │
│   │ ┌─────────────────────────┐ │    │ ┌─────────────────────────┐ │   │
│   │ │ [NAVY SLUB SUIT CROP]   │ │    │ │ [IVORY OVERSIZED SHIRT] │ │   │
│   │ │ (320px × 440px Plate)   │ │    │ │ (320px × 440px Plate)   │ │   │
│   │ └─────────────────────────┘ │    │ └─────────────────────────┘ │   │
│   │ EXHIBIT 01 · DESI COTTON    │    │ EXHIBIT 02 · KORA COTTON    │   │
│   │ The Navy Relaxed Slub Suit  │    │ The Ivory Oversized Shirt   │   │
│   │ (Recoleta 24px)             │    │ (Recoleta 24px)             │   │
│   │                             │    │                             │   │
│   │ [ INSPECT GARMENT (OVL-02) ]│    │ [ INSPECT GARMENT (OVL-02) ]│   │
│   │ (44px Height Button)        │    │ (44px Height Button)        │   │
│   └─────────────────────────────┘    └─────────────────────────────┘   │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ [CAROUSEL CONTROLS: 52px]                                              │
│  [ ← PREV PLINTH ]           EXHIBITS 01–02 / 05       [ NEXT PLINTH → ]│
└────────────────────────────────────────────────────────────────────────┘
```

---

## 11 — ENV-03 WIREFRAMES (TEXTILE PAVILION)

### 11.1 Standard Mobile (375px Viewport) — Textile Exhibit View

```
┌──────────────────────────────────────────────┐
│ [TOP SPLIT HUD: 60px — FIXED TOP — Z:50]     │
│  ❖ TEXTILES ▾        M I T T I K Ā    BAG(1) │
├──────────────────────────────────────────────┤
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ [STATIONARY ROTUNDA VISTA: 0, 1.6, 6.5]      │
│                                              │
│       ┌──────────────────────────────┐       │
│       │ [TEXTILE SPECIMEN 01 PLATE]  │       │
│       │ (280px × 280px · 1:1 Square) │       │
│       │                              │       │
│       │   [TRANSLUCENT JAMDANI WEAVE]│       │
│       │   (High-density macro crop)  │       │
│       │                              │       │
│       │   [ 🔍 TAP FOR 2.0x MACRO ]  │       │
│       └──────────────────────────────┘       │
│                                              │
│       TEXTILE SPECIMEN 01 · BENGAL DELTA     │
│       (Akzidenz Medium 11px · Caps · +0.12em)│
│                                              │
│       JAMDANI EXTRA-WEFT GAUZE               │
│       (Recoleta Regular 22px / #2C241E)      │
│                                              │
│       100s count unbleached organic cotton.  │
│       Hand-inlaid geometric floral motifs.   │
│       (Akzidenz 13px / L: 1.4)               │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │ [ VIEW COMPLETE FABRIC ARCHIVE (OVL-03) ]│ │
│ │ (Navy #1C2A39 Button · 48px Height)      │ │
│ └──────────────────────────────────────────┘ │
│                                              │
├──────────────────────────────────────────────┤
│ [FLOATING TRACK: 44px]  [ ← ]   1/5   [ → ]  │
└──────────────────────────────────────────────┘
```

---

## 12 — ENV-04 WIREFRAMES (BRAND STORY)

### 12.1 Standard Mobile (375px Viewport) — Complete 5 Chapters

```
┌──────────────────────────────────────────────┐
│ [TOP SPLIT HUD: 60px — SOLID PAPER SCRIM]    │
│  ❖ BRAND STORY ▾     M I T T I K Ā    BAG(1) │
├──────────────────────────────────────────────┤
│ [BACKGROUND: STATIONARY AMBIENT COURTYARD]   │
│                                              │
│  THE CURATORIAL MANIFESTO                    │
│  (Akzidenz Medium 11px · Caps · +0.15em)     │
│                                              │
│  "Traditional threads of India into a        │
│   modern world of fashion."                  │
│  (Recoleta Medium 28px / L: 1.2 / #2C241E)   │
│                                              │
│  ──────────────────────────────────────────  │
│  CHAPTER 01 · ORIGIN                         │
│  THE SOIL (MITTI)                            │
│  (Recoleta Regular 22px / #2C241E)           │
│                                              │
│  Everything we construct begins in the       │
│  earth. Before the garment there is the      │
│  cloth; before the cloth, the yarn; before   │
│  the yarn, the seed and the soil.            │
│  (Akzidenz 14px / L: 1.6 / 48 CPL)           │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │ [STILL-LIFE: RAW DESI COTTON BOLLS]    │  │
│  │ (Full-width responsive crop · 2:1)     │  │
│  └────────────────────────────────────────┘  │
│  Plate 01: Indigenous rain-fed cotton.       │
│  (Akzidenz 11px · Muted 60%)                 │
│                                              │
│  ──────────────────────────────────────────  │
│  CHAPTER 02 · CRAFT ETHOS                    │
│  THE LIVING HAND (KARIGAR)                   │
│  (Recoleta Regular 22px / #2C241E)           │
│                                              │
│  The slow rhythm of the pit-loom is a living │
│  technology of human patience.               │
│  [† Jamdani Extra-Weft] · [‡ Natural Indigo] │
│  (Tap marker expands inline footnote note)   │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │ [DIPTYCH: WEAVER'S SHUTTLE & VAT]      │  │
│  │ (Side-by-side vertical crops · 4:5)    │  │
│  └────────────────────────────────────────┘  │
│  Plate 02: Master weaver at bamboo loom.     │
│                                              │
│  ──────────────────────────────────────────  │
│  CHAPTER 03 · THE SILHOUETTE                 │
│  ARCHITECTURE & FORM (POSHAK)                │
│  (Recoleta Regular 22px / #2C241E)           │
│                                              │
│  "We do not apply decoration to cloth; the   │
│   structure of the weave dictates the drape  │
│   of the garment."                           │
│  (Recoleta Italic 18px / #2C241E)            │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │ [SILHOUETTE: NAVY RELAXED SUIT]        │  │
│  │ (Full-width monolithic architectural)  │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  ──────────────────────────────────────────  │
│  CHAPTER 04 · PHILOSOPHY                     │
│  THE CURATORIAL MIND                         │
│  (Recoleta Regular 22px / #2C241E)           │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │ PILLAR 01: CONSCIOUS SCARCITY          │  │
│  │ Limited handloom meters dictate run.   │  │
│  ├────────────────────────────────────────┤  │
│  │ PILLAR 02: MATERIAL AGEING             │  │
│  │ Fibers engineered to soften over time. │  │
│  ├────────────────────────────────────────┤  │
│  │ PILLAR 03: BESPOKE CONSULTATION        │  │
│  │ Direct atelier dialogue with patron.   │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  ──────────────────────────────────────────  │
│  CHAPTER 05 · THE INVITATION                 │
│  AN UNHURRIED WARDROBE                       │
│  (Recoleta Regular 22px / #2C241E)           │
│                                              │
│  Step into the collection. Touch the slub,   │
│  inspect the weave, and commission pieces    │
│  cut for a lifetime.                         │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │ [ EXPLORE FASHION GALLERY (ENV-02) → ] │  │
│  │ (Navy #1C2A39 Button · 48px Height)    │  │
│  └────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────┐  │
│  │ [ DISCOVER TEXTILE ARCHIVE (ENV-03) → ]│  │
│  │ (Navy #1C2A39 Button · 48px Height)    │  │
│  └────────────────────────────────────────┘  │
│                                              │
├──────────────────────────────────────────────┤
│ [FLOATING CHAPTER DOCK: 44px — FIXED — Z:45] │
│  [ Ch. 01/05: The Soil (Mitti) ▾ ]          │
│  (#1C2A39 Navy Fill · #FAFAFA Text · 44px H) │
└──────────────────────────────────────────────┘
```

### 12.2 Small Mobile (320px Viewport) — ENV-04 Manifesto & Dock

```
┌──────────────────────────────────────┐
│ [TOP HUD: 54px — SOLID PAPER SCRIM]  │
│  ❖ STORY ▾      M I T T I K Ā  BAG(1)│
├──────────────────────────────────────┤
│  THE CURATORIAL MANIFESTO            │
│  (Akzidenz 11px · Caps · +0.15em)    │
│                                      │
│  "Traditional threads of India       │
│   into a modern world of fashion."   │
│  (Recoleta Medium 22px / L: 1.2)     │
│                                      │
│  ──────────────────────────────────  │
│  CHAPTER 01 · THE SOIL (MITTI)       │
│  (Recoleta Regular 18px)             │
│                                      │
│  Everything we construct begins in   │
│  the earth. Before the garment there │
│  is the cloth; before the cloth,     │
│  the yarn; before yarn, the seed.    │
│  (Akzidenz 13px / L: 1.5)            │
│                                      │
│  ┌────────────────────────────────┐  │
│  │ [STILL-LIFE: RAW DESI COTTON]  │  │
│  │ (Full-width crop · 100% W)     │  │
│  └────────────────────────────────┘  │
│  Plate 01: Indigenous rain cotton.   │
│                                      │
│  ──────────────────────────────────  │
│  CHAPTER 05 · TERMINAL GATEWAYS      │
│  ┌────────────────────────────────┐  │
│  │ [ EXPLORE GALLERY (ENV-02) → ] │  │
│  │ (44px Height · Full Width)     │  │
│  └────────────────────────────────┘  │
│  ┌────────────────────────────────┐  │
│  │ [ VIEW TEXTILES (ENV-03) → ]   │  │
│  │ (44px Height · Full Width)     │  │
│  └────────────────────────────────┘  │
├──────────────────────────────────────┤
│ [DOCK: 44px] [ Ch. 01/05: Mitti ▾ ]  │
└──────────────────────────────────────┘
```

### 12.3 Tablet Portrait (768px Viewport) — ENV-04 Broadsheet & Sticky Sub-Bar

```
┌────────────────────────────────────────────────────────────────────────┐
│ [TOP HUD: 72px — FIXED TOP — Z:50]                                     │
│  ❖ BRAND STORY ▾                   M I T T I K Ā          [INDEX]  BAG │
├────────────────────────────────────────────────────────────────────────┤
│ [STICKY CHAPTER SUB-BAR: 48px — DOCKED BELOW HUD — Z:48]               │
│  01 THE SOIL   02 THE HAND   03 SILHOUETTE   04 PHILOSOPHY   05 INVITATION│
│  (Active: 2px Clay Red border-b · Inactive: 55% muted · 44px touch h)  │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│            ┌──────────────────────────────────────────────┐            │
│            │ THE CURATORIAL BROADSHEET (600px Centered)   │            │
│            │                                              │            │
│            │ THE MITTIKĀ MANIFESTO                        │            │
│            │ "Traditional threads of India into a         │            │
│            │  modern world of fashion."                   │            │
│            │ (Recoleta Medium 36px / L: 1.2 / #2C241E)    │            │
│            │                                              │            │
│            │ CHAPTER 01 · THE SOIL (MITTI)                │            │
│            │ (Recoleta Regular 26px / #2C241E)            │            │
│            │                                              │            │
│            │ Everything we construct begins in the earth. │            │
│            │ Before the garment there is the cloth;       │            │
│            │ before the cloth, the yarn; before the       │            │
│            │ yarn, the seed and the soil.                 │            │
│            │ (Akzidenz-Grotesk 16px / L: 1.6 / 62 CPL)    │            │
│            │                                              │            │
│            │ ┌──────────────────────────────────────────┐ │            │
│            │ │ [RAW DESI COTTON BOLLS PLATE: 600×320]   │ │            │
│            │ └──────────────────────────────────────────┘ │            │
│            │                                              │            │
│            │ CHAPTER 05 · TERMINAL ACTION GATEWAYS        │            │
│            │ ┌──────────────────────┐ ┌─────────────────┐ │            │
│            │ │ [ EXPLORE GALLERY → ]│ │[ VIEW TEXTILES→]│ │            │
│            │ │ (48px H · 290px W)   │ │(48px H · 290pxW)│ │            │
│            │ └──────────────────────┘ └─────────────────┘ │            │
│            └──────────────────────────────────────────────┘            │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 13 — OVERLAY ARCHITECTURE & MODAL TAXONOMY

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   MOBILE OVERLAY TAXONOMY & LIFECYCLE                                  │
├────────┬──────────────────────────┬─────────────────┬──────────────────────┬───────────────────────────┤
│ ID     │ Overlay Title            │ Geometry Type   │ Initial State Height │ Dismissal Mechanics       │
├────────┼──────────────────────────┼─────────────────┼──────────────────────┼───────────────────────────┤
│ OVL-01 │ HUD & Global Wayfinder   │ Full-width Drop │ Auto (~260px)        │ Tap Scrim / Tap Trigger   │
│ OVL-02 │ Product Detail Drawer    │ Contextual Sheet│ 50dvh Peek / 92dvh   │ Drag Handle / [ × ] Button│
│ OVL-03 │ Textile Detail Sheet     │ Contextual Sheet│ 50dvh Peek / 92dvh   │ Drag Handle / [ × ] Button│
│ OVL-04 │ Shopping Bag Drawer      │ Cart Sheet      │ Direct 92dvh Max     │ Drag Handle / [ × ] Button│
│ OVL-05 │ Order Review             │ Fullscreen Modal│ 100dvh Dedicated     │ [ ← Return ] / [ × ]      │
│ OVL-06 │ Customer Details Form    │ Fullscreen Modal│ 100dvh Dedicated     │ [ ← Return ] / [ × ]      │
│ OVL-07 │ Inquiry Confirmation     │ Fullscreen Folio│ 100dvh Dedicated     │ [ RETURN TO GALLERY ]     │
└────────┴──────────────────────────┴─────────────────┴──────────────────────┴───────────────────────────┘
```

---

## 14 — OVL-02 MOBILE ADAPTATION (PRODUCT DETAIL DRAWER)

### 14.1 Standard Mobile (375px Viewport) — 92dvh Bottom Sheet

```
┌──────────────────────────────────────────────┐
│ [TOP BACKGROUND SCRIM EXPOSED: 8dvh]         │
│  (Tapping dismisses drawer back to gallery)  │
├──────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────┐ │
│ │  ══════════════════════════════════════  │ │
│ │  [ TOP DRAG HANDLE: 36px W × 4px H ]     │ │
│ │  M I T T I K Ā · ATELIER PIECE    [ × ]  │ │
│ ├──────────────────────────────────────────┤ │
│ │ [INTERNAL SCROLL CONTAINER: OVERFLOW-Y]  │ │
│ │                                          │ │
│ │ ┌──────────────────────────────────────┐ │ │
│ │ │ [GARMENT PRIMARY DRAPE: 100% WIDTH]  │ │ │
│ │ │ (Swipeable 3-plate carousel: Drape,  │ │ │
│ │ │  Texture Detail, Construction Flat)  │ │ │
│ │ └──────────────────────────────────────┘ │ │
│ │  ● ○ ○  (Plate 1 of 3)                   │ │
│ │                                          │ │
│ │  EXHIBIT 01 · DESI COTTON COLLECTION     │ │
│ │  THE NAVY RELAXED SLUB SUIT              │ │
│ │  (Recoleta Regular 24px / #2C241E)       │ │
│ │                                          │ │
│ │  ₹ 48,000 INR  [ Bespoke Commission ]    │ │
│ │  (Space Mono 14px / #1C2A39)             │ │
│ │                                          │ │
│ │  SELECT ATELIER SIZE:                    │ │
│ │  ┌────────┐ ┌────────┐ ┌────────┐        │ │
│ │  │   I    │ │  II *  │ │  III   │        │ │
│ │  │ (38R)  │ │ (40R)  │ │ (42R)  │        │ │
│ │  └────────┘ └────────┘ └────────┘        │ │
│ │  (* Active Selected Variant: 44×44px hit)│ │
│ │                                          │ │
│ │  CRAFT & WEAVE LINEAGE:                  │ │
│ │  Hand-spun 100s count rain-fed cotton,   │ │
│ │  fermented vat indigo dye. Tailored with │ │
│ │  unstructured floating canvas.           │ │
│ │  (Akzidenz 14px / L: 1.5)                │ │
│ │                                          │ │
│ ├──────────────────────────────────────────┤ │
│ │ [STICKY ACTION FOOTER: 64px — Z:2]       │ │
│ │ ┌──────────────────────────────────────┐ │ │
│ │ │ [ ADD TO INQUIRY BAG → ]             │ │ │
│ │ │ (Navy #1C2A39 · #FAFAFA · 48px H)    │ │ │
│ │ └──────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

---

## 15 — OVL-03 MOBILE ADAPTATION (TEXTILE DETAIL SHEET)

### 15.1 Standard Mobile (375px Viewport) — In-Situ Macro Zoom State

```
┌──────────────────────────────────────────────┐
│ [TOP BACKGROUND SCRIM: 8dvh]                 │
├──────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────┐ │
│ │  [ DRAG HANDLE: 36px × 4px ]             │ │
│ │  TEXTILE ARCHIVE · EXHIBIT 01     [ × ]  │ │
│ ├──────────────────────────────────────────┤ │
│ │ ┌──────────────────────────────────────┐ │ │
│ │ │ [MACRO WEAVE VIEWER: 100% WIDTH]     │ │ │
│ │ │                                      │ │ │
│ │ │   [ 2.0x MACRO ZOOM ACTIVE ]         │ │ │
│ │ │   (Single finger pans fabric within  │ │ │
│ │ │    bounded coordinate limits)        │ │ │
│ │ │                                      │ │ │
│ │ │ ┌──────────────────┐┌──────────────┐ │ │ │
│ │ │ │ [ + 2.0x ZOOM ]  ││[ - 1.0x RESET]││ │ │
│ │ │ │ (Min 44×44px Hit)││(Min 44×44px) ││ │ │
│ │ │ └──────────────────┘└──────────────┘ │ │ │
│ │ └──────────────────────────────────────┘ │ │
│ │  Accessibility: Double-tap toggles zoom; │ │
│ │  dedicated buttons provide non-gesture   │ │
│ │  alternative for motor/screen-reader a11y│ │
│ │                                          │ │
│ │  JAMDANI EXTRA-WEFT GAUZE                │
│ │  (Recoleta Regular 22px / #2C241E)       │
│ │                                          │
│ │  TECHNICAL WEAVE MATRIX:                 │
│ │  · Fiber: 100% Rain-Fed Indigenous Cotton│ │
│ │  · Yarn Count: 100s Hand-Spun Warp/Weft  │ │
│ │  · Loom: Bengal Delta Traditional Pit    │ │
│ │  · Weight: 45 GSM Semi-Sheer             │ │
│ │                                          │
│ │  CONSTRUCTED PIECES IN COLLECTION:       │ │
│ │  ┌─────────────────────────────────────┐ │ │
│ │  │ Navy Slub Relaxed Suit · Ex. 01     │ │ │
│ │  │ [ INSPECT GARMENT (OVL-02) → ]      │ │ │
│ │  └─────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

### 15.2 Small Mobile (320px Viewport) — OVL-03 Compact Layout

```
┌──────────────────────────────────────┐
│ [TOP SCRIM: 8dvh]                    │
├──────────────────────────────────────┤
│  [ DRAG HANDLE ]      EX. 01   [ × ] │
├──────────────────────────────────────┤
│ ┌──────────────────────────────────┐ │
│ │ [MACRO PLATE: 1:1 SQUARE]        │ │
│ │                                  │ │
│ │ [ + 2.0x ]          [ - 1.0x ]   │ │
│ │ (44×44px hit areas)              │ │
│ └──────────────────────────────────┘ │
│  JAMDANI EXTRA-WEFT GAUZE            │
│  (Recoleta Regular 18px)             │
│                                      │
│  · 100% Rain-Fed Desi Cotton         │
│  · 100s Yarn Count · 45 GSM Sheer    │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │ [ VIEW CONSTRUCTED SUIT → ]      │ │
│ │ (44px Height · Full Width)       │ │
│ └──────────────────────────────────┘ │
└──────────────────────────────────────┘
```

### 15.3 Tablet Portrait (768px Viewport) — OVL-03 Centered Modal Sheet

```
┌────────────────────────────────────────────────────────────────────────┐
│ [BACKDROP SCRIM: rgba(28, 42, 57, 0.45) — TAP DISMISSES]               │
│                                                                        │
│            ┌──────────────────────────────────────────────┐            │
│            │ [TEXTILE DETAIL MODAL: 600px W × 85dvh H]    │            │
│            │  TEXTILE ARCHIVE · EXHIBIT 01         [ × ]  │            │
│            ├──────────────────────────────────────────────┤            │
│            │ ┌──────────────────────────────────────────┐ │            │
│            │ │ [HIGH-RES MACRO VIEWER: 600px × 360px]   │ │            │
│            │ │  [ 2.0x MACRO ZOOM ACTIVE ]              │ │            │
│            │ │  [ + 2.0x ZOOM ]        [ - 1.0x RESET ] │ │            │
│            │ └──────────────────────────────────────────┘ │            │
│            │                                              │            │
│            │ JAMDANI EXTRA-WEFT GAUZE                     │            │
│            │ (Recoleta Medium 26px / #2C241E)             │            │
│            │                                              │            │
│            │ TECHNICAL ARCHIVE SPECIFICATIONS:            │            │
│            │ · Fiber: 100% Indigenous Rain-Fed Cotton     │            │
│            │ · Yarn Count: 100s Warp & Weft               │            │
│            │ · Loom: Traditional Bengal Delta Pit-Loom    │            │
│            │ · Weight: 45 GSM Semi-Translucent Gauze      │            │
│            │                                              │            │
│            │ CONSTRUCTED COLLECTION GARMENTS:             │            │
│            │ ┌──────────────────────────────────────────┐ │            │
│            │ │ Navy Slub Relaxed Suit · Exhibit 01      │ │            │
│            │ │ [ OPEN GARMENT INSPECTION (OVL-02) → ]   │ │            │
│            │ └──────────────────────────────────────────┘ │            │
│            └──────────────────────────────────────────────┘            │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 16 — OVL-04 WIREFRAMES (SHOPPING BAG DRAWER)

### 16.1 Standard Mobile (375px Viewport) — 92dvh Bottom Sheet

```
┌──────────────────────────────────────────────┐
│ [TOP SCRIM: 8dvh]                            │
├──────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────┐ │
│ │  [ DRAG HANDLE ]                         │ │
│ │  YOUR INQUIRY BAG (1 ITEM)        [ × ]  │ │
│ ├──────────────────────────────────────────┤ │
│ │ [BAG ITEMS CONTAINER: SCROLLABLE]        │ │
│ │                                          │ │
│ │ ┌──────────────────────────────────────┐ │ │
│ │ │ [THUMB: 72×96] THE NAVY SLUB SUIT    │ │ │
│ │ │                Size: II (40R)        │ │ │
│ │ │                Qty: 1                │ │ │
│ │ │                ₹ 48,000 INR          │ │ │
│ │ │                                      │ │ │
│ │ │                [ × REMOVE ITEM ]     │ │ │
│ │ │                (Min 44×44px Target)  │ │ │
│ │ └──────────────────────────────────────┘ │ │
│ │                                          │ │
│ │  ──────────────────────────────────────  │ │
│ │  ESTIMATED TOTAL:        ₹ 48,000 INR    │ │
│ │  (Prices subject to bespoke inquiry)     │ │
│ │                                          │ │
│ ├──────────────────────────────────────────┤ │
│ │ [STICKY BOTTOM CTA: 64px]                │ │
│ │ ┌──────────────────────────────────────┐ │ │
│ │ │ [ PROCEED TO INQUIRY REVIEW → ]      │ │ │
│ │ │ (Navy #1C2A39 · 48px Height)         │ │ │
│ │ └──────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

### 16.2 Small Mobile (320px Viewport) — Empty Bag State

```
┌──────────────────────────────────────┐
│  YOUR INQUIRY BAG             [ × ]  │
├──────────────────────────────────────┤
│                                      │
│                                      │
│       [EMPTY BAG EMBLEM]             │
│                                      │
│       YOUR BAG IS EMPTY              │
│       (Recoleta Regular 18px)        │
│                                      │
│       Explore the collection to      │
│       select tailored garments       │
│       for bespoke consultation.      │
│       (Akzidenz 13px / Muted)        │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │ [ RETURN TO GALLERY → ]          │ │
│ │ (44px Height · Navy Fill)        │ │
│ └──────────────────────────────────┘ │
│                                      │
└──────────────────────────────────────┘
```

---

## 17 — OVL-05 WIREFRAMES (ORDER REVIEW)

### 17.1 Standard Mobile (375px Viewport) — Fullscreen Modal Sheet

```
┌──────────────────────────────────────────────┐
│ [TOP BAR: 54px — BORDER-B: 1px]              │
│  [ ← RETURN TO BAG ]                  [ × ]  │
├──────────────────────────────────────────────┤
│ [CONTENT SCROLL AREA]                        │
│                                              │
│  STEP 01 OF 03 · INQUIRY REVIEW              │
│  (Akzidenz Medium 11px · Caps · +0.12em)     │
│                                              │
│  CONFIRM SELECTION                           │
│  (Recoleta Regular 24px / #2C241E)           │
│                                              │
│  Review your selected pieces prior to        │
│  providing patron contact details.           │
│  (Akzidenz 13px / L: 1.5)                    │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │ IMMUTABLE SELECTION SNAPSHOT:            │ │
│ │ · 1× Navy Slub Relaxed Suit (Size II)    │ │
│ │   Tailored Desi Cotton · ₹ 48,000 INR    │ │
│ └──────────────────────────────────────────┘ │
│                                              │
│  ATELIER CONSULTATION ADVISORY:              │
│  Each MITTIKĀ garment is cut in limited,     │
│  numbered handloom runs. Submitting an       │
│  inquiry initiates a personal consultation   │
│  with our senior tailor. No payment or stock │
│  reservation is processed today.             │
│  (Akzidenz 13px / Linen Card Fill / #2C241E) │
│                                              │
├──────────────────────────────────────────────┤
│ [STICKY ACTION DOCK: 64px]                   │
│ ┌──────────────────────────────────────────┐ │
│ │ [ PROVIDE PATRON DETAILS → ]             │ │
│ │ (Navy #1C2A39 · 48px Height)             │ │
│ └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

---

## 18 — OVL-06 WIREFRAMES (CUSTOMER DETAILS & INQUIRY)

### 18.1 Standard Mobile (375px Viewport) — Fullscreen Form with Virtual Keyboard Offsets

```
┌──────────────────────────────────────────────┐
│ [TOP BAR: 54px]                              │
│  [ ← RETURN TO REVIEW ]               [ × ]  │
├──────────────────────────────────────────────┤
│ [FORM CONTAINER: AUTO SCROLLS ABOVE KEYBOARD]│
│                                              │
│  STEP 02 OF 03 · PATRON DOSSIER              │
│  PATRON DETAILS & INQUIRY                    │
│  (Recoleta Regular 22px / #2C241E)           │
│                                              │
│  FULL NAME *                                 │
│  ┌────────────────────────────────────────┐  │
│  │ Siddharth Roy                          │  │
│  └────────────────────────────────────────┘  │
│  (Input: 48px H · Border: 1px #2C241E)       │
│                                              │
│  EMAIL ADDRESS *                             │
│  ┌────────────────────────────────────────┐  │
│  │ s.roy@atelier.in                       │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  TELEPHONE NUMBER (OPTIONAL / INTERNATIONAL) │
│  ┌────────────────────────────────────────┐  │
│  │ +91 98200 12345                        │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  CONSULTATION NOTES / MEASUREMENTS           │
│  ┌────────────────────────────────────────┐  │
│  │ Seeking relaxed shoulder fit for       │  │
│  │ evening climate.                       │  │
│  └────────────────────────────────────────┘  │
│  (Textarea: 96px H · Soft limit 1000 ch)     │
│                                              │
│  [✓] I understand MITTIKĀ operates by slow   │
│      bespoke consultation and agree to the   │
│      privacy consultation policy. *          │
│      (Touch target: 44×44px checkbox)        │
│                                              │
├──────────────────────────────────────────────┤
│ [STICKY SUBMIT DOCK: 64px — Z:2]             │
│ ┌──────────────────────────────────────────┐ │
│ │ [ TRANSMIT INQUIRY → ]                   │ │
│ │ (Idempotency locked · 48px Height)       │ │
│ └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

---

## 19 — OVL-07 WIREFRAMES (INQUIRY CONFIRMATION)

### 19.1 Standard Mobile (375px Viewport) — The Editorial Receipt

```
┌──────────────────────────────────────────────┐
│ [TOP HUD: 54px — SOLID PAPER GROUND]         │
│  M I T T I K Ā · ATELIER CONFIRMATION        │
├──────────────────────────────────────────────┤
│ [RECEIPT CONTAINER: FULLSCREEN SCROLLABLE]   │
│                                              │
│       [CONFIRMATION EMBLEM: CLAY RED GLYPH]  │
│                                              │
│       INQUIRY ACCEPTED                       │
│       (Recoleta Medium 26px / #2C241E)       │
│                                              │
│       Thank you, Siddharth. Your inquiry has │
│       been recorded into our atelier ledger. │
│       (Akzidenz 14px / L: 1.5)               │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │ OFFICIAL REFERENCE IDENTIFIER:           │ │
│ │                                          │ │
│ │   MITTIKA-2026-X8491                     │ │
│ │   (Space Mono 16px · Bold · Navy)        │ │
│ │                                          │ │
│ │ [ 📋 TAP TO COPY REFERENCE ]             │ │
│ │ (44px Height · 1px Solid Border)         │ │
│ └──────────────────────────────────────────┘ │
│                                              │
│  ATELIER NEXT STEPS:                         │
│  1. Senior Tailor Review (within 24 hours).  │
│  2. Direct Consultation via Email.          │
│  3. Fitting & Yardage Reservation.           │
│                                              │
│  ──────────────────────────────────────────  │
│  Summary: 1 Piece · Desi Cotton Suit         │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │ [ RETURN TO CENTRAL GALLERY → ]          │ │
│ │ (Navy #1C2A39 Button · 48px Height)      │ │
│ └──────────────────────────────────────────┘ │
│                                              │
└──────────────────────────────────────────────┘
```

---

## 20 — TOUCH & GESTURE SPECIFICATION MATRIX

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       TOUCH & GESTURE SPECIFICATION                                    │
├───────────────┬──────────────────────────┬─────────────────────────────┬───────────────────────────────┤
│ Gesture       │ Target Surface           │ System Response             │ Boundary & Conflict Handling  │
├───────────────┼──────────────────────────┼─────────────────────────────┼───────────────────────────────┤
│ Vertical Drag │ Broadsheet / Drawer Body │ Native DOM scrolling        │ 100% native; no 3D orbit link │
│ Horizontal Drag│ Plinth Carousel Track   │ Steps to adjacent plinth    │ Clamped to 1 plinth per swipe │
│ Double Tap    │ Macro Texture Plate      │ Toggles 1.0x / 2.0x Zoom    │ `touch-action: pan-y` on btns │
│ Single Finger │ Macro Viewer Active      │ Pans high-res texture plate │ Clamped strictly to img edges │
│ Downward Drag │ Top Sheet Grab Handle    │ Dismisses sheet (>120px dy) │ Inert if scrolled down in doc │
│ Quick Tap     │ Button / Chip / Link     │ Executes action ($44\text{px}$) $8\text{px}$ minimum hit clearance│
└───────────────┴──────────────────────────┴─────────────────────────────┴───────────────────────────────┘
```

---

## 21 — BOTTOM-SHEET LIFECYCLE & CATEGORY MATRIX

To resolve usability conflicts between inspection peeks and commerce input flows, bottom sheets are governed by a **3-Category Lifecycle Model**:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                      BOTTOM-SHEET LIFECYCLE MATRIX                                     │
├────────────────────┬──────────────────────┬──────────────────────┬─────────────────────────────────────┤
│ Category           │ Applicable Overlays  │ Initial Launch State │ Supported Lifecycle Transitions     │
├────────────────────┼──────────────────────┼──────────────────────┼─────────────────────────────────────┤
│ **Type A: Peeks**  │ `OVL-02` PDP,        │ `50dvh` (Peek) or    │ `50dvh` $\rightarrow$ `92dvh` via   │
│                    │ `OVL-03` Textile     │ Direct `92dvh`       │ drag up; drag down to dismiss.      │
├────────────────────┼──────────────────────┼──────────────────────┼─────────────────────────────────────┤
│ **Type B: Cart**   │ `OVL-04` Bag Drawer  │ `92dvh` (Expanded)   │ Direct expanded; no `50dvh` state   │
│                    │                      │                      │ to prevent nested scroll traps.     │
├────────────────────┼──────────────────────┼──────────────────────┼─────────────────────────────────────┤
│ **Type C: Forms**  │ `OVL-05`, `OVL-06`,  │ `100dvh` (Fullscreen)│ Fullscreen dedicated modal sheet;   │
│                    │ `OVL-07`             │                      │ hardware/software back dismissal.   │
└────────────────────┴──────────────────────┴──────────────────────┴─────────────────────────────────────┘
```

### Granular Sheet Mechanics:
1. **Type A Contextual Inspection Sheets (`OVL-02`, `OVL-03`):**
   - *Compact Peek (`50dvh`):* Opens when user taps plinth in gallery; reveals primary drape, garment name, price, and Add-to-Bag trigger while retaining the upper $50\text{dvh}$ gallery view.
   - *Expanded Sheet (`92dvh`):* Dragging up or tapping *Details* smoothly expands to $92\text{dvh}$, exposing full weave lineage and size chips.
2. **Type B Cart Sheet (`OVL-04`):**
   - Opens directly at $92\text{dvh}$ with sticky bottom CTA dock ($64\text{px}$). Prohibits the $50\text{dvh}$ compact state, completely eliminating scroll contention between item cards and subtotal lines.
3. **Type C Fullscreen Sheets (`OVL-05`, `OVL-06`, `OVL-07`):**
   - Multi-step customer dossier and confirmation flows open at $100\text{dvh}$. When the mobile virtual keyboard expands, the form scroll container dynamically binds to `visualViewport` offsets to prevent input occlusion.

---

## 22 — MOBILE TYPOGRAPHIC ROLES & METRICS

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                    MOBILE TYPOGRAPHY SPECIFICATION TABLE                               │
├──────────────────┬──────────────────┬──────────┬─────────────┬─────────────┬─────────────┬─────────────┤
│ Role             │ Typeface         │ Weight   │ Mobile Size │ Line Height │ Tracking    │ Color Token │
├──────────────────┼──────────────────┼──────────┼─────────────┼─────────────┼─────────────┼─────────────┤
│ Display Hero     │ Recoleta         │ Regular  │ `32px`      │ `1.15`      │ `-0.02em`   │ `#2C241E`   │
│ Chapter Title H1 │ Recoleta         │ Regular  │ `24px`      │ `1.2`       │ `-0.015em`  │ `#2C241E`   │
│ Section Title H2 │ Recoleta         │ Medium   │ `18px`      │ `1.25`      │ `-0.01em`   │ `#2C241E`   │
│ Pull Quote       │ Recoleta         │ Italic   │ `18px`      │ `1.35`      │ `0`         │ `#2C241E`   │
│ Body Primary     │ Akzidenz-Grotesk │ Regular  │ `14px`      │ `1.6`       │ `0`         │ `#2C241E`   │
│ Body Secondary   │ Akzidenz-Grotesk │ Regular  │ `12px`      │ `1.5`       │ `+0.01em`   │ `rgba(.70)` │
│ Eyebrow Meta     │ Akzidenz-Grotesk │ Medium   │ `11px`      │ `1.3`       │ `+0.12em`   │ `rgba(.60)` │
│ Monospace Meta   │ Space Mono       │ Regular  │ `12px`      │ `1.4`       │ `0`         │ `#1C2A39`   │
└──────────────────┴──────────────────┴──────────┴─────────────┴─────────────┴─────────────┴─────────────┘
```

---

## 23 — MOBILE MOTION SYSTEM & DAMPING

- **Bottom Sheet Entry:** $280\text{ms}$ with `cubic-bezier(0.16, 1, 0.3, 1)` via GPU `transform: translateY`.
- **Carousel Plinth Snap:** $360\text{ms}$ dampened deceleration clamp.
- **Accordion Reference Expansion:** $240\text{ms}$ ease-out height expansion.
- **Reduced Motion:** If `prefers-reduced-motion` is detected, animations snap instantly ($0\text{ms}$ duration).

---

## 24 — MOBILE SPATIAL BEHAVIOR & CAMERA NODES

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   MOBILE CAMERA COORDINATE REFERENCE                                   │
├─────────────┬──────────────────────────┬─────────────────────────────┬─────────────────────────────────┤
│ Environment │ Static Camera Node       │ Field of View (Mobile FOV)  │ Visual Horizon Target           │
├─────────────┼──────────────────────────┼─────────────────────────────┼─────────────────────────────────┤
│ **ENV-01**  │ $(0.0, 1.6, 10.0)$       │ $55^\circ$ (Vertical Clamp) │ Central Portal Arch Lightwell   │
│ **ENV-02**  │ $(0.0, 1.6, 4.0)$        │ $50^\circ$ (Vertical Clamp) │ Active Colonnade Garment Plinth │
│ **ENV-03**  │ $(0.0, 1.6, 6.5)$        │ $52^\circ$ (Vertical Clamp) │ Rotunda Light Void & Plinth     │
│ **ENV-04**  │ $(0.0, 1.6, 8.0)$        │ $55^\circ$ (Vertical Clamp) │ Monolithic Plaster Courtyard    │
└─────────────┴──────────────────────────┴─────────────────────────────┴─────────────────────────────────┘
```

---

## 25 — MOBILE ACCESSIBILITY SPECIFICATION (WCAG 2.2 AA)

1. **Touch Targets:** All interactive triggers enforce $\ge 44\times 44\text{px}$.
2. **Accessible Landmarks:** `<header>`, `<main>`, `<aside aria-label="Cart">`, `<footer>`.
3. **Screen Reader Reading Order:** DOM order strictly reflects logical narrative hierarchy. 3D WebGL `<canvas>` elements are assigned `aria-hidden="true"` and `tabindex="-1"`.
4. **Color Contrast:** Warm Black (`#2C241E`) on Paper (`#FAFAFA`) = **14.58:1**; on Linen (`#E3DDD5`) = **11.29:1**. Both exceed WCAG AAA requirements.

---

## 26 — MOBILE PERFORMANCE ARCHITECTURE

- **Draw Calls:** Clamped to $< 18$ per frame on mobile WebGL contexts.
- **Polygon Budget:** $< 35,000$ triangles across all active mobile geometry.
- **Texture Delivery:** KTX2 Basis Universal compression; Level 0 blur data-URI $\rightarrow$ Level 1 1024px WebP $\rightarrow$ Level 2 2048px on-demand macro plate.
- **Demand Rendering:** Three.js render loop halts when camera is stationary (`invalidate()` model).

---

## 27 — FALLBACK WIREFRAME SPECIFICATION (EQUAL-CITIZEN FOLIO)

When WebGL2 is unsupported or context is dropped:
1. **Background Surface:** Solid Linen (`#E3DDD5`) non-gradient matte surface with subtle paper grain texture.
2. **Zero Feature Degradation:** 100% of garments, textiles, and narrative chapters remain fully navigable via native touch carousels and Swiss-grid broadsheets.
3. **Toast Notification:** Discreet message: *"Viewing in High-Fidelity Editorial Mode"*.

---

## 28 — RECOVERY & FAULT TOLERANCE SPECIFICATION

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   RECOVERY & FAULT TOLERANCE BEHAVIOR                                  │
├────────────────────┬──────────────────────────────────┬────────────────────────────────────────────────┤
│ Failure Scenario   │ Detection Mechanism              │ System Recovery Response                       │
├────────────────────┼──────────────────────────────────┼────────────────────────────────────────────────┤
│ WebGL Context Loss │ `webglcontextlost` event         │ Canvas unmounts; mounts Solid Linen #E3DDD5    │
│ Asset 404 Failure  │ Image onError handler            │ Displays #E3DDD5 card with caption & glyph     │
│ Form Disconnect    │ Network offline listener         │ Preserves form in sessionStorage; retry CTA    │
│ Double Tap on Form │ Touch event frequency monitor    │ Debounces tap; prevents duplicate submission   │
└────────────────────┴──────────────────────────────────┴────────────────────────────────────────────────┘
```

---

## 29 — CROSS-ENVIRONMENT CONSISTENCY MATRIX

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                      CROSS-ENVIRONMENT CONTINUITY                                      │
├──────────────┬──────────────────┬──────────────────┬──────────────────┬────────────────────────────────┤
│ Attribute    │ ENV-01           │ ENV-02           │ ENV-03           │ ENV-04                         │
├──────────────┼──────────────────┼──────────────────┼──────────────────┼────────────────────────────────┤
│ HUD Height   │ 60px Fixed Top   │ 60px Fixed Top   │ 60px Fixed Top   │ 60px Fixed Top                 │
│ Bottom Dock  │ 52px Entry CTA   │ 44px Plinth Dock │ 44px Plinth Dock │ 44px Chapter Dock              │
│ Background   │ 3D / Solid Linen │ 3D / Solid Linen │ 3D / Solid Linen │ 3D / Solid Linen               │
│ Cart Access  │ HUD [ Bag (n) ]  │ HUD [ Bag (n) ]  │ HUD [ Bag (n) ]  │ HUD [ Bag (n) ]                │
└──────────────┴──────────────────┴──────────────────┴──────────────────┴────────────────────────────────┘
```

---

## 30 — STRUCTURED EDGE-CASE MATRIX

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       STRUCTURED EDGE-CASE MATRIX                                      │
├────┬─────────────────────────────┬─────────────────────────────────────┬───────────────────────────────┤
│ ID │ Edge Condition              │ System Architectural Handling       │ Recovery / Fallback           │
├────┼─────────────────────────────┼─────────────────────────────────────┼───────────────────────────────┤
│ 01 │ 320px Screen Width          │ Fluid typography; Recoleta caps 24px│ Zero horizontal overflow      │
│ 02 │ 200% Text Scaling           │ Containers expand vertically        │ Inputs & buttons preserve 44px│
│ 03 │ Virtual Keyboard in OVL-06  │ `visualViewport` scrolls active input| Sticky CTA moves above keys   │
│ 04 │ Notched Screen (iPhone X+)  │ Respects `env(safe-area-inset-*)`   │ 16px padding added to docks   │
│ 05 │ Browser Back with Open Sheet│ Popstate dismisses sheet cleanly    │ Does not navigate away        │
│ 06 │ Empty Cart State            │ Serene holding note in OVL-04       │ [ RETURN TO GALLERY ] CTA     │
│ 07 │ Rapid Plinth Fling          │ Clamps transition to 1 node         │ Camera settles smoothly       │
│ 08 │ Context Loss during Form    │ Form state completely unaffected    │ Background quietly falls back │
│ 09 │ Landscape Mobile (<500px H) │ Mini HUD (40px); sheet 100dvh       │ Side-docked CTA preserves view│
│ 10 │ 404 on Macro Texture Plate  │ Renders #E3DDD5 card with glyph     │ Text reflow prevented         │
└────┴─────────────────────────────┴─────────────────────────────────────┴───────────────────────────────┘
```

---

## 31 — TESTING OBLIGATION MANAGEMENT & PROPOSALS

### Preservation of Inherited Testing Register:
All **37 cumulative deferred testing obligations** inherited from Steps 07–12 are **100% preserved and open**.

### Proposed New Wireframe-Level Testing Obligations:
Building upon Step 13A proposals, seven specialized obligations are formalized for future laboratory testing:
1. `TEST-MOB-01`: Dynamic `dvh` & Virtual Keyboard Input Shift (`OVL-06`) (Mobile Device Lab)
2. `TEST-MOB-02`: Touch Carousel Snap Physics in `ENV-02` and `ENV-03` (Mobile Device Lab)
3. `TEST-MOB-03`: Mobile VoiceOver/TalkBack Linear DOM Flow & Landmark Tree (Assistive Tech Lab)
4. `TEST-MOB-04`: Thermal Throttling & Battery Profiling on Mobile Runtimes (Performance Lab)
5. `TEST-MOB-05`: Small Mobile ($320\text{px}$) Fluid Text Reflow (Production QA Sandbox)
6. `TEST-MOB-06`: Macro Zoom Explicit Accessible Controls & Clamped Pan Bounds Verification (`OVL-03`) (Assistive Tech / Device Lab)
7. `TEST-MOB-07`: Mobile Landscape ($< 500\text{px}$ height) Bottom-Sheet Usability & Input Visibility (Mobile Device Lab)

*Total Master Register with Proposed Additions: 37 Inherited + 7 Proposed = 44 Obligations.*

---

## 32 — ARCHITECTURAL DECISIONS

The five core decisions from Step 13A (`AD-MOB-01` through `AD-MOB-05`) are formally reaffirmed and operationalized in this document.

---

## 33 — DEFERRED DECISIONS

1. **Touch Velocity Constants:** Exact pixel velocity friction curves for macro zooming deferred to Stage 12/13 development.
2. **Legacy Browser `dvh` Polyfills:** PostCSS dynamic viewport fallback strategy deferred to Stage 04 engineering setup.

---

## 34 — DEPENDENCIES

1. Delivery of authenticated 1:1 and 4:5 vertical photographic crops for all garments and textiles.
2. Setup of the Mobile Hardware & Device Lab testing suite for Stage 14 verification.

---

## 35 — IMPLEMENTATION RECOMMENDATIONS

1. **CSS Architecture:** Implement mobile bottom sheets using CSS hardware-accelerated transforms (`translateY`) with `will-change: transform`.
2. **Canvas Decoupling:** In React Three Fiber, bind render loop to demand-driven invalidation (`frameloop="demand"`).

---

## 36 — STEP 13B COMPLETION & GOVERNANCE SIGN-OFF

This deliverable concludes **Stage 03 / Task 03 / Step 13B (Detailed Mobile Wireframe Specification)**.
- **Zero Production Code Authored:** No React, TypeScript, or CSS authored.
- **Zero Binary Assets Generated:** No binary 3D models or images generated.
- **Governance Immutability:** `docs/PROJECT_PROGRESS.md`, `docs/PROJECT_MASTER_PLAN.md`, and `docs/DECISION_LOG.md` remain unmodified pending formal Step 13C audit.

---
*End of Wireframe Specification: `docs/WIREFRAME_MOBILE_EXPERIENCE.md`*
