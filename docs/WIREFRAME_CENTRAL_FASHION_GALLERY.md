# MITTIKĀ — WIREFRAME: CENTRAL FASHION GALLERY (`ENV-02`)
**Document ID:** `/docs/WIREFRAME_CENTRAL_FASHION_GALLERY.md`  
**Stage:** Stage 03 — UI/UX Design (Task 03 — Step 3 — Final Correction)  
**Status:** Authoritative Structural Wireframe & Spatial Composition (Under Review)  
**Last Updated:** 2026-11-22  

---

## 1. Executive Summary & Spatial Purpose

The **Central Fashion Gallery (`ENV-02`)** is the primary spatial environment for garment discovery in MITTIKĀ.

### Core Experiential Objectives:
- **Architectural Colonnade as Stage:** A monumental, sunlit hall constructed of raw linen lime-plaster (`#E3DDD5`) and monolithic stone pedestals. Architecture establishes quietness, proportion, and natural illumination; garments remain the focal heroes.
- **Direct Spatial Discovery (Primary Conceptual Model):** Discovery is rooted in exploring an architectural space. Visitors encounter garments staged on freestanding plinths in physical depth and select visible plinths directly in 3D space, rather than cycling through an arbitrary 2D product carousel placed inside a 3D canvas.
- **Garment-First Hierarchy:** Garments are elevated on architectural plinths with generous physical separation, allowing each piece to be perceived as an individual work of textile craft without visual overlap.
- **Processional Circulation:** A central processional axis draws the eye from the entrance threshold toward a sunlit rear portal revealing the Textile Pavilion (`ENV-03`), creating intuitive depth and orientation.
- **Collection Scalability:** A modular colonnade framework scales gracefully to accommodate the actual verified collection count (from small 3-exhibit capsules to 8+ garment releases) without compromising spatial proportions or requiring architectural redesign.
- **Immediate Non-Spatial Commerce Access:** While garment inspection can be initiated directly from any plinth, the Persistent HUD maintains a permanent 1-click bypass to the **Editorial Index (`VIEW-01`)** at all times for immediate, high-density catalog shopping.

---

## 2. Desktop Spatial Composition Wireframe (1024px – 1440px+)

### Primary Gallery Vista (Central Architectural Overview)
```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [PERSISTENT HUD: FIXED TOP (72px) — Z-INDEX: 50 — TRANSPARENT OVER 3D WITH TOP SCRIM]                                  │
│  ❖ GALLERY ▾                                        M I T T I K Ā                                  SPATIAL|INDEX  🔇 BAG(0)│
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                                        │
│  ◄── WEST COLONNADE BAYS ──►                   ◄── CENTRAL PROCESSIONAL AXIS ──►                ◄── EAST COLONNADE BAYS ──►│
│  (Recessed display alcoves                      (Sunlit central gallery aisle                    (Recessed display alcoves │
│   in architectural depth)                        with natural overhead skylight)                  in architectural depth)  │
│                                                                                                                        │
│                                                ┌─────────────────────────────┐                                         │
│                                                │ [PRIMARY ARRIVAL NODE 01]   │                                         │
│                                                │                             │                                         │
│                                                │   Hero garment displayed    │                                         │
│                                                │   on monolithic stone plinth│                                         │
│                                                │   (Framed at eye level)     │                                         │
│                                                │                             │                                         │
│                                                │   ┌─────────────────────┐   │                                         │
│                                                │   │ [INSPECT GARMENT ⊕] │   │  (Permanent Touch Trigger — 44×44px hit)│
│                                                │   └─────────────────────┘   │                                         │
│                                                └─────────────────────────────┘                                         │
│                                                                                                                        │
│   ┌─────────────────────────┐                                                                 ┌───────────────────────┐│
│   │ [SECONDARY BAY: WEST]   │                                                                 │ [SECONDARY BAY: EAST] ││
│   │ Exhibit Node 02         │                                                                 │ Exhibit Node 03       ││
│   │ (Direct click in 3D)    │                                                                 │ (Direct click in 3D)  ││
│   │ [Inspect ⊕]             │                                                                 │ [Inspect ⊕]           ││
│   └─────────────────────────┘                                                                 └───────────────────────┘│
│                                                                                                                        │
│                                                ┌─────────────────────────────┐                                         │
│                                                │ [REAR PORTAL APERTURE]      │                                         │
│                                                │ Distant daylight & textiles │                                         │
│                                                │ indicating Textile Pavilion │                                         │
│                                                │ (Direct portal to ENV-03)   │                                         │
│                                                └─────────────────────────────┘                                         │
│                                                                                                                        │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│ [BOTTOM MARGIN: 48px — FLOOR PLANE: Continuous honed stone floor reflecting diagonal natural sunbeams]                 │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Architectural Layout, Circulation & Scalability

### A. Architectural Floorplan (Processional Colonnade):
The gallery is organized as a rhythmic, modular colonnade aligned along a central processional axis:

```
TOP-DOWN SPATIAL SCHEMATIC:
[ENV-01: Entrance Threshold]
            │ (Camera Glides Forward through Doorway)
            ▼
