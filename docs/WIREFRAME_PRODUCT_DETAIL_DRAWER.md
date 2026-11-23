# MITTIKĀ — WIREFRAME: PRODUCT DETAIL DRAWER (`OVL-02`)
**Document ID:** `/docs/WIREFRAME_PRODUCT_DETAIL_DRAWER.md`  
**Stage:** Stage 03 — UI/UX Design  
**Task:** Task 03 — Wireframes & Spatial Layout Mapping  
**Step:** Step 05B — Detailed Wireframe Specification for Product Detail Drawer (`OVL-02`)  
**Status:** Authoritative Structural Wireframe & Spatial Specification (FINAL TARGETED ARCHITECTURAL REVISION)  
**Last Updated:** 2026-11-22  

---

## 1. Document Metadata

| Metadata Field | Value |
|---|---|
| **Project** | MITTIKĀ — Immersive Fashion Commerce Platform |
| **Document Purpose** | Implementation-independent structural wireframe and spatial specification for the Product Detail Drawer (`OVL-02`) |
| **Governing Direction** | Direction B — The Editorial Surface (The Curatorial Broadsheet) [Approved in Step 05A] |
| **Lead Roles** | Principal UX Architect, Spatial Commerce Designer, Accessibility Architecture Lead |
| **Target Viewports** | Large Desktop (`1440px+`), Standard Desktop (`1024px–1439px`), Tablet (`768px–1023px`), Mobile (`320px–767px`) |
| **Gating Rule** | Implementation-free specification. No production React, TypeScript, Three.js, CSS, or visual assets. |

---

## 2. Step Status & Workflow Position

```
PROJECT PIPELINE STATUS:
[Stage 01: Experience Blueprint]             ──► APPROVED & CLOSED
[Stage 02: Screen & Interaction Inventory]   ──► APPROVED & CLOSED
[Stage 03: Task 01 Design Foundation]        ──► APPROVED & CLOSED
[Stage 03: Task 02 Design System Specs]      ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 01 Persistent HUD]   ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 02 Entrance]         ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 03 Central Gallery]  ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 04 Inspection]       ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 05A PDP Concept]     ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 05B PDP Wireframe]   ──► FINAL TARGETED REVISION (Under Review)
[Stage 03: Task 03 Step 06 Editorial Index]  ──► PENDING (Step 06)
```

---

## 3. Reference and Authority Documents

This wireframe derives its structural parameters strictly from the approved project repository:
1. **`docs/EXPERIENCE_BLUEPRINT.md`:** §4.A, §4.B, §5, §6, §8, §10, §11 (Spatial & Overlay Architecture, Non-Destructive Navigation).
2. **`docs/SCREEN_INTERACTION_INVENTORY.md`:** `OVL-02`, `INT-06`, `INT-07`, `INT-08`, `INT-14` (Drawer states, image switcher, size selection, Add-to-Bag).
3. **`docs/DESIGN_FOUNDATION.md`:** §1, §2, §3, §4, §5 (Editorial Restraint, Typographic Hierarchy, Palette Tokens, Spacing).
4. **`docs/DESIGN_SYSTEM_SPECIFICATION.md`:** §2.2, §2.4, §3.3, §5 (Components 09, 10, 11, 13; Touch targets `>= 44×44px`).
5. **`docs/WIREFRAME_HUD_GLOBAL_NAVIGATION.md`:** §2, §4.B, §5, §6 (HUD layering, mobile dock masking, non-destructive brand mark).
6. **`docs/WIREFRAME_GARMENT_INSPECTION.md`:** §2, §3, §5, §6, §7 (Spatial 3/4 framing baseline, exit hierarchy, plinth focus lifecycle).
7. **`docs/STEP05A_PRODUCT_DETAIL_DRAWER_CONCEPT.md`:** Refined concept architecture (Direction B — The Curatorial Broadsheet, 5 approved review corrections).

---

## 4. Experiential Purpose & Design Objective

The **Product Detail Drawer (`OVL-02`)** bridges intimate spatial contemplation and refined commercial acquisition. 

### Core Architectural Objectives:
1. **Garment as Protagonist:** The 3D garment in its architectural setting remains perceptually active and visible. The drawer complements the physical garment rather than replacing it with an isolated 2D modal.
2. **Editorial Broadsheet Dignity:** Product information is structured with the typographical discipline of an unbound curatorial broadsheet—giving priority to craft narrative, textile provenance, and weave structure before introducing commercial transactions.
3. **Unhurried Commercial Intent:** Size selection and the inquiry trigger emerge naturally as the logical culmination of understanding the textile, rather than an aggressive commercial banner.
4. **Independent Responsive Composition:** Mobile is designed from first principles around touch ergonomics, thumb sweep radii, and coherent viewport geometry, rejecting simplistic scaling.
5. **Zero Implementation Drift:** Clean separation of structural UX requirements from runtime execution, avoiding premature backend assumptions or framework dependencies.

---

## 5. Drawer Architecture & Spatial Coexistence Model

The Product Detail Drawer operates as a high-layer 2D DOM surface (`z-index: 60`) that slides over the right margin of the viewport while the 3D WebGL scene remains mounted and illuminated in the adjacent spatial canvas.

```
VIEWPORT COEXISTENCE MODEL (DESKTOP):
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ [LAYER C: PERSISTENT HUD TOP BAR (72px) — INERT TO ACCESSIBILITY TREE — Z-INDEX: 50]   │
├─────────────────────────────────────────────────┬──────────────────────────────────────┤
│                                                 │ [LAYER A: PRODUCT DETAIL DRAWER]     │
│  LAYER C: SPATIAL CANVAS (3D WEBGL)             │ Z-INDEX: 60 — SOLID PAPER (#FAFAFA)  │
│  (Inert to accessibility tree & pointer input)  │ 1px Solid Border (rgba(44,36,30,0.1))│
│  • Garment framed at eye level in 3/4 angle     │                                      │
│  • Natural overhead daylight continues          │ • Fixed Broadsheet Header (64px)     │
│                                                 │ ──────────────────────────────────── │
│  LAYER B: DISMISSIBLE SCRIM OVERLAY             │ • Scrollable Curatorial Body:        │
│  (Z-INDEX: 55 — Covers Layer C completely)      │   - Garment Title (Recoleta 28px)    │
│  • Softens colonnade depth                      │   - Handloom Origin Meta             │
│  • Intercepts all clicks outside drawer         │   - Multi-Angle Image Inspection Rail│
│  • Initiates dismissal without routing resets   │   - Textile Narrative & Craft Story  │
│                                                 │   - Tabular Construction Matrix      │
│                                                 │   - Sizing Selection Buttons         │
│                                                 │ ──────────────────────────────────── │
│                                                 │ • Anchored Commercial Action Block   │
│                                                 │   - Unit Price & Sizing Status       │
│                                                 │   - [ ADD TO BAG ] Action Button     │
└─────────────────────────────────────────────────┴──────────────────────────────────────┘
```

### Viewport Classification & Width-Governed Transition Model:
To eliminate breakpoint ambiguity, viewports are classified into three strictly non-overlapping architectural tiers:
- **Desktop (`1024px` and above):** Side-by-side spatial coexistence.
  - *Large Desktop (`1440px+`):* Drawer width is allocated as a responsive broadsheet column (`520px` to `560px` or `~36vw`), ensuring at least `64vw` (`920px+`) remains dedicated to the 3D garment framing.
  - *Standard Desktop (`1024px–1439px`):* Drawer occupies a fixed `480px` width (`max-w-lg`), preserving `544px` to `959px` for the spatial garment.
