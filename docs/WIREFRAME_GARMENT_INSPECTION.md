# MITTIKĀ — WIREFRAME: GARMENT INSPECTION INTERACTION
**Document ID:** `/docs/WIREFRAME_GARMENT_INSPECTION.md`  
**Stage:** Stage 03 — UI/UX Design (Task 03 — Step 4)  
**Status:** Authoritative Structural Wireframe & Spatial Specification (REVISED — AWAITING FORMAL REVIEW)  
**Last Updated:** 2026-11-22  

---

## 1. Executive Summary & Spatial Purpose

The **Garment Inspection Interaction** defines the dedicated spatial encounter between selecting an individual garment exhibit within the Central Fashion Gallery (`ENV-02`) and entering an intimate moment of textile and tailoring contemplation.

### Core Experiential Objectives:
- **Contemplation Over Transaction:** The garment is encountered as a physical work of craft and tailoring on an architectural plinth, rather than a SKU popped open in an e-commerce catalog overlay.
- **Continuous Architectural Reality:** The visitor remains grounded within the MITTIKĀ gallery colonnade. The transition represents physically stepping forward to stand directly before an individual pedestal.
- **Architectural Restraint:** Rejects commercial pop-up patterns, dark vignettes, artificial spotlight cones, and floating UI widgets. Architecture remains the quiet stage; the textile remains the focal protagonist.
- **Strict Scope Boundary:** This wireframe establishes **only** the spatial layout, camera framing, architectural illumination, interaction states, and exit mechanics. The Product Detail Drawer, size selectors, variant chips, and cart interactions belong strictly to **Step 5** and are intentionally excluded.

---

## 2. Desktop Spatial Composition Wireframe (1024px – 1440px+)

### Primary Garment Inspection Vista
```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [PERSISTENT HUD: FIXED TOP (72px) — Z-INDEX: 50 — TRANSPARENT OVER 3D WITH TOP SCRIM]                                  │
│  ❖ GALLERY ▾                                        M I T T I K Ā                                  SPATIAL|INDEX  🔇 BAG(0)│
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                                        │
│  [◄ RETURN TO GALLERY]                                                                                                 │
│  (Primary explicit exit control — min 44×44px hit — font-meta-label 12px Akzidenz Medium)                             │
│                                                                                                                        │
│  ░░ DISMISSIBLE ARCHITECTURAL BACKGROUND ░░                                       ░░ DISMISSIBLE ARCHITECTURAL BG ░░   │
│  (Designated lime-plaster wall region                                             (Designated lime-plaster wall region │
│   for secondary background dismissal)                                              for secondary background dismissal) │
│                                                ┌─────────────────────────────┐                                         │
│                                                │                             │                                         │
│                                                │    GARMENT CONTEMPLATION    │                                         │
│                                                │    FRAME (3/4 PERSPECTIVE)  │                                         │
│                                                │                             │                                         │
│                                                │    Balanced eye-level scale │                                         │
│                                                │    Full silhouette & drape  │                                         │
│                                                │    Natural daylight down-   │                                         │
│                                                │    pour from skylight       │                                         │
│                                                │                             │                                         │
│                                                │    (Interacting with garment│                                         │
│                                                │     does NOT dismiss view)  │                                         │
│                                                │                             │                                         │
│                                                └─────────────────────────────┘                                         │
│                                                ═══════════════════════════════                                         │
│                                                [MONOLITHIC LIME-PLASTER PLINTH]                                        │
│                                                (Illustrative reference plinth)                                         │
│                                                                                                                        │
│ ░░ DISMISSIBLE ARCHITECTURAL BACKGROUND ░░                                        ░░ DISMISSIBLE ARCHITECTURAL BG ░░   │
│ (Designated bare stone floor region for secondary dismissal)                      (Designated floor region for exit)   │
│                                                                                                                        │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│ [BOTTOM MARGIN: 48px — HONED STONE FLOOR PLANE — NATURAL COLONNADE DAYLIGHT MAINTAINED IN ARCHITECTURAL DEPTH]         │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Garment-to-Architecture Hierarchy & Visual Weight

The visual hierarchy is structured to elevate craft while maintaining architectural calm:

1. **The Active Garment (Primary Focal Protagonist — Tier 1):**
   - Positioned in three-quarter perspective along a level horizon (0° roll, 0° tilt), allowing the visitor to observe both the front tailored construction and the silhouette drape.
   - Illuminated by natural overhead skylight downpour, accentuating handloom weave slubs, yarn irregularities, and fabric texture.
   - Sizing and framing adapt responsively, prioritizing complete visibility of the garment silhouette and craft construction.
2. **The Monolithic Pedestal (Architectural Grounding — Tier 2):**
   - Freestanding plinth finished in neutral lime-plaster (`#E3DDD5`).
   - Anchors the garment in physical space and establishes eye-level elevation above the floor plane.
   - Stated dimensions in this document are responsive wireframe reference values rather than rigid CAD constraints.