┌────────────────────────────────────────────────────────┐
│               CENTRAL FASHION GALLERY (ENV-02)         │
│                                                        │
│               [EXHIBIT NODE 01: HERO ARRIVAL]          │
│               (Primary Arrival Focal Plinth)           │
│                         /        \                     │
│                        /          \                    │
│      [EXHIBIT NODE 02]              [EXHIBIT NODE 03]  │
│      (West Colonnade Bay)           (East Colonnade Bay)│
│                        \          /                    │
│                         \        /                     │
│      [EXHIBIT NODE 05]              [EXHIBIT NODE 04]  │
│      (Deep West Bay)                (Deep East Bay)    │
│                         \        /                     │
│                          ▼      ▼                      │
│            [REAR ARCHITECTURAL PASSAGEWAY]             │
│            (Direct Portal to Textile Pavilion ENV-03)  │
└────────────────────────────────────────────────────────┘
```

### B. Display Hierarchy & Circulation Zones:
1. **Primary Display Zone (Hero Arrival Node):**
   - Positioned directly on the central processional axis immediately facing the visitor upon arrival from `ENV-01`.
   - Illuminated by dramatic natural overhead light, establishing an immediate focal destination.
2. **Secondary Discovery Zones (Flanking Colonnade Bays):**
   - Paired display alcoves recessed rhythmically along the east and west colonnade walls.
   - Set back from the central processional axis to allow intimate individual contemplation without visual competition.
3. **Tertiary / Deep Bays & Rear Architectural Passage:**
   - Deeper colonnade bays extending along the axis to support collection depth.
   - At the terminus of the hall, an open portal reveals soft diffused light and hanging textile swatches, establishing a visual threshold to the **Textile Pavilion (`ENV-03`)**.

### C. Collection Scalability Architecture & Illustrative Placeholders:
The architectural colonnade is designed as an **elastic modular framework**, intentionally uncoupled from a rigid five-product constraint:
- **Illustrative Placeholders:** Exhibit Nodes 01 through 05 depicted in this wireframe are strictly **illustrative placeholders** used to demonstrate spatial rhythm, bilateral balance, natural light focal points, and eye-level framing. They do **not** constitute a fixed collection requirement or arbitrary product quota.
- **Accommodating Verified Collection Counts:** The rhythmic bay structure dynamically accommodates the actual verified collection count once formally established. For a compact 3-piece capsule, the gallery focuses on the central arrival plinth and two primary flanking bays; for larger seasonal releases (6 to 8+ garments), additional modular colonnade bays extend along the processional axis without altering architectural proportions, lighting logic, or spatial circulation.

---

## 4. Garment Display Structure, Inventory Status & Asset Verification

### A. Source Asset Audit & Verification Status:
Direct physical inspection of the workspace repository (`D:\Portfolio projects\Mittika\WEBSITE`) has verified the presence of source visual assets, classified into distinct tiers to maintain rigorous factual fidelity:

| Asset Classification | Inspected Assets in Project Repository | Verification Status & Constraints |
|---|---|---|
| **Existing Visual Assets** | • **Garment & Detail Renders (`/3D VIEWS`):** 14 verified PNG files (front/back/detail views of Handloom Indigo Mandarin-Collar Shirt, Navy Woven Shirts, Indigo Slub Suit, Navy Tweed Suit, Burgundy Three-Piece Suit, Red Matka Silk Suit, and Crimson Textured Tailored Suit).<br>• **Editorial Model Portraits (`/3 MODELS`):** 3 verified PNG portraits (Navy/Linen, Indigo Woven Dress, Textured Ivory Kurta).<br>• **Material & Craft Imagery (`/MATERIALS`):** 5 verified PNG files (Jamdani weave, Kantha embroidery, Yarn dyeing).<br>• **Spatial Video (`/VIDEO`):** 9 verified MP4 cinematic motion sequences. | **Directly verified on disk.** These visual assets serve strictly as visual texture, silhouette, and material reference for 3D modeling and visual rendering. |
| **Illustrative Display Placeholders** | Spatial plinths structured in this wireframe (`Exhibit Node 01` through `Exhibit Node 05`). | **Illustrative wireframe representations only.** Used to establish physical proportions, eye-level framing, spatial clearance, and camera paths. Not a fixed product count. |
| **Verified Commercial Product Inventory** | Currently **NONE**. | **No finalized commercial product catalogue exists.** There is no confirmed commercial SKU list, no confirmed product catalogue, no finalized size system, and no approved price list. |
| **Unconfirmed Commercial Data** | Sizing systems (e.g. assumed XS–XL), commercial currency pricing, artisan biographies, fabrication percentages, and product care codes. | **Strictly unconfirmed.** Must NOT be assumed, fabricated, or hardcoded into wireframes or specifications. |

### B. Retention of Neutral Exhibit Identifiers:
To ensure wireframe validity prior to commercial catalogue finalization, all gallery display nodes retain neutral, qualified exhibit identifiers:
- *Exhibit Node 01:* `[Illustrative Placeholder: Hero Arrival Plinth — Exhibit Node 01]`
- *Exhibit Node 02:* `[Illustrative Placeholder: West Colonnade Bay — Exhibit Node 02]`
- *Exhibit Node 03:* `[Illustrative Placeholder: East Colonnade Bay — Exhibit Node 03]`
- *Exhibit Node 04:* `[Illustrative Placeholder: Deep East Bay — Exhibit Node 04]`
- *Exhibit Node 05:* `[Illustrative Placeholder: Deep West Bay — Exhibit Node 05]`

When commercial product inventory is formally verified, these placeholders will be populated with verified titles and commercial metadata without altering the underlying spatial architecture.

### C. Plinth Architecture & Visual Separation:
- Each garment is presented on a freestanding monolithic plinth finished in neutral raw lime-plaster (`#E3DDD5`).
- Pedestals elevate garments to natural eye-level viewing.
- Generous physical clearance separates each plinth, ensuring each piece is contemplated in isolation without visual clutter.