- **Tablet (`768px–1023px`):** Width-governed tablet architecture:
  - *Wide Tablet (`834px–1023px`):* Side-by-side split is maintained with a constrained drawer width of `380px–400px`. The 3D camera preserves the garment's 3/4 silhouette and neckline along the level horizon without lateral clipping.
  - *Narrow Tablet (`768px–833px`):* Lateral side-by-side splitting under `834px` crowds typography (reducing readable column width below `360px`) and compresses garment framing. Viewports below `834px` transition to the **curated bottom sheet model**, preserving an unobstructed upper garment contemplation zone.
- **Mobile (`320px–767px`):** Independent full-width bottom sheet overlay with progressive height states.

---

## 6. Desktop Wireframe Specification (1024px – 1440px+)

### A. Comprehensive Desktop Wireframe Diagram
```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [LAYER C: HUD TOP (72px) — VISUALLY PRESERVED BENEATH SCRIM — INERT WHILE MODAL ACTIVE — Z-INDEX: 50]                   │
│  ❖ GALLERY ▾                                        M I T T I K Ā                                  SPATIAL|INDEX  🔇 BAG(0)│
├─────────────────────────────────────────────────────────────────┬──────────────────────────────────────────────────────┤
│                                                                 │ [LAYER A: MODAL DRAWER — Z-INDEX: 60 — WIDTH: 480px] │
│  ░░ LAYER B: DISMISSIBLE SCRIM (Z-INDEX: 55) ░░                 │ ┌──────────────────────────────────────────────────┐ │
│  (rgba(28, 42, 57, 0.22) — Covers entire Layer C;               │ │ [DRAWER HEADER: FIXED (64px) — PADDING: 20px 32px] │ │
│   calms colonnade depth; intercepts clicks outside drawer;      │ │ 02 / EXHIBIT SPECIFICATION            [ × CLOSE ]│ │
│   not a keyboard tab stop; non-interactive to a11y tree)        │ │ (11px Akzidenz Medium +0.08em)        (44×44 hit)│ │
│                                                                 │ ├──────────────────────────────────────────────────┤ │
│  [◄ RETURN TO GALLERY]                                          │ │ [SCROLLABLE EDITORIAL BODY — PADDING: 32px 32px] │ │
│  (Layer C element; inert while drawer active)                   │ │                                                  │ │
│                                                                 │ │ INDIGO MANDARIN SHIRT                            │ │
│                                  ┌──────────────────────────┐   │ │ (Recoleta Regular 28px / Line Height 1.2)        │ │
│                                  │                          │   │ │ Handloom Plain Weave • Bengal Origin             │ │
│                                  │  3D GARMENT PROTAGONIST  │   │ │ (13px Akzidenz Regular #2C241E/70)               │ │
│                                  │  (Layer C visual scene;  │   │ │ ──────────────────────────────────────────────── │ │
│                                  │   framed at eye level    │   │ │ [SUPPLEMENTAL IMAGE RAIL: 3 BUTTONS (48×64px)]   │ │
│                                  │   along level horizon;   │   │ │ ┌──────────┐ ┌──────────┐ ┌──────────┐           │ │
│                                  │   balanced 3/4 angle;    │   │ │ │ [FRONT]  │ │ [BACK]   │ │ [MACRO]  │           │ │
│                                  │   natural daylighting    │   │ │ │ Pressed  │ │ Unpressed│ │ Unpressed│           │ │
│                                  │   accentuates weave)     │   │ │ └──────────┘ └──────────┘ └──────────┘           │ │
│                                  │                          │   │ │ (Active thumbnail: 2px solid #1C2A39 border)     │ │
│                                  └──────────────────────────┘   │ │                                                  │ │
│                                  ════════════════════════════   │ │ [TEXTILE CRAFT NARRATIVE]                        │ │
│                                  [MONOLITHIC LIME PEDESTAL]     │ │ Woven by master artisans in Phulia using un-     │ │
│                                                                 │ │ twisted desi cotton yarns on traditional pit-    │ │
│  ░░ LAYER B: DISMISSIBLE SCRIM ░░  ░░ LAYER B: DISMISSIBLE SCRIM│ │ looms. The fabric is hand-dipped eight times    │ │
│  (Clicking outside drawer            (Clicking outside drawer   │ │ in organic fermented indigo vats to produce      │ │
│   dismisses modal cleanly)            dismisses modal cleanly)  │ │ its deep, living patina.                         │ │
│                                                                 │ │ (15px Akzidenz Regular / Line Height 1.6)        │ │
│                                                                 │ │ ──────────────────────────────────────────────── │ │
│                                                                 │ │ [CONSTRUCTION MATRIX: TABULAR]                   │ │
│                                                                 │ │ Fiber Content ....... 100% Organic Handspun Cotton│ │
│                                                                 │ │ Weave Structure ..... Fine Plain Weave (100s)     │ │
│                                                                 │ │ Dye Process ......... Natural Indigo Fermentation │ │
│                                                                 │ │ Tailoring ........... French Seams, Bone Buttons │ │
│                                                                 │ │ Care ................ Cold Hand wash, Shade Dry  │ │
│                                                                 │ │ (13px Akzidenz Regular / Dot Leader Styling)     │ │
│                                                                 │ │ ──────────────────────────────────────────────── │ │
│                                                                 │ │ [SIZE SELECTION: DISCRETE BUTTONS (MIN 44×44px)] │ │
│                                                                 │ │ SELECT PROPORTION:                               │ │
│                                                                 │ │ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────────┐          │ │
│                                                                 │ │ │  01  │ │  02  │ │  03  │ │ 04 (OUT)│          │ │
│                                                                 │ │ └──────┘ └──────┘ └──────┘ └──────────┘          │ │
│                                                                 │ │ (Chip 02: Active Navy Fill #1C2A39 / White Text) │ │
│                                                                 │ │ (Chip 04: Disabled Strikethrough / Out of Stock) │ │
│                                                                 │ ├──────────────────────────────────────────────────┤ │
│                                                                 │ │ [COMMERCIAL ACTION BLOCK: FIXED BOTTOM (96px)]   │ │
│                                                                 │ │  ₹ 14,500 INR              SIZE 02 SELECTED      │ │
│                                                                 │ │  (15px Akzidenz Med)       (12px Akzidenz Meta)  │ │
│                                                                 │ │ ┌──────────────────────────────────────────────┐ │ │
│                                                                 │ │ │ [ ADD TO BAG ]                               │ │ │
│                                                                 │ │ └──────────────────────────────────────────────┘ │ │
│                                                                 │ │ (Primary Action Button — 48px Height — Navy)   │ │ │
│                                                                 │ └──────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┴──────────────────────────────────────────────────────┘
```

### B. Fixed vs. Scrollable Structural Zones
1. **Fixed Header Zone (Top `64px`):**
   - Stays anchored at top of drawer.
   - Background: Solid Paper (`#FAFAFA`) with hairline bottom border (`1px solid rgba(44, 36, 30, 0.08)`).
   - Contains Section Identification: `02 / EXHIBIT SPECIFICATION` (`11px Akzidenz Medium`, tracking `+0.08em`).
   - Contains Primary Explicit Close Trigger: `[ × CLOSE ]` with a strict `44×44px` interactive touch target.