3. **The Architectural Setting (Quiet Stage — Tier 3):**
   - Solid, authentic lime-plaster walls (`#E3DDD5`) and honed stone flooring.
   - Adjacent colonnade columns and the rear pavilion aperture remain visible in peripheral depth, ensuring the room remains completely recognizable.
4. **Primary Interface Trigger (Explicit Utility — Tier 4):**
   - `[ ◄ Return to Gallery ]` positioned quietly in the upper-left margin below the HUD.
   - High-contrast, understated typography adhering to `font-meta-label` (`12px Akzidenz Medium`, tracking `+0.04em`).

---

## 4. Entry Transition from ENV-02 (Central Fashion Gallery)

### A. Initiation Trigger:
- The transition is initiated from the Central Fashion Gallery overview by:
  - Tapping or clicking directly on any visible plinth in 3D space (`INT-04`).
  - Activating the permanent plinth action pill `[ Inspect Garment ⊕ ]` via touch or pointer.
  - Focusing an exhibit plinth via keyboard (`Tab`) and pressing `Enter` or `Space`.

### B. Spatial Motion Dynamics:
- **Physical Step-Forward:** The camera executes a calm, forward linear glide along the floor plane toward the active plinth.
- **Level Horizon:** Roll and pitch remain locked at 0°; the horizon remains strictly level to prevent vestibular discomfort.
- **Natural Perspective Convergence:** As the camera steps forward, distant flanking bays naturally pass out of peripheral view through perspective geometry, centering attention on the chosen garment.
- **Continuous Environment:** There are zero cuts, zero scene unloads, and zero white flash frames. The visitor smoothly transitions from observing the hall to standing before the pedestal.

---

## 5. Interaction States & Transition Lifecycle

The inspection lifecycle follows a clear, predictable sequence with explicit state protections:

| State | Visual & Spatial Perception | Interactive Affordances | System & Focus Behavior |
|---|---|---|---|
| **S0: Gallery Overview** | Wide colonnade view. Multiple plinths visible along the processional axis. | Click plinth, click `[Inspect ⊕]`, Tab plinth buttons, Persistent HUD. | Camera at overview anchor. Plinths registered in DOM tab order. |
| **S1: Entering Inspection** | Camera glides smoothly forward toward selected plinth. Secondary bays recede in depth. | **Redundant/conflicting spatial interactions suspended** (e.g. adjacent plinth selection or canvas dragging). **Persistent HUD controls remain active.** | Camera interpolates along rail. `aria-live` region prepares announcement. |
| **S2: Active Contemplation** | Garment framed at eye level in 3/4 perspective. Natural skylight active. Colonnade visible in depth. | `[◄ Return to Gallery]`, `Escape` key, click dismissible background regions, Persistent HUD. | **Focus transfers automatically to `[◄ Return to Gallery]`.** Active garment announced to screen reader. |
| **S3: Return Glide in Progress** | Camera glides smoothly backward from pedestal to Gallery Overview anchor. | Redundant/conflicting spatial interactions suspended. Persistent HUD remains active. | Camera reverses along rail. Focus prepared for restoration. |