### D. Permanent Inspectable Affordances (Zero Hover Reliance):
- Every active display plinth incorporates a permanent, non-hover-dependent interface trigger:
  - **Exhibit Label:** A quiet plinth label indicating the exhibit series in `font-meta-label` (`12px Akzidenz Medium`, uppercase tracking).
  - **Inspection Button:** An explicit, high-contrast action pill: `[ Inspect Garment ⊕ ]` with a minimum **`44×44px`** interactive touch target.
  - **Zero Hover Reliance:** The label and trigger are **always visible**; essential affordances never depend on cursor hover.

---

## 5. Spatial Navigation & Discovery Model

### A. Primary Discovery Interaction: Direct Spatial Selection
The MITTIKĀ gallery is conceptually an architectural space, not an e-commerce slideshow:
- **Direct Spatial Interaction:** The primary way visitors discover garments is by looking into the open colonnade and **directly clicking or tapping any visible garment plinth in 3D space** (`INT-04`).
- **Camera Glide:** Selecting an exhibit plinth initiates a calm, controlled camera glide along a level horizon that frames that specific plinth at natural eye level for focused contemplation.
- **Natural Spatial Exploration:** Visitors can move non-linearly across the space—from the arrival plinth directly to a deep west bay—preserving the immersive feeling of walking through a physical haute-couture gallery.