2. **Scrollable Editorial Body (Flexible Middle Zone):**
   - Natural momentum vertical scrolling (`overflow-y: auto`, `-webkit-overflow-scrolling: touch`).
   - Padding: `32px` horizontal, `24px` top, `32px` bottom.
   - Houses the complete editorial narrative, imagery, and specifications.
   - Scrollbar: Whisper-thin `2px` track in `rgba(44,36,30,0.12)`, fading out when idle.
3. **Anchored Commercial Action Block (Bottom `96px`):**
   - Pinned to the bottom of the drawer viewport (`z-index: 62`).
   - Background: Solid Paper (`#FAFAFA`) with hairline top border (`1px solid rgba(44, 36, 30, 0.08)`).
   - Top Sub-row: Unit Price (`₹ 14,500 INR` in `font-ui-primary` `15px Medium`) paired with Active Selection Feedback (`SIZE 02 SELECTED` in `12px Meta`).
   - Primary Action Trigger: Full-width `[ ADD TO BAG ]` button (`48px` height, `#1C2A39` Navy ground, `#FAFAFA` Paper text).

### C. Layer B: Scrim Dismissal Surface
- **Materiality & Stacking:** A flat wash of `rgba(28, 42, 57, 0.22)` positioned at `z-index: 55`.
- **Hit-Testing Behavior:** Covers the entire viewport outside Layer A (`z-index: 60`). Intercepts all clicks outside the drawer and initiates dismissal without triggering any underlying navigation link.
- **Accessibility Isolation:** Layer B is not a focusable tab stop (`tabindex="-1"`) and is not announced to screen readers. Layer C beneath it is marked with the HTML `inert` attribute.

---

## 7. Information Hierarchy & Content Prioritization

### A. Information Classification Matrix

| Priority Tier | Element Name | Content Type | Visibility Rule | Classification |
|---|---|---|---|---|
| **Tier 1: Identity** | Garment Title | Editorial Heading | Mandatory | Illustrative placeholder (`Recoleta 28px`). |
| **Tier 1: Identity** | Origin & Technique Tag | Meta Label | Mandatory | Illustrative placeholder (`13px Akzidenz Regular`). |
| **Tier 2: Visual** | Supplemental Image Rail | Media Switcher | Mandatory (if assets exist) | Illustrative photographic views (Front, Back, Macro). |
| **Tier 2: Story** | Textile Craft Narrative | Curatorial Prose | Mandatory | Illustrative placeholder copy. |
| **Tier 3: Spec** | Construction Matrix | Tabular Key-Value | Mandatory | Illustrative placeholder specifications. |
| **Tier 3: Fit** | Size & Proportion Selector | Interactive Buttons | Mandatory | Illustrative placeholder sizing options (`01`, `02`, `03`, `04`). |
| **Tier 4: Commerce** | Unit Price | Monetary Display | Mandatory | Illustrative placeholder price. |
| **Tier 4: Commerce** | Add-to-Bag Action | Primary Button | Mandatory | Clear purchase-intent trigger (`48px` height). |
| **Tier 5: Auxiliary** | Care & Maintenance | Tabular Row | Secondary | Illustrative placeholder instructions. |
| **Tier 5: Auxiliary** | Sizing Guidance Link | Text Link | Conditional | Optional size guide modal trigger (deferred to future step). |
| **PROHIBITED** | Discount / Sale Badges | Marketing Cliché | **STRICTLY FORBIDDEN** | Violates unhurried luxury editorial restraint. |
| **PROHIBITED** | Urgency / Countdown Timers | E-commerce Cliché | **STRICTLY FORBIDDEN** | Violates brand philosophy. |
| **PROHIBITED** | Customer Star Ratings | Social Proof Cliché | **STRICTLY FORBIDDEN** | Inappropriate for haute-couture handloom art pieces. |
| **PROHIBITED** | Fabricated Artisan Stories | Speculative Text | **STRICTLY FORBIDDEN** | Factual technique only; no invented biographies. |

### B. Editorial Sequencing: Story Before Spec
The vertical flow deliberately leads the visitor through an aesthetic progression:
```
[ 1. IDENTITY ]  ──► Title & Handloom Provenance Tag
       │
[ 2. VISUALS ]   ──► Multi-Angle Visual Inspection (Macro Weave, Reverse Tailoring)
       │
[ 3. CRAFT ]     ──► Unhurried Weave & Fiber Narrative (Heritage & Human Loom Work)
       │
[ 4. SPECS ]     ──► Factual Construction & Material Matrix (Fiber, Dye, Seams)
       │
[ 5. PROPORTION] ──► Tactile Size Selection Buttons
       │
[ 6. INTENT ]    ──► Transparent Price & Add-to-Bag Action Pill
```

---

## 8. Product Content Architecture & Specification Schema

### Section 1: Drawer Header & Utility
- **Section Label:** `02 / EXHIBIT SPECIFICATION` (`font-meta-label`, `11px Akzidenz Medium`, tracking `+0.08em`, color `#2C241E`).
- **Close Trigger:** `[ × CLOSE ]` (`font-ui-primary`, `12px Akzidenz Medium`, color `#2C241E`, touch target `44×44px`).

### Section 2: Editorial Title & Provenance (Illustrative Placeholders)
- **Product Title:** e.g. `INDIGO MANDARIN SHIRT` (`font-title-h2`, `Recoleta Regular`, `28px` desktop / `24px` mobile, line height `1.2`, color `#2C241E`). *[Illustrative placeholder; formal SKU name to be supplied by future catalog data].*
- **Provenance Tag:** e.g. `Handloom Plain Weave • Phulia, Bengal Origin` (`font-body-secondary`, `13px Akzidenz Regular`, color `rgba(44, 36, 30, 0.7)`). *[Illustrative placeholder].*

### Section 3: Supplemental Multi-Angle Image Inspection
- **Rail Structure:** Horizontal thumbnail gallery containing 3 illustrative photographic views:
  1. `FRONT SILHOUETTE`
  2. `REVERSE TAILORING`
  3. `MACRO WEAVE DETAIL`
- **Thumbnail Dimensions:** `48px` width × `64px` height (3:4 aspect ratio).
- **Active Indicator:** `2px solid #1C2A39` outer border with `2px` white offset padding.
- **Default Inactive Border:** `1px solid rgba(44, 36, 30, 0.55)` (design target to maintain >= 3.0:1 UI boundary contrast against `#FAFAFA`; achieves 3.54:1).

### Section 4: Textile Craft & Weave Narrative (Illustrative Placeholder)
- **Curatorial Body Copy:** `font-body-primary` (`15px Akzidenz Regular` desktop / `14px` mobile, line height `1.6`, color `#2C241E`).
- **Editorial Length:** Structured for 2 brief paragraphs (`80` to `120` words total).
- **Tone:** Contemplative, material-forward, factual. Explains yarn spinning, loom setup, and tactile drape. *[Illustrative placeholder copy].*

### Section 5: Technical Construction & Material Matrix (Illustrative Placeholders)
Structured two-column tabular list with subtle dot leaders:
- `Fiber Composition` ........ `100% Organic Handspun Cotton`
- `Weave Structure` .......... `Fine Plain Weave (100s Count)`
- `Dye Technique` ............ `Natural Organic Indigo Fermentation`
- `Tailoring & Seams` ........ `French Seams, Hand-Turned Hem`
- `Hardware / Buttons` ....... `Carved Natural Horn / Bone Buttons`
- `Garment Care` ............. `Cold Hand Wash with Neutral Soap, Dry in Shade`
- **Typography:** Labels in `12px Akzidenz Medium` (uppercase, `+0.04em`); Values in `13px Akzidenz Regular`.