---

## 6. Exit and Return Behavior (`INT-14` Reconciled)

The inspection moment faithfully preserves the approved `INT-14` dismissal architecture through three clear, predictable mechanisms:

```
DISMISSAL HIERARCHY:
[1. PRIMARY: Explicit Return Control]    ──► [Return to Gallery Overview]
[2. KEYBOARD: Universal Escape Key]     ──► [Return to Gallery Overview]
[3. SECONDARY: Dismissible Background]  ──► [Return to Gallery Overview]
```

### A. Primary Exit Mechanism: Explicit Return Control
- **Label & Placement:** `[ ◄ Return to Gallery ]` anchored in the upper-left margin (`top: 96px`, `left: 80px` on desktop; `top: 76px`, `left: 20px` on mobile).
- **Touch Target:** Strict minimum **`44×44px`** interactive bounding box (`padding: 12px 16px`).
- **Function:** Clicking or tapping this control immediately reverses the camera glide, returning the visitor smoothly to the Gallery Overview.

### B. Keyboard Dismissal Mechanism: Escape Key
- Pressing `Escape` at any point during the inspection moment triggers the return glide back to the Gallery Overview.
- Operates globally regardless of which element inside the inspection container currently holds focus.

### C. Secondary Exit Mechanism: Dismissible Architectural Background Regions
- Tapping or clicking outside the garment on **clearly designated, dismissible architectural background regions** (specifically bare lime-plaster wall surfaces or empty stone floor plane) initiates the reverse camera glide.
- **Protected Non-Dismissing Regions:**
  - **Garment Interaction:** Clicking, dragging, or tapping directly on the garment does **not** dismiss inspection.
  - **HUD Interaction:** Interacting with the Persistent HUD (Wayfinder, Wordmark, Mode Switcher, Audio, Bag) does **not** dismiss inspection.
  - **Future Contextual UI:** Interacting with future contextual UI controls (e.g. Step 5 drawer components) will **not** trigger background dismissal.
- **Subordination:** Dismissible background interaction is strictly a secondary convenience. The explicit `[ ◄ Return to Gallery ]` control remains the primary exit mechanism.

---

## 7. Persistent HUD Behavior & State Continuity Scope

The Persistent HUD (`OVL-01`) remains anchored at `z-index: 50` throughout the inspection moment:
- **Visual Appearance:** Transparent over the 3D scene with the subtle top dark scrim maintaining contrast targets for utility labels.
- **Wayfinder Navigation:** The Wayfinder indicator reflects `❖ GALLERY ▾`. Clicking the Wayfinder opens the navigation sheet, allowing direct jumps to `01 Entrance`, `03 Textile Pavilion`, or `04 Brand Story`.
- **Wordmark Navigation:** Clicking the canonical `MITTIKĀ` wordmark smoothly returns the camera to the Primary Gallery Vista overview.
- **Mode Switcher:** Tapping `[Index]` toggles immediately to the **Editorial Index (`VIEW-01`)**, preserving the active exhibit selection where structurally possible.
- **Audio Toggle:** Audio state (`🔇` / `🔊`) remains interactive and continues uninterrupted.
- **State Preservation Scope:** Entering and exiting the garment inspection moment preserves the active exhibit selection and currently established persistent HUD behavior (such as active exploration mode and audio settings). Persistence of shopping bag contents, selected variants, and customer input data has not yet been established and is deferred to their respective future design steps.

---

## 8. Accessibility Architecture & WCAG 2.2 AA Design Considerations

To ensure robust accessibility without unverified compliance declarations, the inspection interaction is built on concrete, semantic DOM design considerations:

### A. Focus Management Lifecycle:
1. **Initiation:** Exhibit selection in the gallery initiates the camera transition.
2. **Transition:** Conflicting spatial interactions are suspended; Persistent HUD controls remain accessible in accordance with approved global architecture.
3. **Active Contemplation Entry:** When the camera transition completes and the inspection state becomes active, keyboard focus smoothly transfers into the inspection landmark container (`<section role="region" aria-label="Garment Inspection">`), landing directly on the primary explicit exit trigger `[ ◄ Return to Gallery ]`.
4. **Return Restoration:** When inspection is dismissed (via primary button, `Escape`, or dismissible background tap), focus is **strictly restored to the originating exhibit plinth control** in the gallery sequence. Keyboard users never lose their spatial or structural place in the colonnade.

### B. High-Contrast Focus Targets:
- All interactive controls (the Return button, plinth nodes, and HUD triggers) exhibit a visible `2px solid #1C2A39` focus ring with a `2px` offset.
- The focus indicator is designed to target a high contrast ratio exceeding `8.5:1` against the baseline lime-plaster tone (`#E3DDD5`). This is a design target requiring validation against actual rendered 3D background surfaces, dynamic shadows, and variable lighting conditions during implementation.

---

## 9. Keyboard Behavior & Navigation Flow

Keyboard users navigate the inspection moment without touching a mouse or relying on 3D raycasting:

```
KEYBOARD INTERACTION FLOW:
[Gallery Plinth Node Focused]
      │ (Press Enter / Space)
      ▼
[Camera Glides into Inspection — Spatial interactions suspended; HUD active]
      │ (Focus moves automatically upon arrival)
      ▼
[Focused on: ◄ Return to Gallery] ◄──┐
      │ (Press Tab)                   │ (Press Shift+Tab)
      ▼                               │
[Traverse Inspection Elements] ───────┘
      │
      ├── (Press Enter on Return Button) ──► [Return to Gallery Overview + Focus Restored]
      └── (Press Escape Key at any time)  ──► [Return to Gallery Overview + Focus Restored]
```