### B. Semantic Keyboard Navigation & Non-Pointer Discovery:
The gallery does not require artificial on-screen stepper or traversal buttons. Keyboard accessibility is fully achieved through a standard, predictable semantic DOM sequence in accordance with approved architecture (`SCREEN_INTERACTION_INVENTORY.md` §9):
- **Predictable DOM Structure:** Each inspectable exhibit plinth is represented in the logical DOM sequence within the `<main role="main" aria-label="Central Fashion Gallery">` landmark container.
- **Zero 3D Pointer Targeting Dependency:** Focus does not depend on mouse aiming, hovering, or raycasting in 3D canvas space. Keyboard users navigate sequentially between exhibit plinths using standard `Tab` / `Shift+Tab`.
- **Keyboard Activation:** When an exhibit plinth receives focus, it displays a high-contrast focus indicator (`2px solid #1C2A39` with a `2px` offset). Pressing `Enter` or `Space` activates the focused exhibit, smoothly framing the garment at eye level and opening the inspection flow.
- **Approved Non-Spatial Alternative:** For users who prefer or require a structured, non-spatial 2D catalog layout, the **Editorial Index (`VIEW-01`)** remains permanently available via the 1-click HUD toggle.

### C. Persistent HUD Anchors & Navigation Recovery:
The Persistent HUD (`OVL-01`) acts as a permanent orientation anchor:
- **Navigational Recovery (Non-Destructive Wordmark):** Clicking the **`MITTIKĀ` wordmark** at any time smoothly glides the camera back to the Primary Gallery Vista (arrival overview), restoring broad orientation without resetting shopping bag contents, selected variants, or user state.
- **Direct Environmental Navigation (Wayfinder):** The **Wayfinder (`❖ GALLERY ▾`)** allows immediate 1-click jumps to any environment (`01 Entrance`, `02 Gallery`, `03 Textile Pavilion`, `04 Brand Story`).
- **Immediate Catalog Bypass (Editorial Switch):** Tapping `[Index]` in the HUD switches instantly to the **Editorial Index (`VIEW-01`)**, providing a 2D responsive catalog lookbook for visitors who prefer standard e-commerce grid shopping.

### D. Inspection Initiation (Strict Scope Boundary Compliance):
- Selecting an active plinth or tapping `[ Inspect Garment ⊕ ]` **initiates the garment inspection interaction defined in Step 4 and Step 5**.
- *Strict Scope Boundary:* Detailed drawer specifications, PDP layouts, variant pickers, cart mechanics, and inquiry workflows belong to subsequent steps and are strictly excluded from this spatial wireframe.

---

## 6. Desktop, Tablet & Mobile Viewport Matrix

| Viewport Tier | Spatial Framing & Layout Adaptation | Display Visibility | Primary Interaction Model | Accessible Traversal & Navigation Controls |
|---|---|---|---|---|
| **Large Desktop (`1440px+`)** | Full wide architectural colonnade. Primary arrival node centered; flanking bays visible in perspective depth. | Arrival plinth prominent; flanking alcoves visible in architectural depth. | Direct 3D plinth selection via mouse pointer. | Semantic DOM Tab sequence (`Tab` / `Shift+Tab`, `Enter`) + HUD Wayfinder. |
| **Standard Desktop (`1024–1439px`)** | Balanced architectural framing. Central aisle and colonnade bays comfortably framed. | Primary arrival plinth dominant; secondary bays visible in depth. | Direct 3D plinth selection via mouse pointer. | Semantic DOM Tab sequence (`Tab` / `Shift+Tab`, `Enter`) + HUD Wayfinder. |
| **Tablet (`768–1023px`)** | Tighter horizontal framing (4:3 / 16:10). Central aisle dominates; alcoves slightly cropped. | Primary plinth prominent; flanking exhibits visible in depth. | Direct touch tap on plinth in 3D canvas. | Semantic DOM Tab sequence + HUD Wayfinder. |
| **Mobile (`320–767px`)** | Intimate portrait framing. Single active exhibit node framed at eye level. | Active exhibit node dominant; adjacent nodes hinted in peripheral depth. | **Horizontal Spatial Carousel** (horizontal touch swipe `INT-15`) + direct plinth tap. | 1-tap Editorial Index toggle in bottom dock + HUD Wayfinder sheet. |

---

## 7. Mobile Spatial Experience (Consistent with Approved HUD & Blueprint)