### Section 6: Sizing, Variant Availability & Guidance (Illustrative Placeholders)
- **Section Label:** `PROPORTION & SIZE (SELECT ONE)` (`11px Akzidenz Medium`, tracking `+0.08em`).
- **Size Selection Matrix:** Group of discrete single-select buttons:
  - `[ 01 / S ]` — Available (`Default / Unselected`)
  - `[ 02 / M ]` — Available (`Selected`)
  - `[ 03 / L ]` — Available (`Default / Unselected`)
  - `[ 04 / XL ]` — Out of Stock (`Disabled / Strikethrough`)
- **Button Dimensions:** Minimum `44px` height × `54px` width (enforcing strict `>= 44×44px` bounding box).
- **Button Styling:**
  - *Default:* `#FAFAFA` background, `1px solid rgba(44, 36, 30, 0.55)` border, `#2C241E` text.
  - *Selected:* `#1C2A39` Navy background, `1px solid #1C2A39` border, `#FAFAFA` Paper text.
  - *Disabled (Out of Stock):* `rgba(44, 36, 30, 0.04)` background, diagonal strikethrough, `#2C241E/30` text.

### Section 7: Commercial Action Block
- **Pricing Display:** `₹ 14,500 INR` (`font-ui-primary`, `15px Akzidenz Medium`, color `#2C241E`). *[Illustrative placeholder; actual price derived from catalog metadata].*
- **Selection Status Indicator:**
  - *No size picked:* `SELECT SIZE TO PROCEED` (`12px Akzidenz Medium`, color `#993333` Clay Red).
  - *Size picked:* `SIZE 02 SELECTED` (`12px Akzidenz Medium`, color `rgba(44,36,30,0.6)`).
- **Primary CTA Button:**
  - Label: `[ ADD TO BAG ]`
  - Dimensions: Full drawer width (`calc(100% - 64px)`), `48px` height, `0px` border radius (architectural crispness).
  - Visuals: `#1C2A39` Indigo Navy solid fill, `#FAFAFA` Paper text, `font-ui-primary` (`13px Akzidenz Medium`, tracking `+0.06em`).

### Handling Edge Cases in Content:
- **Long Product Descriptions:** Container permits smooth vertical scroll. Content is never artificially truncated with ellipses (`...`).
- **Incomplete Product Specifications:** Missing fields are quietly omitted from the Construction Matrix rather than rendering blank lines or raw `null`/`undefined` strings.
- **Unavailable Imagery:** In the event an image asset is absent, the thumbnail rail displays a neutral Linen tone box (`#E3DDD5`) with a 10px uppercase label (`NO PREVIEW`).

---

## 9. Supplemental Image Interaction & Multi-Angle Inspection

### A. Interaction Mechanics
1. **Selection Trigger:** Tapping or clicking any thumbnail in the rail immediately swaps the active detail photo displayed in the supplemental preview area.
2. **Drawer Isolation:** Supplemental image switching occurs **strictly within the 2D drawer container**. It does **not** trigger 3D WebGL camera rotations, does not re-render the 3D scene, and does not alter the spatial eye-level framing of the garment.
3. **Active State:** The active thumbnail receives an immediate high-contrast `2px solid #1C2A39` border with a `2px` white outline offset.
4. **Transition Dynamics:** Image swaps crossfade over a crisp `150ms` opacity transition, preventing harsh cuts while remaining instantaneous.

### B. Keyboard & Screen Reader Semantics
- **DOM Markup:** Grouped inside a `<div role="group" aria-label="Garment detail views" class="pdp-image-rail">`.
- **Keyboard Traversal:** Standard native button tab sequence. Users navigate between thumbnails using `Tab` / `Shift+Tab`.
- **Activation:** Pressing `Space` or `Enter` activates the focused thumbnail.
- **Accessible State:** Active thumbnail carries `aria-pressed="true"`; inactive thumbnails carry `aria-pressed="false"`.
- **Screen Reader Feedback:** Quiet status update communicates view change without conversational verbosity (e.g., *"Macro weave view displayed"*).

### C. Fallback Behavior on Asset Failure
- If a detail image fails to load (network drop or 404):
  - The drawer replaces the image surface with a neutral Linen block (`#E3DDD5`).
  - Renders a quiet curatorial label: `DETAIL PHOTOGRAPH UNAVAILABLE`.
  - The rest of the drawer (specs, pricing, Add-to-Bag) remains fully operable.

---

## 10. Commercial Intent Boundary & Add-to-Bag Recovery Lifecycle

### A. Strict Scope Boundaries
To preserve absolute project governance:
- **IN SCOPE:** The `[ ADD TO BAG ]` trigger, mandatory size validation, event-driven user-facing states, and recovery pathways (definitive failure and indeterminate outcome).
- **OUT OF SCOPE (DEFERRED TO STEP 07+):** Shopping Bag Drawer (`OVL-03`), quantity adjustments, line-item removal, order reviews, and inquiry forms.

### B. Validation Rules
- **Mandatory Size Selection:** A garment cannot be added to the bag without selecting a valid, in-stock size.
- **Pre-Selection Validation Failure:**
  - If the user clicks `[ ADD TO BAG ]` without choosing a size:
    - The action is prevented.
    - Keyboard focus shifts to the size selection button group.
    - The status text highlights in Clay Red (`#993333`): `PLEASE SELECT A PROPORTION`.
    - An accessible `aria-live="polite"` alert announces: *"Please select a size before adding to bag."*
- **Armed State:**
  - Once a valid size is selected, `[ ADD TO BAG ]` is fully armed.

### C. Complete Event-Driven State Lifecycle

```
COMPLETE STATE LIFECYCLE: [ADD TO BAG] ACTION
┌───────────────────────────────────────────────┐
│ S0: UNARMED / SELECTION REQUIRED              │ ──► Helper text: "SELECT SIZE TO PROCEED"
└───────────────────────┬───────────────────────┘
                        ▼ (User selects Size 02)
┌───────────────────────────────────────────────┐
│ S1: READY / ARMED                             │ ──► Button: [ ADD TO BAG ] (Navy #1C2A39 fill)
└───────────────────────┬───────────────────────┘
                        ▼ (User clicks button)
┌───────────────────────────────────────────────┐
│ S2: PROCESSING / IN-FLIGHT                    │ ──► Button: [ ADDING TO BAG... ] (Disabled;
│     (Awaiting client store confirmation)      │            aria-busy="true"; duplicate click blocked)
└───────────┬───────────────────────┬───────────┘
            │ Event: Confirmed      │ Event: Failure
            ▼                       ▼
┌─────────────────────────┐   ┌─────────────────────────────────────────┐
│ S3: CONFIRMED SUCCESS   │   │ S4: DEFINITIVE FAILURE                  │
│     Button: [✓ ADDED]   │   │     Button returns to [ RETRY ]         │
│     (HUD counter pulses)│   │     Non-destructive error message shown;│
│     Reverts to S1 after │   │     User selection remains 100% intact. │
│     transient display   │   └─────────────────────────────────────────┘
└─────────────────────────┘                 │
                                            ▼ Event: Network Drop / Interrupted
                              ┌─────────────────────────────────────────┐
                              │ S5: INDETERMINATE OUTCOME               │
                              │     Button: [ VERIFY BAG / RETRY ]      │
                              │     Alert: "Interrupted. Please check   │
                              │     bag before retrying to prevent dups"│
                              │     Selection preserved; no blind retry.│
                              └─────────────────────────────────────────┘
```

