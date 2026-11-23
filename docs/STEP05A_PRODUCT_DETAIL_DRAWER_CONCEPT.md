# MITTIKĀ — CONCEPT ARCHITECTURE: PRODUCT DETAIL DRAWER (`OVL-02`)
**Document ID:** `/docs/STEP05A_PRODUCT_DETAIL_DRAWER_CONCEPT.md`  
**Stage:** Stage 03 — UI/UX Design  
**Task:** Task 03 — Step 05A: Product Detail Drawer Concept Architecture  
**Status:** Refined Concept — Awaiting Formal Creative Director Review  
**Date:** 2026-11-22  

---

## 1. Task Identification & Status

This document establishes the **refined conceptual architecture** for the **Product Detail Drawer (`OVL-02`)** within MITTIKĀ's spatial fashion experience.

### Formal Status:
- **Phase:** Step 05A — Concept Architecture only (Refined following Creative Director Review).
- **Direction Selected:** **Direction B — The Editorial Surface (The Curatorial Broadsheet)** is conditionally approved for refinement. Directions A and C remain rejected.
- **Scope Restriction:** This document defines **conceptual direction, spatial relationships, interaction principles, and responsive hypotheses**. It does **not** contain detailed wireframe ASCII layouts, component specifications, token implementations, or production code. Detailed wireframing is strictly deferred to **Step 05B**.

---

## 2. Purpose & Experience Context

MITTIKĀ is an immersive digital platform translating the handloom heritage and contemporary silhouettes of Indian textiles into an unhurried, architectural fashion experience.

### Experiential Context of `OVL-02`:
- In Step 04, the visitor selected an exhibit plinth and stepped forward into an intimate, contemplative framing of an individual garment in natural light.
- The **Product Detail Drawer (`OVL-02`)** represents the bridge between **spatial contemplation and commercial intent**.
- **The Core Architectural Challenge:** In conventional e-commerce, opening a product detail view destroys spatial immersion, ripping the user out of the world and dumping them onto a transactional form. In MITTIKĀ, the drawer must coexist with the garment and architecture—providing essential textile, tailoring, and purchase information without reducing a handcrafted piece of art into an ordinary commodity SKU.

---

## 3. Existing Approved Architectural Constraints

All conceptual exploration is strictly bound by governing decisions established in Stages 01, 02, and Task 03 Steps 01–04:

1. **Overlay Architecture ([docs/EXPERIENCE_BLUEPRINT.md](file:///D:/Portfolio%20projects/Mittika/WEBSITE/docs/EXPERIENCE_BLUEPRINT.md) §4.A, §8):**
   - Contextual drawer sliding out from the right margin (desktop) or adaptive responsive layout (mobile), preserving background spatial context.
   - Background 3D space is visually calmed behind a **provisional backdrop scrim** to soften peripheral distractions while keeping the garment visible.
2. **Interaction Inventory ([docs/SCREEN_INTERACTION_INVENTORY.md](file:///D:/Portfolio%20projects/Mittika/WEBSITE/docs/SCREEN_INTERACTION_INVENTORY.md) `OVL-02`, `INT-06`, `INT-07`, `INT-08`, `INT-14`):**
   - Multi-angle visual inspection (Front, Back, Silhouette, Macro Weave).
   - Variant/size selection and Add-to-Bag user-intent trigger.
   - Non-destructive dismissal via explicit Close (`×`), `Escape` key, or secondary background dismissal.
3. **Design Foundation & Tokens ([docs/DESIGN_FOUNDATION.md](file:///D:/Portfolio%20projects/Mittika/WEBSITE/docs/DESIGN_FOUNDATION.md), [docs/DESIGN_SYSTEM_SPECIFICATION.md](file:///D:/Portfolio%20projects/Mittika/WEBSITE/docs/DESIGN_SYSTEM_SPECIFICATION.md)):**
   - Solid Paper (`#FAFAFA`) surface, Raw Linen (`#E3DDD5`), Warm Black (`#2C241E`) typography, Indigo Navy (`#1C2A39`) focus and brand accents.
   - Typography: `Recoleta` for editorial display titles; neutral grotesque (`Akzidenz-Grotesk`) for specifications and interactive controls.
   - Strictly **no glassmorphism, no gradients, no artificial blur**. Minimum **`44×44px`** touch targets.
4. **Step 04 Spatial Baseline ([docs/WIREFRAME_GARMENT_INSPECTION.md](file:///D:/Portfolio%20projects/Mittika/WEBSITE/docs/WIREFRAME_GARMENT_INSPECTION.md)):**
   - The garment is framed in balanced three-quarter perspective at eye level along a level horizon (0° roll, 0° tilt).
   - The drawer must integrate alongside this spatial framing without occluding the garment's primary silhouette or craft drape.

---

## 4. Conceptual Exploration & Direction Evaluation

### A. Rejected Directions (Documented for Architectural Traceability):
- **Direction A — The Architectural Extension (Inscribed Spatial Monolith):** *Rejected.* Attempted to project product information onto a 3D lime-plaster stele within the WebGL scene. Rejected due to severe text-aliasing blur, total failure on narrow mobile screens, and fragile WebGL-to-DOM accessibility synchronization.
- **Direction C — The Spatial Commerce Console (Structured Functional Dock):** *Rejected.* Attempted a high-density, multi-tabbed utility console prioritizing instant price/size chips and collapsible accordions. Rejected because it collapsed MITTIKĀ’s architectural serenity into a generic commercial luxury template.

---

### B. Selected Direction: Direction B — The Editorial Surface (The Curatorial Broadsheet)

#### Concept Premise:
Product information is treated as an unbound, physical haute-couture publication—a restrained, tactile editorial broadsheet that slides quietly into view. It establishes a serene, complementary dialogue between the three-dimensional garment in space and curatorial typography on paper.

#### Spatial & Visual Logic:
- Operates as a crisp 2D DOM overlay anchored on the right (`z-index: 60`), utilizing a solid, opaque Paper background (`#FAFAFA`) with an architectural hairline border (`1px solid rgba(44, 36, 30, 0.15)`).
- **Responsive Width Hypothesis:** Desktop proportions (such as a ~40%–45% drawer width) are **hypotheses for subsequent wireframe testing**, not fixed design laws. The width must be responsive, ensuring that garment visibility in 3D and information legibility on paper coexist harmoniously across all desktop viewports. **No fixed percentage is approved at this stage.**
- **Provisional Scrim Treatment:** The backdrop scrim is **strictly provisional**. Its function is to preserve architectural context while softening peripheral colonnade distraction. It must **avoid excessive darkness, avoid theatrical vignettes, and avoid hiding or diminishing the garment**. Its precise opacity, tone, and visual treatment will be evaluated during wireframe spatial review.
- The surface layout honors editorial book design: generous negative space, classical margins, refined typographic hierarchy (`Recoleta` serif titles paired with quiet grotesque technical labels), and tactile multi-angle textile photography.

#### How Shopping Intent Emerges:
- Commercial intent unfolds naturally from craft storytelling. The visitor first encounters the garment's narrative and fabrication; sizing and the inquiry trigger emerge cleanly below as the natural culmination of understanding the textile.
- Interactive elements (variant chips, Add-to-Bag) are quiet, high-contrast, tactile pills—never loud, commercial banners.

---

## 5. Conceptual Interaction Principles

The Product Detail Drawer honors the following governing interaction principles:

1. **Garment as Protagonist:** The drawer must never completely cover or visually extinguish the 3D garment. On desktop, the garment remains illuminated and visible in the adjacent spatial canvas.
2. **Restrained Entrance & Dismissal:** The drawer enters smoothly along an architectural horizontal axis (desktop) or responsive vertical axis (mobile). Dismissal adheres to approved `INT-14`: an explicit Close trigger (`[ × Close ]`), universal `Escape` key, or secondary tapping on the provisional scrim.
3. **Non-Destructive Navigation:** Opening, closing, or interacting with the drawer **never resets the user's spatial position, active exhibit selection, or audio playback**.
4. **Editorial Pacing (Story Before Spec):** Information is organized to guide the visitor through material contemplation before transactional commitment: *Silhouette & Title → Textile Craft & Weave Narrative → Technical Fabric Specifications → Verified Variant Selection → Add-to-Bag Intent Trigger*.
5. **Anti-Gimmick Discipline:** No simulated 3D cloth physics inside the drawer, no floating glassmorphic panels, and no artificial gradients. Surfaces are solid, tactile, and legible.

### Principles for Supplemental Image Selection:
To support multi-angle textile inspection without destabilizing the spatial environment, supplemental image selection is governed by five conceptual principles:
1. **Identifiable Selection:** The actively selected supplemental image must be clearly identifiable to the visitor through an explicit active state indicator.
2. **Accessible Selection:** Image selection controls must be fully operable via keyboard (`Tab`, `Enter`/`Space`) with clear semantic labeling and screen-reader state communication.
3. **Spatial Composition Stability:** Image switching must **not destabilize the spatial garment composition** in the background 3D canvas. Supplemental imagery is displayed within the drawer container; it does not force erratic 3D camera jumps or alter the established spatial eye-level framing.
4. **Failure & Fallback Behavior:** If a detail image fails to load, the system must handle it gracefully with a neutral fallback surface (solid `#E3DDD5` Linen tone) without breaking the layout or leaving broken image icons.
5. **Content Hierarchy Balance:** Supplemental imagery must illustrate craft narrative and fabrication details, but must **never replace essential product information** (specifications, size availability, inquiry trigger).

*(Note: Detailed thumbnail components, layouts, and image-switcher mechanics will be authored in Step 05B).*

---

## 6. Desktop Conceptual Behavior (1024px – 1440px+)

- **Responsive Spatial Coexistence:**
  - **Spatial Canvas:** Active 3D garment contemplation canvas. The camera maintains its calm, eye-level framing established in Step 04. The background colonnade is gently softened by the provisional backdrop scrim, while natural skylight illuminates the garment's textile drape.
  - **Editorial Surface:** The Product Detail Drawer slides smoothly over the right margin (`z-index: 60`), anchored from the viewport top (below or flush with HUD) to the floor plane.
  - **Width Hypothesis:** The drawer width is a responsive hypothesis to be tested in Step 05B wireframing, balancing reading comfort against uncrowded garment contemplation across standard desktop (`1024px`) and large desktop (`1440px+`).
- **Internal Content Hierarchy:**
  - *Header Utility:* Quiet section metadata (`02 / EXHIBIT SPECIFICATION`) and an explicit `[ × CLOSE ]` control (minimum `44×44px` touch bounding box).
  - *Editorial Title & Provenance:* Garment title in `font-title-h2` (`Recoleta`), accompanied by handloom origin tags.
  - *Multi-Angle Visual Section:* A discrete tactile rail of verified photographic views (Front Silhouette, Reverse Tailoring, Macro Weave Detail) adhering to the image selection principles above.
  - *Craft & Textile Narrative:* Unhurried editorial narrative describing the loom technique (e.g. Jamdani weave, Matka silk spinning).
  - *Material & Construction Matrix:* Clear, structured tabular specifications (fiber composition, natural dye details, lining craft).
  - *Commercial Intent Block:* Verified size selection pills, transparent unit pricing, and a monumental, high-contrast `[ ADD TO BAG ]` action pill.
- **Desktop Dismissal Mechanics:**
  - Clicking `[ × CLOSE ]` glides the drawer off-screen to the right, lifts the provisional scrim, and returns the visitor smoothly to the Step 04 active contemplation state.
  - Secondary dismissal via tapping the provisional scrim outside the drawer initiates dismissal without accidental triggers.

---

## 7. Mobile Conceptual Behavior: Independent Responsive Composition

Mobile is treated as an **independent responsive composition**, not a mechanical desktop bottom-sheet conversion. The subsequent wireframe (Step 05B) must investigate and test the following responsive dimensions:

1. **Garment Visibility:** Determining how much of the 3D garment (neckline, shoulder silhouette, textile drape) remains perceptible when product information is active, balancing spatial immersion against content readability.
2. **Panel Height & Hierarchy:** Evaluating whether mobile utilizes an initial peek height, a half-sheet contemplative state, or a full-height expansion upon scrolling.
3. **Scrolling Ergonomics:** Establishing smooth, unencumbered vertical scroll behavior within the panel while preventing scroll-chaining collisions with the underlying spatial canvas.
4. **Persistent HUD Integration:** Adhering strictly to [docs/WIREFRAME_HUD_GLOBAL_NAVIGATION.md](file:///D:/Portfolio%20projects/Mittika/WEBSITE/docs/WIREFRAME_HUD_GLOBAL_NAVIGATION.md) §4.B: the 48px bottom HUD dock is automatically masked behind the scrim when the panel is active, preventing control competition, while the 60px top header remains cleanly integrated.
5. **Thumb-Zone Touch Targets:** Ensuring all interactive elements (close trigger, size chips, Add-to-Bag CTA) maintain strict `>= 44×44px` touch targets within the natural thumb sweep zone.
6. **Dismissal Semantics:** Testing an explicit, thumb-accessible `[ × CLOSE ]` button alongside an intuitive swipe-down gesture for dismissal.
7. **Orientation Adaptability:** Accommodating both vertical portrait viewports and horizontal landscape orientations without clipping content.
8. **Reduced-Motion Mobile Behavior:** Ensuring mobile transitions bypass slide animations under `prefers-reduced-motion: reduce`, displaying content instantaneously.

*(Note: These mobile issues are not resolved prematurely here; they establish the exact hypotheses to be wireframed and tested in Step 05B).*

---

## 8. Accessibility Architecture & WCAG 2.2 AA Design Requirements

> **COMPLIANCE DISCLAIMER:** Full accessibility compliance remains unclaimed until technical implementation and formal browser/screen-reader testing. The following represent **mandatory architectural design requirements** to govern wireframing and engineering:

1. **Semantic Landmark & Modality:**
   - The drawer must be marked up as a semantic dialog:
     `<aside role="dialog" aria-modal="true" aria-labelledby="pdp-garment-title">`
   - Background spatial elements must be appropriately inert (`aria-hidden="true"`) while the modal dialog is active.
2. **Keyboard Interaction & Trapping:**
   - All interactive controls (close button, thumbnails, size swatches, Add-to-Bag) must be fully operable via keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`).
   - While the drawer is active, keyboard focus must be strictly contained within the drawer container; focus must not escape into the obscured 3D canvas.
3. **Focus Entry Lifecycle:**
   - Upon drawer opening, focus must transfer smoothly into the dialog, landing predictably on the primary explicit close control or the primary garment heading.
4. **Focus Restoration Lifecycle:**
   - Upon drawer dismissal, focus must be **strictly restored** to the originating trigger in the spatial environment.
5. **Screen-Reader Labeling & Announcements:**
   - The dialog must be accessible via clear labeling (`aria-labelledby="pdp-garment-title"`).
   - An accessible live announcement (`aria-live="polite"`) must notify assistive technology users:  
     *"Product details opened for [Garment Title]. Press Escape to close."*
6. **Universal Keyboard Dismissal:**
   - Pressing `Escape` at any time must immediately close the drawer and return focus cleanly.
7. **Spatial-Interaction Suspension:**
   - Background 3D canvas interactions (canvas dragging, spatial panning, plinth selection) must be suspended while the drawer is open to prevent confusing simultaneous interactions.
8. **Accessible Non-Spatial Alternative:**
   - The Persistent HUD continues to provide a direct, 1-click toggle to the **Editorial Index (`VIEW-01`)** as an accessible 2D document alternative.

---

## 9. Reduced-Motion Considerations (`prefers-reduced-motion: reduce`)

For visitors with vestibular sensitivities or motion preferences:
- **Bypass of Slide Transitions:** The drawer does not animate across the screen horizontally or vertically.
- **Instantaneous Non-Motion Display:** The drawer and provisional scrim appear instantaneously through a direct cut.
- **Background Camera Freeze:** Background 3D camera travel remains completely inert.
- **Functional Parity:** All keyboard focus trapping, content hierarchies, screen reader announcements, and commerce triggers remain 100% functionally identical.

---

## 10. Concept Comparison Matrix

| Evaluation Criteria | Direction A: Architectural Extension | Direction B: Editorial Surface (Selected) | Direction C: Spatial Commerce Console |
|---|---|---|---|
| **1. Brand Coherence** | High (Atmospheric museum feel) | **Exceptional (Tactile luxury editorial)** | Low (Resembles generic luxury e-commerce) |
| **2. Garment Prominence** | Moderate (Competes with 3D plaque) | **High (Garment remains prominent in 3/4 framing)** | Low (Drawer crowds and dominates screen) |
| **3. Spatial Continuity** | High (Entirely within 3D world) | **High (Scrim softens but preserves colonnade context)** | Moderate (Rigid panel cuts off space) |
| **4. Information Hierarchy** | Poor (Hard to read long craft text on 3D plane) | **Exceptional (Classical editorial hierarchy)** | Moderate (Fragmented into accordions) |
| **5. Shopping Intent Clarity** | Low (Commercial cues feel hidden) | **High (Intent emerges naturally after craft narrative)** | Exceptional (Immediate upfront transactional cues) |
| **6. Desktop Usability** | Poor (3D aliasing, perspective distortion) | **Exceptional (Flawless DOM text rendering)** | High (Highly functional but cold) |
| **7. Mobile Adaptability** | Critical Failure (Cannot fit stele on mobile screen) | **Exceptional (Independent responsive mobile composition)** | High (Standard mobile e-commerce sheet) |
| **8. Accessibility Design** | High Risk (Complex WebGL ARIA mapping) | **High (Native DOM focus trapping, semantic dialog)** | High (Standard HTML form elements) |
| **9. Reduced-Motion Parity** | Moderate | **Exceptional (Instant cut, zero spatial motion)** | High (Instant cut) |
| **10. Wireframe Feasibility** | Very Low (Requires complex 3D layout math) | **High (Responsive 2D overlay over 3D canvas)** | High (Standard modular UI components) |

---

## 11. Selected Direction

### **DIRECTION B — THE EDITORIAL SURFACE (The Curatorial Broadsheet)**

---

## 12. Recommendation Rationale

Direction B is selected because it achieves the ultimate balance required by MITTIKĀ: **it elevates craft storytelling without compromising digital commerce or web accessibility**.

1. **Fidelity to Brand Identity:**  
   MITTIKĀ is an editorial exploration of handloom textiles. Direction B treats product information with the typographic dignity of an independent art publication. It avoids the cold commercialism of Direction C while escaping the illegible technical traps of Direction A.
2. **Responsive Spatial Coexistence:**  
   By establishing responsive coexistence between the 3D garment and the editorial surface, the garment and its specifications complement each other. The visitor can visually verify the handloom texture in 3D while reading the craft provenance on paper.
3. **Uncompromising Accessibility & Usability:**  
   Direction B utilizes native HTML DOM architecture. This guarantees crisp subpixel font rendering, natural keyboard tab sequencing, native screen reader compatibility, and predictable focus trapping.
4. **Independent Mobile Evolution:**  
   Direction B provides a flexible foundation for designing an independent responsive mobile composition that respects thumb ergonomics and approved HUD masking rules.
5. **Feasible Step 05B Execution:**  
   Direction B provides a stable, structured foundation for detailed ASCII wireframing in Step 05B without inventing unproven spatial layout gimmicks.

---

## 13. Risks & Unresolved Conceptual Hypotheses (To Be Tested in Step 05B)

1. **Unverified Product Catalogue Risk:**  
   There is currently **no verified commercial product inventory** (no finalized SKU list, verified sizes, or pricing). Wireframe specifications in Step 05B must continue to treat product titles, sizing systems, and prices as neutral illustrative placeholders.
2. **Responsive Width Testing across Viewports:**  
   Step 05B must evaluate actual responsive width behavior across Large Desktop (`1440px+`), Standard Desktop (`1024px`), and Tablet (`768px–1023px`), determining whether intermediate viewports use a fixed-width drawer or transition into the mobile layout.
3. **Provisional Scrim Density & Tone Evaluation:**  
   The opacity and color treatment of the background scrim must be tested against rendered 3D colonnade backgrounds during wireframing to ensure the garment remains illuminated and the architecture remains recognizable.
4. **Mobile Panel Height & Silhouette Balance:**  
   Step 05B must model and test the exact vertical height relationship between the mobile panel and the visible 3D garment silhouette.

---

## 14. Scope Boundaries (Step 05B & Subsequent Steps)

To maintain strict sequential project discipline:

### Permitted in this Concept (Step 05A):
- Conceptual purpose, spatial relationship, interaction lifecycle, image selection principles, and direction evaluation.

### Deferred to Step 05B (Detailed Wireframe Specification):
- Complete ASCII wireframe diagrams for desktop and mobile layouts.
- Explicit element-by-element dimension specifications, padding tokens, and touch targets.
- Exact content hierarchy, typography tokens, and copy structuring.
- Keyboard focus sequence mapping and ARIA attribute definitions.

### Deferred to Subsequent Steps (Steps 06–10):
- **Step 06:** Editorial Index (`VIEW-01`) Lookbook Grid.
- **Step 07:** Shopping Bag Drawer (`OVL-03`) line-item mechanics.
- **Step 08:** Order Review (`OVL-04`).
- **Step 09:** Customer Details & Inquiry Submission (`OVL-05`).
- **Step 10:** Confirmation State (`OVL-06`).

---

## 15. Explicit Statement of Nature

> **NOTICE:** This document is a **high-level conceptual architecture specification only**. It does not constitute a detailed structural wireframe, visual design deliverable, component specification, or implementation code. Detailed wireframe layouts and dimensioned interaction specifications will be authored strictly in **Step 05B** following formal Creative Director review and authorization.

---

*Authored by Principal UX Architect & Spatial Commerce Design Lead. Refined following Creative Director Review. Submitted for formal review.*