- **Non-Pointer Operability:** All interaction states are accessible through standard keyboard keys (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`).
- **No Trap:** Focus moves logically within the inspection landmark without trapping the user; `Escape` universally provides immediate exit.

---

## 10. Screen-Reader Semantics & Status Announcements

- **Semantic Landmark:** The inspection view is contained within a semantic HTML landmark:
  ```html
  <section role="region" aria-label="Garment Inspection" aria-describedby="inspection-title">
    <button class="btn-return-gallery" aria-label="Return to Central Fashion Gallery overview">
      ◄ Return to Gallery
    </button>
    <h2 id="inspection-title" class="sr-only">
      Exhibit Node 1: Hero Handloom Mandarin-Collar Shirt
    </h2>
  </section>
  ```
- **Live Status Announcement (`aria-live="polite"`):**
  - Upon completing the entry glide, the live region announces:  
    *"Now inspecting Exhibit Node 1: Hero Handloom Series. Garment displayed on central stone plinth. Press Escape or activate Return to Gallery to exit."*
  - Upon exiting back to the gallery overview, the live region announces:  
    *"Returned to Central Fashion Gallery overview. Exhibit Node 1 selected."*

---

## 11. Reduced-Motion Behavior (`prefers-reduced-motion: reduce`)

For visitors with vestibular sensitivities or motion preferences:
- **Bypass of Camera Travel:** The continuous forward camera glide and reverse return glide are **completely disabled**.
- **Instantaneous Viewport Transition:** The viewport transitions instantaneously between the Gallery Overview and the intimate inspection framing.
- **Parallax & Sway Inactive:** Ambient camera drift, cursor-based parallax, and environmental sway remain permanently disabled.
- **Equal Functionality:** All interface triggers, focus management flows, screen reader announcements, and exit semantics operate identically.

---

## 12. Mobile Layout, Touch Ergonomics & Responsive Priorities

### Mobile Inspection Wireframe (320px – 767px)
```
┌─────────────────────────────────────────────────────────────────────────┐
│ [TOP HUD REGION: 60px — FIXED TOP — Z-INDEX: 50 — TRANSPARENT OVER 3D]  │
│  ❖ GALLERY ▾                M I T T I K Ā                       BAG (0) │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  [◄ RETURN TO GALLERY]                                                  │
│  (Primary exit — min 44×44px hit — Upper-left thumb reach)              │
│                                                                         │
│  ░░ DISMISSIBLE ARCHITECTURAL BACKGROUND ░░                             │
│  (Designated wall surface for secondary background dismissal)           │
│                                                                         │
│                         ┌─────────────────────────┐                     │
│                         │                         │                     │
│                         │   GARMENT CONTEMPLATION │                     │
│                         │   PORTRAIT FRAMING      │                     │
│                         │                         │                     │
│                         │   Responsive framing:   │                     │
│                         │   Preserves silhouette  │                     │
│                         │   & drape at eye level  │                     │
│                         │   on stone pedestal     │                     │
│                         │                         │                     │
│                         │   (Tapping garment does │                     │
│                         │    NOT dismiss view)    │                     │
│                         │                         │                     │
│                         └─────────────────────────┘                     │
│                         ═══════════════════════════                     │
│                         [MONOLITHIC PLINTH BASE]                        │
│                         (Illustrative reference plinth)                 │
│                                                                         │
│                         EXHIBIT SERIES TITLE                            │
│                         (font-title-h3 20px Recoleta)                   │
│                                                                         │
│ ░░ DISMISSIBLE ARCHITECTURAL BACKGROUND ░░                              │
│ (Designated bare floor plane for secondary background dismissal)        │
│                                                                         │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ [BOTTOM REGION: PERSISTENT CONTROL DOCK — FIXED BOTTOM (48px) — Z: 50]  │
│ ┌───────────────────────────────────────────────┬─────────────────────┐ │
│ │              [ SPATIAL VIEW  |  EDITORIAL ]   │          🔇         │ │
│ └───────────────────────────────────────────────┴─────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### A. Mobile Specific Adaptations & Reconciled HUD:
1. **Reconciliation with Approved Persistent HUD:**
   - The inspection view adapts around the approved two-region mobile HUD architecture:
     - *Top Bar (`60px` height):* Houses the Wayfinder trigger (`❖ GALLERY ▾`), centered `MITTIKĀ` wordmark, and `BAG (0)`. The approved Wayfinder architecture is strictly preserved without introducing an undocumented generic hamburger icon.
     - *Bottom Dock (`48px` height):* Houses the centered mode toggle (`[SPATIAL VIEW | EDITORIAL]`) and audio opt-in toggle (`🔇`).
2. **Responsive Composition Priorities (Silhouette Preservation):**
   - Rather than enforcing rigid dimensional percentages, mobile framing prioritizes preserving the garment's silhouette, drape, and meaningful tailoring construction wherever practical.
   - The framing adapts flexibly to varying device viewports, aspect ratios, garment proportions, and the vertical constraints imposed by the fixed 60px top HUD and 48px bottom dock.
3. **Ergonomic Primary Exit Control:**
   - The `[ ◄ Return to Gallery ]` button sits prominently in the upper-left margin below the 60px top bar, with a strict minimum `44×44px` interactive touch target.
   - A single tap immediately initiates the reverse glide back to the mobile horizontal spatial carousel.
4. **Touch Ergonomics & Zero Gimmicks:**
   - No complex pinch-to-zoom or rotational drag gestures are introduced.
   - Gyroscope camera tracking remains completely disabled to prevent disorientation while walking or handling the device.
5. **Mobile Reduced-Motion:**
   - Replaces the forward camera transition with an instantaneous framing switch.

---

## 13. Error Handling, Recovery & Fallback Scenarios

1. **Loss of Spatial Orientation:**
   - If a visitor feels disoriented during close contemplation, clicking the canonical `MITTIKĀ` wordmark in the HUD or selecting `02 Gallery` in the Wayfinder smoothly resets the camera to the Primary Gallery Vista.
2. **Accidental Tap Protection:**
   - Tapping or dragging directly on the garment model does **not** dismiss the view. Dismissal requires an intentional tap on the primary `[◄ Return to Gallery]` button, the `Escape` key, or a designated dismissible architectural background region.
3. **WebGL Failure & Recovery Principle:**
   - Visitors must not be stranded if WebGL context is lost or spatial rendering fails during garment inspection. In such an event, the **Editorial Index (`VIEW-01`)** serves as the non-spatial recovery destination. The system preserves the active exhibit selection where structurally possible. Detailed catalog mapping, product card recovery, and transaction continuity will be formalized in subsequent design steps.

---

## 14. Wireframe Annotations, Typography & Dimension Specifications

| Element | Viewport Position | Visual Styling / Token | Dimensions & Spacing | Interactive Target & Status |
|---|---|---|---|---|
| **Return Control** | Upper Left Margin | `font-meta-label` (`12px Akzidenz Medium`, uppercase, tracking `+0.04em`). Text: `◄ RETURN TO GALLERY`. Color: `#2C241E`. | Padding: `12px 16px`. Border: `1px solid rgba(44,36,30,0.15)`. Background: `transparent` or `#FAFAFA`. | **Strict min 44×44px**. Primary exit control. |
| **Plinth Base** | Center Floor Plane | Honed lime-plaster finish (`#E3DDD5`). Monolithic stone pedestal. | Width: `~240px` (desktop) / `~180px` (mobile). Height: `~80px` above floor. | **Responsive wireframe reference values** (illustrative spatial guidance, not rigid CAD constraints). Non-interactive. |
| **Garment Model** | Eye-Level Pedestal | Natural textured rendering, directional overhead lighting. | Vertical scale: Responsive composition priority (preserves silhouette & drape). | Non-dismissive surface. Tapping does not dismiss. |
| **Top Scrim** | Viewport Top | Subtle linear overlay: `rgba(28,42,57,0.25)` to `transparent`. | Height: `120px`, Width: `100vw`. | Protected persistent HUD region. Does not dismiss. |
| **Plaster Wall / Floor** | Background & Bottom | Natural lime-plaster wall (`#E3DDD5`) and honed natural stone floor (`#2C241E` tone). | Continuous architectural environment. | **Designated dismissible architectural background regions.** Triggers secondary return. |

---

## 15. Interaction Traceability & Scope Boundaries (Step 5 Hand-off)

### A. Traceability to Governing Documents:
- **`EXPERIENCE_BLUEPRINT.md` §4.A, §6:** Fully satisfies requirement for controlled, eye-level camera glide into deliberate 3/4 framing.
- **`SCREEN_INTERACTION_INVENTORY.md` `INT-04`, `INT-14`:** Fully realizes spatial pedestal selection and reversible overlay dismissal mechanics.
- **`DESIGN_FOUNDATION.md` & `DESIGN_SYSTEM_SPECIFICATION.md`:** Complies with raw linen architectural palette, >= 44×44px touch targets, and WCAG 2.2 AA non-text contrast targets.

### B. Strict Step 5 Boundary Enforcement:
This specification terminates strictly at the spatial inspection state. The following components are **expressly excluded** and will be authored in **Step 5 (Product Detail Drawer)**:
- Product Detail Drawer container, slide-over layout, and mobile bottom sheet specifications.
- Product titles, narrative copy, craft descriptions, and fabric specification tables.
- Size selectors, color variant swatches, pricing displays, and Add-to-Bag buttons.
- Secondary multi-angle thumbnail switchers (Front, Back, Silhouette, Macro Weave).

---

*This authoritative structural wireframe specification establishes the spatial composition, architectural hierarchy, interaction lifecycle, exit semantics, and accessibility provisions for Step 4 (Garment Inspection Interaction). Status: REVISED — AWAITING FORMAL REVIEW.*