### D. Recovery Pathways & Duplicate Action Prevention
1. **Immediate Click Debounce:** Upon user click, the button enters `S2: Processing` immediately (`disabled`, `aria-busy="true"`). All further clicks are blocked until a definitive system event is returned.
2. **Definitive Failure Recovery (`S4`):** When the application confirms the request failed (e.g. out of stock or validation error), the button transitions to `[ RETRY ]` with an inline alert explaining the failure. The user's selected proportion is preserved.
3. **Indeterminate Outcome Recovery (`S5`):** If network connectivity drops or the response times out, the interface cannot determine whether the item was added. The system does **not** assume failure or blindly retry (which could duplicate bag entries). It displays an alert: *"Connection interrupted. Please verify your shopping bag before retrying."* with options to view the bag or retry explicitly.

---

## 11. Opening Lifecycle & Entry Choreography

```
ENTRY SEQUENCE:
[Step 04: Garment Inspection Vista]
  │  • Garment framed at eye level in 3/4 perspective
  │  • Action: User taps "[ Inspect Garment Details ⊕ ]" or plinth spec trigger
  ▼
[1. Stacking & Modal Activation]
  │  • Layer C (Background Canvas & HUD) marked `inert` and `aria-hidden="true"`
  │  • 3D canvas orbit/drag controls suspended
  ▼
[2. Layer B (Scrim) Mounts & Fades In]
  │  • Fades in over 300ms (rgba(28, 42, 57, 0.22))
  │  • Instantly in reduced-motion mode (0ms)
  ▼
[3. Layer A (Broadsheet Drawer) Glides In]
  │  • Glides smoothly over 350ms (cubic Bézier 0.16, 1, 0.3, 1)
  │  • Instantly in reduced-motion mode (0ms)
  ▼
[4. Focus Transfer & Concise Announcement]
  │  • Keyboard focus transfers to [ × CLOSE ] trigger
  │  • Screen reader: "Exhibit details dialog for Indigo Mandarin Shirt. Press Escape to close."
```

---

## 12. Dismissal Architecture & Stacking Relationships (`INT-14` Reconciled)

The Product Detail Drawer operates as an accessible modal overlay with clear, non-contradictory dismissal mechanics:

```
DISMISSAL HIERARCHY:
[1. PRIMARY: Explicit Close Trigger]   ──► [ × CLOSE ] button (Top Right of Drawer)
[2. KEYBOARD: Universal Escape Key]    ──► Pressing `Escape` anywhere inside drawer
[3. SECONDARY: Dismissible Scrim]      ──► Clicking Layer B scrim outside drawer
```

### A. Dismissal Execution & Focus Restoration Lifecycle
1. **Standard Motion Lifecycle:**
   - Dismissal trigger received (Close button, `Escape`, or Layer B scrim click).
   - Drawer glides off-screen (`300ms`, cubic Bézier `0.7, 0, 0.84, 0`) while Layer B scrim fades to 0 opacity (`250ms`).
   - At the completion of the dismissal animation, Layer A and Layer B are unmounted.
   - Layer C (Background Canvas and HUD) has `inert` and `aria-hidden` removed; canvas orbit controls resume.
   - Keyboard focus is **restored** to the originating spatial plinth trigger that opened the drawer.
2. **Reduced-Motion Lifecycle (`prefers-reduced-motion: reduce`):**
   - Dismissal trigger received.
   - Drawer and scrim are unmounted **instantaneously** (`0ms`, direct cut).
   - Layer C is restored to interactive state immediately.
   - Keyboard focus is **restored immediately** to the originating spatial plinth trigger.

### B. State Continuity on Dismissal
- Dismissal **never resets the 3D camera position**, never deselects the active exhibit plinth, and never clears existing bag contents.
- If the user re-opens the drawer for the same garment in the same session, their previously selected size remains remembered.

---

## 13. Tablet Adaptation (768px – 1023px)

### A. Non-Overlapping Viewport Classification
To ensure architectural consistency:
- `1024px` and above is strictly governed by **Desktop** architecture.
- `768px–1023px` is strictly governed by **Tablet** architecture.
- `320px–767px` is strictly governed by **Mobile** architecture.

### B. Width-Governed Tablet Architectural Modes
- **Wide Tablet (`834px–1023px`):**
  - Side-by-side split is maintained with a constrained drawer width of `380px–400px`.
  - **Spatial Composition Objective:** Ensure the 3D garment's 3/4 silhouette, drape, and horizon remain unclipped and visually centered within the remaining `434px–623px` spatial canvas. No arbitrary camera offset percentage is imposed; framing adapts to maintain clear silhouette margins.
- **Narrow Tablet (`768px–833px`):**
  - Side-by-side splitting under `834px` crowds typography and compresses the garment silhouette.
  - Viewports below `834px` transition to the **curated bottom sheet model**, ensuring the garment occupies the upper central vista without lateral compression.

---

## 14. Mobile Adaptation (320px – 767px): Independent Responsive Composition

### A. Coherent Viewport & Dynamic Geometry Model
The mobile viewport uses dynamic viewport units (`100dvh`) to accommodate browser chrome changes (such as expanding or collapsing address bars). The bottom sheet operates as an **overlay** on top of the mounted 3D spatial canvas (the spatial canvas does not reflow):