### Mobile Spatial Wireframe: Central Gallery (320px – 767px)
```
┌─────────────────────────────────────────────────────────────────────────┐
│ [TOP HUD REGION: 60px — FIXED TOP — Z-INDEX: 50 — TRANSPARENT OVER 3D]  │
│  ☰ GALLERY                  M I T T I K Ā                       BAG (0) │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│                           [ACTIVE EXHIBIT NODE]                         │
│                                                                         │
│                         ┌─────────────────────────┐                     │
│                         │                         │                     │
│                         │   Garment Exhibit Node  │                     │
│                         │   on monolithic plinth  │                     │
│                         │                         │                     │
│                         │   (Framed at eye level) │                     │
│                         │                         │                     │
│                         └─────────────────────────┘                     │
│                                                                         │
│                         EXHIBIT SERIES TITLE                            │
│                         (font-title-h3 20px Recoleta)                   │
│                                                                         │
│                         ┌─────────────────────────┐                     │
│                         │  [ INSPECT GARMENT ⊕ ]  │ (48px primary CTA)  │
│                         └─────────────────────────┘                     │
│                                                                         │
│                     ◄─ Swipe horizontally to explore ─►                 │
│                     (Natural touch gesture INT-15)                      │
│                                                                         │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ [BOTTOM REGION: PERSISTENT CONTROL DOCK — FIXED BOTTOM (48px) — Z: 50]  │
│ ┌───────────────────────────────────────────────┬─────────────────────┐ │
│ │              [ SPATIAL VIEW  |  EDITORIAL ]   │          🔇         │ │
│ └───────────────────────────────────────────────┴─────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### Mobile Architectural Reconciliation:
1. **Reconciliation with Approved Persistent HUD System:**
   - **Unified Architecture:** The mobile interface maintains the approved single HUD system responsively rearranged across two regions:
     - *Top Bar (`60px`):* Wayfinder trigger (`☰ GALLERY`), centered `MITTIKĀ` wordmark, and `BAG (0)`.
     - *Bottom Dock (`48px`):* Centered `[ SPATIAL | EDITORIAL ]` mode switcher and right-aligned audio toggle (`🔇`).
   - **Overlay Isolation:** When any contextual overlay (PDP bottom sheet or Wayfinder menu) opens (`Z-Index: 60`), the bottom control dock is automatically masked behind the dark backdrop scrim (`Z-Index: 40`), preventing button competition.
2. **Underlying Mobile Spatial Model (Horizontal Spatial Carousel):**
   - In accordance with `EXPERIENCE_BLUEPRINT.md` §10 and `SCREEN_INTERACTION_INVENTORY.md` §8 (`INT-15`), the mobile spatial model is a **simplified horizontal spatial carousel**.
   - Swiping horizontally left or right across the spatial canvas smoothly glides the camera between exhibit plinths along the processional colonnade.
3. **Removal of Redundant Stepper Controls:**
   - Visual `[◄ PREV]` and `[NEXT ►]` stepper buttons have been **removed from the mobile spatial layout**.
   - **Justification for Removal:** On a compact mobile screen (`375px` width), floating stepper buttons create visual clutter between the 60px top HUD and 48px bottom dock, duplicate the approved native horizontal swipe gesture (`INT-15`), and reduce the monumental feeling of the architectural gallery into a cramped button interface.
4. **Accessible Non-Gesture Alternative (WCAG 2.5.1 Compliance):**
   - For visitors with motor impairments who cannot perform path-based swipe gestures, the mobile interface provides two immediate single-tap alternatives:
     - **1-Tap Editorial Index Toggle:** The persistent bottom dock features the `[ EDITORIAL ]` toggle, instantly switching to the 2D responsive feed (`VIEW-01`) where all garments are accessible via standard vertical scrolling and single taps.
     - **Wayfinder Menu:** The top HUD Wayfinder (`☰ GALLERY`) opens a full-screen sheet with direct single-tap jumps across all environments.
5. **Ergonomic Touch Targets:**
   - The primary inspection trigger `[ INSPECT GARMENT ⊕ ]` has a generous `48px` height with full-width thumb ergonomics.
   - All interactive controls in both top and bottom HUD bars maintain strict `>= 44×44px` touch targets.
6. **Zero Disorientation:**
   - Gyroscope camera tracking and device tilt parallax are completely disabled on mobile, ensuring stable framing while walking or handling the device.

---

## 8. Orientation, Recovery & Accessibility (WCAG 2.2 Level AA)

### A. Navigational Recovery:
- **Broad Orientation Recovery:** Clicking the `MITTIKĀ` wordmark smoothly returns the camera to the Primary Central Gallery Vista (arrival overview), re-establishing spatial orientation without clearing cart contents or variant selections.
- **Environmental Jumps:** The Wayfinder dropdown/sheet provides direct navigation back to `01 Entrance Threshold` (`ENV-01`), forward to `03 Textile Pavilion` (`ENV-03`), or to `04 Brand Story` (`ENV-04`).
- **Textile Pavilion Access:** Visitors can reach `ENV-03` either by navigating to the rear of the colonnade and selecting the sunlit rear portal in 3D space, or via the Wayfinder menu.

### B. Accessibility Focus Order & Semantic Integration:
To maintain architectural integrity without redefining the approved persistent HUD focus sequence, focus behavior is strictly partitioned:
1. **Global HUD Sequence (Unchanged):** Follows the approved sequence documented in `/docs/WIREFRAME_HUD_GLOBAL_NAVIGATION.md` §6:
   ```
   [1. Wayfinder Trigger] ──► [2. MITTIKĀ Wordmark] ──► [3. Bag Trigger] ──► [4. Mode Switcher] ──► [5. Audio Toggle]
   ```
2. **Gallery Spatial Landmark Sequence (`<main>`):** Focus then enters the gallery landmark container, traversing the registered exhibit plinths in a logical, predictable sequence:
   ```
   [Exhibit Node 01 Plinth / Inspect Trigger] ──► [Exhibit Node 02 Plinth / Inspect Trigger] ──► [Exhibit Node 03 Plinth / Inspect Trigger] ──► ...
   ```
   - **Semantic DOM Elements:** Each inspectable exhibit plinth is represented by an accessible button (`<button class="gallery-plinth-node" aria-label="Exhibit Node 1: Hero Arrival Plinth — Press Enter to inspect">`).
   - **Keyboard Traversal:** Pressing `Tab` advances sequentially to the next exhibit plinth; `Shift+Tab` reverses to the previous plinth.
   - **Keyboard Activation:** Pressing `Enter` or `Space` activates the focused plinth, framing the garment at eye level and initiating the inspection flow.
   - **No Pointer Dependency:** Focus is purely DOM-driven and never requires 3D pointer aiming or canvas raycasting.
3. **High-Contrast Focus Indicators:** All focused elements exhibit a high-contrast `2px solid #1C2A39` focus ring with a `2px` offset.

