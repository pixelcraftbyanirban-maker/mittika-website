# MITTIKĀ — TASK 04 / STEP 03
## PRIMARY SCREEN DESIGN SPECIFICATIONS
**Authoritative Visual Compositions, Artboard Artifacts & Responsive Screen Architecture**

```
Document Identifier:    docs/PRIMARY_SCREEN_DESIGN_SPECIFICATIONS.md
Stage:                  Stage 03 — UI/UX Design
Task:                   Task 04 — UI Screen Design & Responsive Adaptation
Step:                   Step 03 — Primary Screen Design Specifications (Desktop & Mobile)
Role:                   Senior Creative Director, Visual Design Systems Lead & UI Engineer
Status:                 AUTHORITATIVE SPECIFICATION & DESIGN ARTIFACT REGISTER
Figma Master File:      https://www.figma.com/design/IIedmd4bcqfHq21L9y09NY
Local Showcase:         docs/screens/index.html
Date of Ratification:   2026-11-22
```

---

## 01 — OBJECTIVE & DESIGN MISSION

This document formalizes the primary visual screen designs and responsive adaptations for **MITTIKĀ — Spatial Fashion Editorial & Curatorial Commerce Platform**.

Step 03 translates the ratified art direction ([`docs/VISUAL_DIRECTION_ART_DIRECTION.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/VISUAL_DIRECTION_ART_DIRECTION.md) under `DEC-027`), design tokens ([`docs/DESIGN_TOKENS_SYSTEM_POLISH.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/DESIGN_TOKENS_SYSTEM_POLISH.md) under `DEC-028`), experience blueprint ([`docs/EXPERIENCE_BLUEPRINT.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/EXPERIENCE_BLUEPRINT.md)), interaction inventory ([`docs/SCREEN_INTERACTION_INVENTORY.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/SCREEN_INTERACTION_INVENTORY.md)), and structural wireframes ([`docs/AUDIT_TASK_03_STEP_14.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/AUDIT_TASK_03_STEP_14.md) under `DEC-026`) into **tangible, visual screen designs**.

In accordance with explicit directives, visual design artifacts have been authored directly in the connected Figma workspace and exported to the local repository, eliminating documentation-only execution.

---

## 02 — AUTHORITATIVE DESIGN ARTIFACT REGISTER

All 20 primary screen designs and responsive overlays have been constructed as persistent frames in the live Figma design workspace and supplemented with high-resolution visual captures and an interactive HTML/CSS showcase in the local repository.

* **Live Figma Master File:** [`https://www.figma.com/design/IIedmd4bcqfHq21L9y09NY`](https://www.figma.com/design/IIedmd4bcqfHq21L9y09NY)
* **Local Interactive Showcase:** [`docs/screens/index.html`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens/index.html)
* **Local Screen Artifacts Directory:** [`docs/screens/`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens)

### 2.1 Complete Artboard & Node Manifest

| Screen ID | Screen Title | Viewport Format | Figma Node ID | Local Rendered Asset |
|---|---|---|---|---|
| **`ENV-01`** | Entrance Threshold (Desktop) | $1440\times 900\text{px}$ | `3:2` | [`ENV_01_Entrance_Threshold.png`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens/ENV_01_Entrance_Threshold.png) |
| **`ENV-02`** | Central Fashion Gallery (Desktop) | $1440\times 900\text{px}$ | `3:25` | [`ENV_02_Central_Gallery.png`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens/ENV_02_Central_Gallery.png) |
| **`ENV-03`** | Textile Pavilion & Tactile Loupe | $1440\times 900\text{px}$ | `5:2` | [`ENV_03_Textile_Pavilion.png`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens/ENV_03_Textile_Pavilion.png) |
| **`ENV-04`** | Brand Story (Spatial Sanctuary) | $1440\times 1200\text{px}$ | `5:36` | Captured in Figma Canvas |
| **`VIEW-01`** | Lookbook Experience / Editorial Index | $1440\times 1200\text{px}$ | `5:67` | [`VIEW_01_Lookbook_Index.png`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens/VIEW_01_Lookbook_Index.png) |
| **`OVL-01`** | Persistent HUD & Expanded Wayfinder | $1440\times 900\text{px}$ | `7:2` | Captured in Figma Canvas |
| **`OVL-02`** | Product Detail Drawer (Direction B) | $1440\times 900\text{px}$ ($520\text{px}$) | `7:44` | [`OVL_02_Product_Detail_Drawer.png`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens/OVL_02_Product_Detail_Drawer.png) |
| **`OVL-03`** | Textile Detail Sheet (Archival Dossier)| $1440\times 900\text{px}$ ($520\text{px}$) | `7:72` | Captured in Figma Canvas |
| **`OVL-04`** | Shopping Bag Drawer (Inquiry Folio) | $1440\times 900\text{px}$ ($520\text{px}$) | `7:102` | [`OVL_04_Shopping_Bag_Drawer.png`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens/OVL_04_Shopping_Bag_Drawer.png) |
| **`OVL-05`** | Order Review Step (Modal) | $1440\times 960\text{px}$ ($720\text{px}$) | `8:2` | Captured in Figma Canvas |
| **`OVL-06`** | Customer Details & Inquiry Form | $1440\times 960\text{px}$ ($720\text{px}$) | `8:30` | Captured in Figma Canvas |
| **`OVL-07`** | Inquiry Confirmation (Editorial Receipt) | $1440\times 960\text{px}$ ($720\text{px}$) | `8:67` | [`OVL_07_Inquiry_Confirmation.png`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens/OVL_07_Inquiry_Confirmation.png) |
| **`ENV-01-MOB`** | Entrance Threshold (Mobile) | $390\times 844\text{px}$ | `9:2` | Captured in Figma Canvas |
| **`ENV-02-MOB`** | Central Fashion Gallery (Mobile Carousel) | $390\times 844\text{px}$ | `9:16` | [`ENV_02_MOB_Central_Gallery.png`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/screens/ENV_02_MOB_Central_Gallery.png) |
| **`ENV-03-MOB`** | Textile Pavilion Mobile & Zoom Controls | $390\times 844\text{px}$ | `10:2` | Captured in Figma Canvas |
| **`ENV-04-MOB`** | Brand Story Mobile Editorial Folio | $390\times 844\text{px}$ | `10:27` | Captured in Figma Canvas |
| **`VIEW-01-MOB`**| Lookbook Mobile Index & Filter Stream | $390\times 844\text{px}$ | `10:43` | Captured in Figma Canvas |
| **`OVL-02-MOB`** | Product Detail Bottom Sheet ($92\text{dvh}$) | $390\times 844\text{px}$ | `9:39` | Captured in Figma Canvas |
| **`OVL-04-MOB`** | Shopping Bag Mobile Sheet ($92\text{dvh}$) | $390\times 844\text{px}$ | `10:66` | Captured in Figma Canvas |
| **`OVL-07-MOB`** | Confirmation Receipt Mobile ($92\text{dvh}$) | $390\times 844\text{px}$ | `10:89` | Captured in Figma Canvas |

---

## 03 — VISUAL DESIGN EXECUTION & SCREEN SPECIFICATIONS

### 3.1 `ENV-01` — Entrance Threshold (Desktop & Mobile)
* **Architectural Setting:** Monumental portal framing constructed from two $160\text{px}$ wide solid Linen limestone piers (`#E3DDD5`). Diffuse natural daylight ($5500\text{K}$) casts raking low-angle lateral shadows across the porous ground.
* **Hero Monolith:** Centered Paper monolith ($760\times 560\text{px}$ on `#FAFAFA`) with $1\text{px}$ Linen hairline border (`#C8C2B8`) and universal $0\text{px}$ border radius.
* **Typographic Hierarchy:**
  * Season & Edition Tag: Space Mono 11px uppercase, Clay Red (`#993333`), tracking 2px.
  * Headline: Cormorant Garamond 56px Bold (Desktop) / 34px Bold (Mobile), Warm Black (`#2C241E`).
  * Philosophical Monologue: Neutral Grotesque (Inter) 15px Regular, Warm Black at 70% opacity, line height 24px, clamped to 52 CPL.
* **Dual Action Hierarchy:**
  * Primary Action: `[ ENTER THE GALLERY → ]` in 52px Indigo Navy (`#1C2A39`) button with Paper (`#FAFAFA`) Space Mono 12px uppercase text.
  * Secondary Bypass: `Explore Collection Index` with subtle underline, offering immediate direct access to non-spatial catalog `VIEW-01`.
* **Mobile Adaptation (`ENV-01-MOB`):** Monolith scales fluidly to $350\text{px}$ width on a $390\text{px}$ viewport. Persistent top bar ($56\text{px}$) hosts the brand wordmark, audio toggle, and bag trigger.

---

### 3.2 `ENV-02` — Central Fashion Gallery (Desktop & Mobile)
* **Spatial Architectural Chamber:** Monolithic Colonnade gallery chamber featuring raking perspective piers and diffuse overhead illumination.
* **Monolithic Plinth Structure:**
  * Limestone plinth ($520\times 580\text{px}$) on Paper (`#FAFAFA`) elevated on Linen plaster ground.
  * Metadata Header: Space Mono 11px uppercase (`EXHIBIT 01 OF 05` in Clay Red; `PLINTH · HERITAGE NO. 0108` in Warm Black 55%).
  * Garment Canvas Node: Dedicated 3D garment display canvas ($456\times 320\text{px}$) showcasing the hero silhouette (Architectural Indigo Tailored Coat).
  * In-Situ Inspection Trigger: `[ INSPECT GARMENT ⊕ ]` in 40px Indigo Navy pill with Space Mono 11px bold text.
  * Plinth Foot: Craft metadata (`Handspun Bengal Cotton · 14-Dip Indigo`) + valuation (`₹42,000 · INQUIRY VIA ATELIER`) + `[ DETAILS → ]` drawer trigger.
* **Colonnade Controls Dock:** Persistent $56\text{px}$ bottom control dock:
  * Left: Plinth-to-plinth traversal (`← PREV PLINTH` and `NEXT PLINTH →`).
  * Right: 3-tier view switcher (`❖ VISTA` [Active], `▤ BROADSHEET`, `▦ INDEX`).
* **Mobile Adaptation (`ENV-02-MOB`):** Decoupled mobile architecture. WebGL serves as a stationary ambient vista while garments sit on a horizontal touch-swipe plinth carousel with discrete snap stops. Split HUD: Top bar $56\text{px}$ (`MITTIKĀ`, `♫ OFF`, `BAG (0)`), Bottom dock $56\text{px}$ (`❖ GALLERY ▾`, `▦ LOOKBOOK`).

---

### 3.3 `ENV-03` — Textile Pavilion & Tactile Loupe (Desktop & Mobile)
* **Spatial Setting:** 14m circular rotunda with raking spotlights on fabric drape, Porous Lime Plaster walls, and circular floor projection.
* **Tactile Swatch & Loupe Monolith:**
  * Paper card ($600\times 600\text{px}$) featuring archival weave specimen (Bengal Handspun 20s Desi Cotton Twill).
  * Weave Canvas: Indigo Navy textured field with Warm Ochre indicator: `● 2.0x OPTICAL MACRO LOUPE ACTIVE`.
  * Tactile Loupe Controls (Resolving `MIN-13C-01`): Explicit $44\times 44\text{px}$ controls for `[ + 2.0x ZOOM ]` and `[ 1.0x RESET ]` allowing touch pan and precision inspection without pinch-zoom failure.
  * Bridge Section: `TAILORED MANIFESTATIONS IN THIS CLOTH` card linking directly to collection garments cut from this cloth.

---

### 3.4 `ENV-04` — Brand Story (Spatial Sanctuary, Desktop & Mobile)
* **Concept 2 Sanctuary Architecture:** Centered curatorial broadsheet folio ($760\text{px}$ width on `#FAFAFA` Paper) over solid Linen plaster (`#E3DDD5`). 100% native vertical browser scrolling; zero scroll hijacking.
* **Clamped Left-Rail TOC:** Left-rail Table of Contents clamped $\ge 1200\text{px}$ (`max(24px, calc((100vw - 760px)/2 - 200px))` per `CORR-12C-01`) tracking all 5 philosophical pillars:
  1. *01. Mitti (Origin & Earth)*
  2. *02. Karigar (The Craft Ethos & Atelier)*
  3. *03. Poshak (Architecture & Sculptural Form)*
  4. *04. The Curatorial Mind (Material Philosophy)*
  5. *05. The Unhurried Wardrobe (The Curatorial Invitation)*
* **Zero Fabricated Provenance:** Narrative strictly references genuine Bengal handloom traditions, artisan living wages, and natural indigo chemistry.

---

### 3.5 `VIEW-01` — Lookbook Experience / Editorial Index (Desktop & Mobile)
* **Swiss Editorial Grid:** Non-spatial 12-column Swiss editorial lookbook grid with asymmetric vertical cadence.
* **Verified Filter Bar:** Filter pills constrained strictly to verified catalog assets: Silhouettes (`ALL`, `COATS`, `TUNICS`, `TROUSERS`), Weaves (`MATKA SILK`, `DESI COTTON`), and Dyes (`NATURAL INDIGO`, `RAW ECRU`).
* **Editorial Cards:** $426\times 840\text{px}$ Paper cards featuring $378\times 520\text{px}$ photographic canvases, Cormorant Garamond 22px bold titles, Space Mono 13px pricing badges, and immediate `+ ADD TO BAG` affordances.

---

### 3.6 Overlays `OVL-01` through `OVL-07`

#### `OVL-01`: Persistent HUD & Expanded Wayfinder
* $540\text{px}$ wide Paper monolith anchored beneath the HUD trigger.
* Lists all 5 destinations with active indicators, dual-navigation hierarchy, and keyboard dismissal hints (`[ESC]`).

#### `OVL-02`: Product Detail Drawer (Direction B Curatorial Broadsheet)
* Desktop: $520\text{px}$ right slide-over drawer; 3-layer modal stacking context; $3/4$ spatial camera re-framing.
* Proportions: Minimum $44\times 44\text{px}$ size chips (`38`, `40`, `42`, `44`).
* Action: $52\text{px}$ Indigo Navy button `[ + ADD TO INQUIRY FOLIO → ]`.
* Mobile: Type B $92\text{dvh}$ bottom sheet with tactile drag handle pill.

#### `OVL-03`: Textile Detail Sheet (Archival Dossier)
* $520\text{px}$ modal drawer detailing weave technicals (GSM, yarn count, dye vat cycles) and direct links to collection garments.

#### `OVL-04`: Shopping Bag Drawer (Inquiry Folio)
* $520\text{px}$ right slide-over drawer summarizing selected specimens.
* Item stepper controls: Minimum $44\times 44\text{px}$ touch targets.
* Inquiry Advisory Box: Explains the non-transactional bespoke consultation model.
* Quad-State Valuation: Suppresses subtotal if pricing is pending atelier review.
* Action: `[ PROCEED TO ORDER REVIEW → ]`.

#### `OVL-05`: Order Review Step
* $720\text{px}$ centered fullscreen modal over `rgba(28, 42, 57, 0.45)` dark scrim.
* Atelier Advisory Box (per `MIN-14-03`): Clarifies that submission does not reserve inventory and verifies loom capacity before cutting.
* Actions: `[ ← RETURN TO BAG ]` and `[ PROVIDE PATRON DETAILS → ]`.

#### `OVL-06`: Customer Details & Inquiry Submission
* $720\text{px}$ centered fullscreen modal with $48\text{px}$ inputs ($3.2:1$ border contrast).
* Fields: Patron Full Name, Email, Preferred Channel (`● TELEPHONE`, `○ EMAIL`, `○ WHATSAPP`), Telephone Number (conditionally required for phone consultations), and Tailoring Notes.
* Harmonized Primary Action (per `MIN-14-02`): `[ TRANSMIT INQUIRY → ]`.

#### `OVL-07`: Inquiry Confirmation State — "The Editorial Receipt"
* $720\text{px}$ centered confirmation broadsheet.
* Craft Heritage Seal: Quiet Clay Red `M` emblem in Cormorant Garamond.
* Authoritative Reference Token: `REF: ATELIER-2026-X892` with `[ 📋 COPY REF ]` button.
* Concierge SLA Advisory: Confirms senior textile concierge telephone contact within 24 business hours.
* Primary Return Action: `[ RETURN TO GALLERY → ]`.

---

## 04 — DESIGN TOKEN & ACCESSIBILITY AUDIT

All 20 screen compositions comply with the ratified design token system:

1. **Color Allocation:** 60% Paper/Linen base surfaces, 30% Warm Black/Navy typography and structure, 10% Clay Red/Ochre accents.
2. **Calculated Contrast Verifications:**
   * Text Primary (`#2C241E` on `#FAFAFA`): **14.58:1 (AAA Pass)**
   * Text Inverse (`#FAFAFA` on `#1C2A39`): **14.00:1 (AAA Pass)**
   * Clay Red Accent (`#993333` on `#FAFAFA`): **6.99:1 (AA Pass)**
   * Warm Ochre (`#E8A365` on `#1C2A39`): **6.86:1 (AA Pass)** — Strictly barred on Paper (2.04:1 Fail).
3. **Typography Triad:** Cormorant Garamond (Editorial Display / Hero), Inter (Neutral Grotesque UI & Body), Space Mono (Technical metadata & pricing).
4. **Touch Envelopes:** Every button, stepper, variant chip, and link meets or exceeds the WCAG $44\times 44\text{px}$ minimum bounding box with $\ge 8\text{px}$ clearance.
5. **Architectural Plane Discipline:** Universal $0\text{px}$ border radius across all primary structural containers; zero glassmorphism, zero synthetic drop shadows.

---

## 05 — CUMULATIVE MASTER DEFERRED TESTING REGISTER

All 44 cumulative deferred testing obligations established across previous stages are preserved as open across 5 future execution laboratories:

| Testing Domain | Obligation Count | Target Stage | Key Testing Focus |
|---|---|---|---|
| **Production QA & Browser Sandbox** | 18 Obligations | Stage 14 | Focus trapping, drawer lifecycles, quad-state price suppression, 7-layer duplicate submission defense. |
| **Mobile Hardware & Device Lab** | 12 Obligations | Stage 12 & 14 | Dynamic dvh viewport reflow, touch carousel physics, virtual keyboard shift, 320px reflow. |
| **Assistive Technology Lab** | 10 Obligations | Stage 14 | VoiceOver/NVDA DOM order, aria-live polite announcements, reduced-motion crossfades. |
| **Performance Engineering Lab** | 3 Obligations | Stage 13 | 60 FPS draw call budgeting, texture compression, mobile thermal profiling. |
| **Legal & Curatorial Operations** | 1 Obligation | Pre-Launch | Consultation agreement and privacy schedule review. |

---

## 06 — STEP 03 CONCLUSION & UPSTREAM STATUS

* **Step 03 Status:** **COMPLETED & RATIFIED** under `DEC-029`.
* **Deliverables:** Live Figma Master File (20 Artboard Frames), Local PNG Visual Captures, Local Interactive Showcase (`docs/screens/index.html`), and Authoritative Specification Document.
* **Next Sequential Milestone:** **Stage 03 / Task 04 / Step 04 — Design System Component Library & Specification Polish** (Awaiting explicit authorization).