```
COHERENT MOBILE VIEWPORT GEOMETRY (100dvh):
┌─────────────────────────────────────────────────────────────────────────┐
│ 1. INITIAL PRESENTATION STATE (100dvh total):                           │
│ ┌─────────────────────────────────────────────────────────────────────┐ │
│ │ UPPER GARMENT CONTEMPLATION ZONE: 50dvh                             │ │
│ │ • 3D garment silhouette, neckline & natural skylight visible        │ │
│ ├─────────────────────────────────────────────────────────────────────┤ │
│ │ CURATORIAL BOTTOM SHEET (INITIAL STATE): 50dvh                      │ │
│ │ • Header, Title, Thumbnails, and Sizing summary visible             │ │
│ │ (Sum: 50dvh + 50dvh = 100dvh — Consistent viewport geometry)        │ │
│ └─────────────────────────────────────────────────────────────────────┘ │
│                                                                         │
│ 2. EXPANDED SHEET STATE (Upon upward scroll or drag):                   │
│ ┌─────────────────────────────────────────────────────────────────────┐ │
│ │ TOP BAR PEEK ZONE: calc(100dvh - Max Sheet Height)                  │ │
│ │ • Leaves fixed 60px HUD header band clear; prevents notch collisions│ │
│ ├─────────────────────────────────────────────────────────────────────┤ │
│ │ CURATORIAL BOTTOM SHEET (MAX EXPANDED HEIGHT): calc(100dvh - 60px)  │ │
│ │ • Full craft narrative, complete construction table, and action bar │ │
│ └─────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### B. Mobile Gesture Conflicts & Short-Height Viewports
1. **Initial State (`50dvh`):** When opened, the sheet anchors at `50dvh`. The upper `50dvh` remains unobstructed for immediate garment visual reference.
2. **Expansion Triggers:** Upward dragging on the sheet header or scrolling upward within the sheet smoothly expands it to its maximum height (`calc(100dvh - 60px)`).
3. **Scroll vs. Drag Conflict Resolution:**
   - On the header drag handle: Dragging up expands; dragging down collapses/dismisses.
   - On the content body: When expanded, vertical dragging scrolls broadsheet content. Downward dragging only collapses or dismisses the sheet when content scroll is at the top (`scrollTop === 0`).
4. **Short-Height Viewports (`< 500px` height):**
   - On short mobile landscape viewports, vertical splitting is avoided. The sheet mounts as a full-height overlay (`100dvh`) with an immediate, high-contrast close trigger and optimized scrollable layout.
5. **HUD Dock Masking:** The 48px mobile bottom HUD dock (mode/audio toggles) is **automatically masked behind Layer B scrim** (`z-index: 40`), completely suppressed from touch hit-testing and keyboard order while the sheet is active.

### C. Mobile Wireframe Diagram (Initial State — 50dvh / 50dvh)
```
┌─────────────────────────────────────────────────────────────────────────┐
│ [LAYER C: MOBILE TOP HUD (60px) — INERT WHILE DRAWER ACTIVE — Z-INDEX: 50]│
│  ❖ GALLERY ▾                     M I T T I K Ā                   BAG(0) │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ░░ UPPER VIEWPORT: GARMENT CONTEMPLATION ZONE (50dvh) ░░               │
│                                                                         │
│                       ┌─────────────────────┐                           │
│                       │  GARMENT SILHOUETTE │                           │
│                       │  (Neckline, drape & │                           │
│                       │   natural daylight  │                           │
│                       │   remain visible)   │                           │
│                       └─────────────────────┘                           │
│                                                                         │
├─────────────────────────────────────────────────────────────────────────┤
│ [LAYER A: CURATORIAL BOTTOM SHEET: INITIAL HEIGHT 50dvh — Z-INDEX: 60]  │
│ ┌─────────────────────────────────────────────────────────────────────┐ │
│ │                  ═════ [SWIPE DRAG HANDLE] ═════                    │ │
│ │                                                                     │ │
│ │  02 / EXHIBIT SPECIFICATION                             [ × CLOSE ] │ │
│ │  (11px Akzidenz Medium)                                  (44×44 hit)│ │
│ ├─────────────────────────────────────────────────────────────────────┤ │
│ │ [SCROLLABLE CONTENT BODY]                                           │ │
│ │                                                                     │ │
│ │  INDIGO MANDARIN SHIRT                                              │ │
│ │  (Recoleta Regular 24px)                                            │ │
│ │  Handloom Plain Weave • Bengal Origin                               │ │
│ │                                                                     │ │
│ │  [THUMBNAIL STRIP: HORIZONTAL SCROLL (44×56px)]                     │ │
│ │  ┌─────────┐  ┌─────────┐  ┌─────────┐                              │ │
│ │  │ [FRONT] │  │ [BACK]  │  │ [MACRO] │                              │ │
│ │  └─────────┘  └─────────┘  └─────────┘                              │ │
│ │                                                                     │ │
│ │  [PROPORTION & SIZE (SELECT ONE)]                                   │ │
│ │  ┌──────┐    ┌──────┐    ┌──────┐    ┌──────────┐                   │ │
│ │  │  01  │    │  02  │    │  03  │    │ 04 (OUT) │                   │ │
│ │  └──────┘    └──────┘    └──────┘    └──────────┘                   │ │
│ ├─────────────────────────────────────────────────────────────────────┤ │
│ │ [STICKY ACTION BAR: PADDED THUMB ZONE (80px)]                       │ │
│ │  ₹ 14,500 INR                                    SIZE 02 SELECTED   │ │
│ │ ┌─────────────────────────────────────────────────────────────────┐ │ │
│ │ │ [ ADD TO BAG ]                                                  │ │ │
│ │ └─────────────────────────────────────────────────────────────────┘ │ │
│ └─────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 15. Persistent HUD Integration & Modal Layer Architecture

### A. The Three Conceptual Layers
```
STACKING & INTERACTION MATRIX:
┌─────────┬──────────────────────┬─────────┬───────────────────────────────────────────┐
│ Layer   │ System Role          │ Z-Index │ Interactive & Accessibility Status        │
├─────────┼──────────────────────┼─────────┼───────────────────────────────────────────┤
│ Layer A │ Active Modal Drawer  │ 60      │ Fully interactive; Focus contained; ARIA  │
│         │ (Broadsheet Overlay) │         │ dialog active; Screen-reader accessible.  │
├─────────┼──────────────────────┼─────────┼───────────────────────────────────────────┤
│ Layer B │ Dismissible Scrim    │ 55      │ Pointer-dismissible overlay; Intercepts   │
│         │ (Backdrop Surface)   │         │ all clicks outside Layer A; Non-tabbable; │
│         │                      │         │ NOT an interactive a11y element.          │
├─────────┼──────────────────────┼─────────┼───────────────────────────────────────────┤
│ Layer C │ Background Scene &   │ 50      │ Visually preserved beneath Layer B;       │
│         │ Persistent HUD       │         │ Marked `inert` and `aria-hidden="true"`;  │
│         │                      │         │ Cannot receive keyboard focus or clicks.  │
└─────────┴──────────────────────┴─────────┴───────────────────────────────────────────┘
```

### B. Hit-Testing & Pointer Dismissal
- Clicking anywhere on the visible backdrop strikes Layer B (`z-index: 55`).
- Layer B immediately initiates modal dismissal (`INT-14`), unmounting Layer A and Layer B, removing `inert` from Layer C, and returning focus cleanly to the originating plinth trigger.
- Clicks cannot pass through Layer B to activate Layer C navigation links or wordmarks while the drawer is active.

---

## 16. Accessibility Architecture & WCAG 2.2 AA Design Requirements

> **COMPLIANCE DISCLAIMER:** Full accessibility compliance cannot be claimed without formal end-to-end browser and screen-reader validation. The following represent **mandatory architectural design requirements** governing wireframing and engineering:

### A. Semantic Structure & ARIA Landmark
```html
<aside 
  id="product-detail-drawer" 
  role="dialog" 
  aria-modal="true" 
  aria-labelledby="pdp-garment-title" 
  aria-describedby="pdp-dialog-summary"
  class="mittika-drawer-broadsheet">
  
  <!-- Concise Screen-Reader Description (Avoids Reading Entire Narrative on Open) -->
  <p id="pdp-dialog-summary" class="sr-only">
    Exhibit specifications and craft details. Press Escape to close.
  </p>

  <!-- Fixed Header -->
  <header class="pdp-header">
    <span id="pdp-meta-label" class="pdp-meta">02 / EXHIBIT SPECIFICATION</span>
    <button 
      type="button" 
      class="pdp-close-trigger" 
      aria-label="Close product details for Indigo Mandarin Shirt">
      × CLOSE
    </button>
  </header>

  <!-- Scrollable Body -->
  <div class="pdp-body">
    <h2 id="pdp-garment-title" class="pdp-title">INDIGO MANDARIN SHIRT</h2>
    <p id="pdp-provenance" class="pdp-provenance">Handloom Plain Weave • Bengal Origin</p>
    
    <!-- Supplemental Images: Native Buttons -->
    <div role="group" aria-label="Garment detail views" class="pdp-image-rail">
      <button type="button" aria-pressed="true" aria-label="Front silhouette view">...</button>
      <button type="button" aria-pressed="false" aria-label="Reverse tailoring view">...</button>
      <button type="button" aria-pressed="false" aria-label="Macro weave detail">...</button>
    </div>

    <!-- Craft Narrative (Structured for self-paced reading) -->
    <div id="pdp-craft-narrative" class="pdp-narrative">...</div>

    <!-- Sizing Matrix: Discrete Accessible Buttons -->
    <fieldset class="pdp-sizing-group">
      <legend class="pdp-legend">Select Proportion</legend>
      <div role="group" aria-label="Available proportions">
        <button type="button" aria-pressed="false" aria-label="Size 01">01</button>
        <button type="button" aria-pressed="true" aria-label="Size 02">02</button>
        <button type="button" aria-pressed="false" aria-label="Size 03">03</button>
        <button type="button" disabled aria-label="Size 04, Out of Stock">04</button>
      </div>
    </fieldset>
  </div>

  <!-- Anchored Action Bar -->
  <footer class="pdp-footer">
    <div class="pdp-price-row">
      <span class="pdp-price">₹ 14,500 INR</span>
      <span class="pdp-size-status">SIZE 02 SELECTED</span>
    </div>
    <button 
      type="button" 
      class="pdp-add-to-bag-cta" 
      aria-label="Add Indigo Mandarin Shirt in Size 02 to shopping bag">
      ADD TO BAG
    </button>
  </footer>
</aside>
```

### B. Keyboard Interaction & Focus Containment
1. **Focus Entry:** When the drawer mounts, keyboard focus transfers automatically to the primary close control (`[ × CLOSE ]`).
2. **Focus Containment (Trap):** While the dialog is active, pressing `Tab` cycles exclusively through:
   `[ × CLOSE ]` ──► `[Thumbnails 1–3]` ──► `[Size Buttons 01–03]` ──► `[ ADD TO BAG ]` ──► `[ × CLOSE ]`.
   Focus cannot escape into Layer C (which is marked `inert`).
3. **Focus Restoration:** Upon closing (via Close button, `Escape`, or Layer B scrim click), focus is **strictly restored** to the originating spatial plinth trigger.
4. **Universal Keyboard Dismissal:** Pressing `Escape` at any point dismisses the drawer instantly and restores focus.

### C. Screen Reader Announcements
- An `aria-live="polite"` region communicates essential state transitions concisely:
  - *On Open:* "Exhibit details dialog for Indigo Mandarin Shirt. Press Escape to close."
  - *On Size Selection:* "Size 02 selected."
  - *On Processing:* Button communicates `aria-busy="true"` with label "Adding to bag...".
  - *On Confirmed Success:* "Added Indigo Mandarin Shirt in Size 02 to shopping bag."
  - *On Failure:* "Unable to add to bag. [Error reason]."
  - *On Indeterminate:* "Connection interrupted. Please verify your shopping bag before retrying."

### D. Contrast Targets & Luminance Calculations

> **COMPOSITING ASSUMPTION:** Where transparency is involved, relative luminance ($L$) is calculated by compositing the foreground color over the solid background (`#FAFAFA` Paper, $L \approx 0.955$) using standard alpha-blending: $C_{comp} = \alpha C_{fg} + (1 - \alpha) C_{bg}$. The standard WCAG formula $(L_1 + 0.05) / (L_2 + 0.05)$ is applied.

| Interface Element | Foreground Color | Background Surface | Contrast Ratio | WCAG 2.2 Target | Status / Constraint |
|---|---|---|---|---|---|
| **Primary Text** | `#2C241E` | `#FAFAFA` (Paper) | **14.60 : 1** | >= 4.5 : 1 (Normal Text) | Target Exceeded |
| **Secondary Subhead** | `rgba(44,36,30,0.70)`| `#FAFAFA` (Paper) | **5.58 : 1** | >= 4.5 : 1 (Normal Text) | Target Exceeded |
| **Primary Button Ground** | `#1C2A39` (Navy) | `#FAFAFA` (Paper) | **13.98 : 1** | >= 3.0 : 1 (UI Component) | Target Exceeded |
| **Primary Button Text** | `#FAFAFA` (Paper) | `#1C2A39` (Navy) | **13.98 : 1** | >= 4.5 : 1 (Normal Text) | Target Exceeded |
| **Selected Size Chip** | `#1C2A39` (Navy) | `#FAFAFA` (Paper) | **13.98 : 1** | >= 3.0 : 1 (UI Component) | Target Exceeded |
| **Active Thumbnail Border**| `#1C2A39` (Navy) | `#FAFAFA` (Paper) | **13.98 : 1** | >= 3.0 : 1 (UI Component) | Target Exceeded |
| **Unselected Chip Border** | `rgba(44,36,30,0.55)`| `#FAFAFA` (Paper) | **3.54 : 1** | >= 3.0 : 1 (UI Component) | Target Exceeded |
| **Decorative Hairline** | `rgba(44,36,30,0.20)`| `#FAFAFA` (Paper) | **1.49 : 1** | Decorative only | Does not convey state |

*Note: The unselected chip border specifies an opacity of 0.55 (`rgba(44, 36, 30, 0.55)` composited as RGB (137, 132, 129), luminance 0.2341), achieving a contrast ratio of 3.54:1 against `#FAFAFA` Paper, safely exceeding the 3.0:1 non-text contrast requirement for standalone interactive boundaries.*

---

## 17. Reduced-Motion Considerations (`prefers-reduced-motion: reduce`)

For users with vestibular disorders or explicit system preferences:
- **Instant Cut Transitions:** Slide animations along the horizontal or vertical axes are disabled. The drawer and Layer B scrim appear and disappear instantaneously (`0ms`).
- **Camera Freeze:** The background 3D camera remains completely static; zero interpolation occurs.
- **Immediate Focus Restoration:** Focus is restored immediately upon dismissal without waiting for an animation lifecycle.
- **Functional & Content Parity:** All keyboard containment, screen-reader cues, and form logic remain functionally equivalent.

---

## 18. Error Handling, Edge Cases & Recovery States

| State Code | Scenario | Interface & System Response | Recovery Pathway |
|---|---|---|---|
| **E1** | Product Data Incomplete | Omit missing fields from Construction Matrix. Never render raw `null` or broken lines. | Render available text cleanly. |
| **E2** | Supplemental Image Asset 404 | Replace failed thumbnail with neutral Linen block (`#E3DDD5`) labeled `IMAGE UNAVAILABLE`. | Rest of drawer remains fully operable. |
| **E3** | Inventory / Sizing Unavailable | Render disabled button: `[ SIZING CURRENTLY UNAVAILABLE ]`. Helper text informs visitor piece is unavailable. | Inquiries deferred strictly to atelier service in Step 09 (`OVL-05`). No drawer fabricated. |
| **E4** | Click Add-to-Bag Without Size | Highlight size label in Clay Red (`#993333`); focus shifts to first size button; live announcement triggered. | User selects size to arm button. |
| **E5** | Rapid Multiple Clicks | Button is synchronously disabled upon first click (`aria-busy="true"`). Duplicate dispatches prevented. | Only one dispatch processed. |
| **E6** | Request or Network Failure | Interface displays non-destructive error alert (`role="alert"`); user's selected size is preserved; button reverts to `[ RETRY ]`. | User clicks retry without reselecting size. |
| **E7** | Indeterminate / Timeout | Interface alerts user of connection interruption; avoids blind retry; offers bag check and explicit retry action. | Prevents accidental duplicate cart entries. |