### C. Reduced Motion Specification (Wireframe-Level):
- **Bypass of Camera Motion:** When `prefers-reduced-motion: reduce` is active:
  - All 3D camera pan, tilt, dolly, and glide animations between exhibit nodes are completely disabled.
  - Cursor-driven parallax and subtle ambient sway are disabled.
  - Selecting an exhibit plinth or navigating between exhibits transitions the viewport without camera travel across the 3D space.
- **Vestibular Protection:** Reduced-motion visitors are never subjected to forced spatial movement or simulated physical travel.
- **Implementation Independence:** The specific alternative transition mechanism (e.g. non-motion instantaneous cut or calm non-spatial crossfade) and its precise technical duration are deferred to implementation-stage engineering.

### D. Screen Reader Announcements:
- Navigating focus between exhibit plinths updates an accessible polite live region (`aria-live="polite"`):
  - Example: *"Now viewing Exhibit Node 1: Hero Arrival Plinth. Press Enter to inspect garment."*

### E. WebGL Fallback Architecture:
- If WebGL initialization fails or is unsupported by the client device, the 3D gallery is automatically bypassed in favor of the **Editorial Index (`VIEW-01`)**.
- The fallback presents the complete collection within a semantic HTML structure (`<main>`, `<section>`, `<article>`), high-contrast typography, and accessible product cards with zero loss of commerce functionality.

---

*This final revision establishes the authoritative structural wireframe, spatial composition, scalable circulation mapping, neutral exhibit hierarchy, and accessible interaction model for the MITTIKĀ Central Fashion Gallery (`ENV-02`).*