---

## 19. Non-Spatial and WebGL Fallback Behavior

The Product Detail Drawer is architecturally decoupled from the 3D WebGL renderer.

### A. Fallback Invocation from Editorial Index (`VIEW-01`)
- When exploring via the 2D Editorial Index lookbook grid:
  - Clicking any product card slides open the **exact same Product Detail Drawer (`OVL-02`)**.
  - The 2D lookbook grid serves as Layer C; Layer B scrim softens the grid rows.
  - Dismissing the drawer returns focus directly to the originating product card on the grid.

### B. Total WebGL Context Loss / Incompatible Device
- If WebGL crashes, fails feature detection, or context is lost:
  - The application safely falls back to the Editorial Index (`VIEW-01`).
  - The Product Detail Drawer functions over standard HTML/CSS DOM surfaces.
  - Information parity is preserved across all textile specifications, thumbnail views, and commerce actions.

---

## 20. State Continuity & User-Facing Expectations

Rather than mandating internal store implementation architectures, the interface honors clear user-facing continuity expectations:

| User Scenario | User-Facing Continuity Expectation |
|---|---|
| **Drawer Opens** | Spatial camera maintains eye-level 3/4 framing; active exhibit plinth remains established; existing bag count is preserved; canvas orbit controls are suspended. |
| **Thumbnail Clicked** | Supplemental view updates inside drawer; active garment, selected size, and scroll position remain completely intact. |
| **Size Button Clicked** | Selected proportion is visibly active; Add-to-Bag button becomes armed; active image and scroll position are unaffected. |
| **Drawer Dismissed** | Focus returns cleanly to originating spatial plinth; active exhibit selection is preserved; camera remains steady. |
| **Drawer Re-Opened** | If the user re-opens the drawer for the same garment in the same session, their previously selected proportion remains remembered. |

---

## 21. Explicit Assumptions & Baseline Data

### A. Repository Visual Assets (Verified on Disk)
The following visual assets physically exist in the workspace and provide the visual foundation:
- 14 Garment PNG renders (`/3D VIEWS`)
- 3 Editorial Model portrait PNGs (`/3 MODELS`)
- 5 Material Craft PNGs (`/MATERIALS`)
- 9 Editorial Video sequences (`/VIDEO`)

### B. Illustrative Placeholders (Unverified Catalog Data)
The following elements are strictly **illustrative placeholders** used to model wireframe hierarchy and typography:
- Specific Garment Titles (e.g. `Indigo Mandarin Shirt`, `Navy Slub Suit`, `Red Matka Silk Suit`)
- Specific Textile Technical Claims (e.g. `100s count desi cotton`, `8-dip organic fermentation`)
- Specific Geographic Provenance details (e.g. `Phulia, Bengal Origin`)
- Sizing System Codes (e.g. `01`, `02`, `03`, `04`)
- Specific Commercial Prices (e.g. `₹ 14,500 INR`)
- Stock availability values

*Formal catalog copy, verified SKU metadata, and commercial inventory will be finalized during Stage 08 (Product Experience).*

---

## 22. Unresolved Decisions (Deferred to Subsequent Steps)

1. **Bespoke Measurement Flow:** Whether bespoke tailoring requests allow custom measurements within the product drawer or route to an atelier inquiry form is deferred to Step 09 (`OVL-05`).
2. **International Currency Conversion:** Multi-currency display (`INR`, `USD`, `EUR`, `GBP`) is deferred to global commerce finalization in Stage 08.
3. **High-Fidelity Scrim Calibration:** Precise visual opacity and color tint will be finalized during Stage 08 visual design against rendered 3D scene lighting.

---

## 23. Scope Boundaries & Strict Exclusions

```
SCOPE BOUNDARY MATRIX (STEP 05B):
┌───────────────────────────────────────────────┬───────────────────────────────────────────────┐
│ PERMITTED IN STEP 05B                         │ STRICTLY EXCLUDED & DEFERRED                  │
├───────────────────────────────────────────────┼───────────────────────────────────────────────┤
│ • Detailed structural wireframe layouts       │ • React / TypeScript / CSS implementation     │
│ • Fixed vs. scrollable region definitions     │ • Three.js / R3F shaders or camera code       │
│ • Multi-angle image switcher mechanics        │ • Shopping Bag Drawer line items (Step 07)    │
│ • Size button states and validation rules     │ • Order Review & Inquiry forms (Steps 08–09)  │
│ • Add-to-Bag trigger & feedback states        │ • Payment gateway / Stripe integration        │
│ • Desktop, Tablet, and Mobile adaptations     │ • High-fidelity typography rendering / assets │
│ • Accessibility design requirements & ARIA    │ • Altering previously approved Steps 01–04    │
└───────────────────────────────────────────────┴───────────────────────────────────────────────┘
```

---

## 24. Acceptance Criteria & Quality Checklist

- [x] **Mobile Geometry Coherence:** Mobile bottom sheet defined with progressive disclosure (Initial `50dvh` / `50dvh` garment zone; Max Expanded height `calc(100dvh - 60px)`) with dynamic viewport adaptation and short-viewport considerations.
- [x] **Add-to-Bag Lifecycle:** Complete event-driven state machine (`Ready` → `Processing` → `Confirmed Success`, `Definitive Failure`, or `Indeterminate Outcome`) with duplicate click prevention and selection safety.
- [x] **Three-Layer Modal Stacking:** Layer A (active modal drawer), Layer B (dismissible pointer scrim), and Layer C (inert background canvas and HUD) unambiguously specified.
- [x] **Width-Governed Breakpoints:** Desktop (`1024px+`), Tablet (`768px–1023px`), and Mobile (`320px–767px`) strictly classified without overlaps; narrow tablet (`<834px`) transitions to bottom sheet.
- [x] **Scope Discipline on Inquiries:** Sizing unavailability communicated via disabled button and atelier guidance; zero inquiry drawers fabricated (deferred to Step 09).
- [x] **Decoupled Backend Assumptions:** Specified interface-level failure and recovery expectations without assuming specific background sync or persistence mechanisms.
- [x] **Decoupled Action Timing:** Removed arbitrary duration dependencies (`200ms`, `400ms`, `1200ms`); interface handles fast and slow network responses gracefully.
- [x] **Product Data Honesty:** Visual assets audited against disk; specific titles, fabrics, origins, and prices consistently labeled as illustrative placeholders.
- [x] **Recalculated Contrast Targets:** Relative luminance and compositing calculations verified; border requirements explicitly stated; absolute compliance claims removed.
- [x] **Consistent Keyboard Models:** Native button models applied across close trigger, image views, and size selections; focus containment verified.
- [x] **Concise Screen Reader Initialization:** `aria-describedby` points to concise summary, preventing verbose initial narrative reading.
- [x] **Zero Implementation Drift:** Zero production code, zero shader logic, zero modifications to approved steps.

---

*This authoritative structural wireframe specification establishes the revised layout, information architecture, interaction states, accessibility provisions, and responsive adaptations for Step 05B (Product Detail Drawer). Status: FINAL TARGETED REVISION — AWAITING FORMAL REVIEW.*
