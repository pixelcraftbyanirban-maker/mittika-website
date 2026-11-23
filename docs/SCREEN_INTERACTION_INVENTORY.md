# MITTIKĀ — SCREEN & INTERACTION INVENTORY
**Document ID:** `/docs/SCREEN_INTERACTION_INVENTORY.md`  
**Stage:** Stage 02 — Screen & Interaction Inventory  
**Status:** Authoritative Foundation for Stage 03 (UI/UX Design) — Audited & Refined  
**Last Updated:** 2026-11-22  

---

## 1. System Classification & View Hierarchy

The MITTIKĀ interface is categorized into four distinct architectural layers:

```
MITTIKĀ SYSTEM CLASSIFICATION
│
├── 01. GLOBAL INTERFACE LAYER (Persistent HUD)
│   └── OVL-01: Persistent Minimal HUD (Fixed Viewport Layer, z-index: 50)
│       └── Integrated Wayfinder Menu (Expandable Navigation Control)
│
├── 02. SPATIAL ENVIRONMENTS (Atmospheric 3D / Architectural Exploration)
│   ├── ENV-01: Entrance Threshold (Introductory architectural portal)
│   ├── ENV-02: Central Fashion Gallery (Interactive garment plinths with controlled camera transitions)
│   ├── ENV-03: Textile Pavilion (Dedicated material installation chamber: Jamdani, Kantha, Dyeing)
│   └── ENV-04: Brand Story (Architectural spatial environment displaying brand philosophy & craft legacy)
│
├── 03. NON-SPATIAL COMMERCE / DISCOVERY VIEW (Editorial Index)
│   └── VIEW-01: Editorial Index (High-density, fast-loading, accessible catalog lookbook grid)
│
└── 04. CONTEXTUAL OVERLAYS (Drawers, Sheets & Multi-Step Modals)
    ├── OVL-02: Product Detail Experience (PDP Slide-Out Drawer / Bottom Sheet)
    ├── OVL-03: Textile Detail Sheet (Macro weave photography & technique documentation)
    ├── OVL-04: Shopping Bag Drawer (Slide-out cart review & quantity management)
    ├── OVL-05: Order Review Step (Inquiry checkout step 1)
    ├── OVL-06: Customer Details Step (Inquiry checkout step 2 with validation & retry)
    └── OVL-07: Order Inquiry Confirmation State (Successful submission reference & return CTA)
```

---

## 2. Environment & View Inventory

| ID | Name | Classification | Primary Purpose | Blueprint Traceability |
|---|---|---|---|---|
| **ENV-01** | **Entrance Threshold** | Spatial Environment | Atmospheric introductory portal into the brand world; initial lighting and ambient audio opt-in. | `EXPERIENCE_BLUEPRINT.md` §2, §4.A, §12 |
| **ENV-02** | **Central Fashion Gallery** | Spatial Environment | Architectural space housing garment plinths; controlled camera transitions between exhibit nodes. | `EXPERIENCE_BLUEPRINT.md` §2, §3, §4.A, §6 |
| **ENV-03** | **Textile Pavilion** | Spatial Environment | Dedicated craft installation chamber exploring Jamdani weave, Kantha embroidery, and handloom yarn dyeing. | `EXPERIENCE_BLUEPRINT.md` §2, §4.C, §12 |
| **ENV-04** | **Brand Story** | Spatial Environment | Architectural narrative environment presenting the brand manifesto, textile philosophy, and contemporary tailoring. | `EXPERIENCE_BLUEPRINT.md` §2, §4.D, §12 |
| **VIEW-01** | **Editorial Index** | Non-Spatial View | High-density, fast-loading responsive catalog lookbook displaying the curated collection with provisional filters. | `EXPERIENCE_BLUEPRINT.md` §2, §3, §4.B, §7 |

---

## 3. Persistent HUD & Wayfinder Relationship

To eliminate duplicated controls and maintain visual minimalism:

### A. Architectural Integration
- **The Wayfinder is an expandable navigation control integrated directly within the Persistent HUD (OVL-01)**, not an independent floating overlay or duplicate menu system.
- It sits at the top-left of the viewport displaying the current environment name (e.g. `Gallery ▾`).

### B. Trigger & Expansion Behavior
- **Trigger:** Clicking or activating the current section label (`Gallery ▾`) expands a restrained drop-down drawer listing the spatial environments:
  - `01 Entrance`
  - `02 Gallery`
  - `03 Textile Pavilion`
  - `04 Brand Story`
- **Dismissal:** 
  - Selecting any section glides the camera (or routes) to that environment and auto-collapses the menu.
  - Clicking outside the menu, clicking the trigger again, or pressing the `Escape` key immediately dismisses the menu.
- **Focus & Keyboard Navigation:** 
  - Activating the trigger expands the menu and shifts focus to the first item (`Entrance`).
  - `ArrowDown` / `ArrowUp` or `Tab` cycles through sections.
  - Pressing `Escape` closes the menu and returns focus to the Wayfinder trigger.
- **Mobile Behavior:** 
  - On mobile, the Wayfinder expands as a clean top-anchored sheet or accordion, maintaining minimum 44×44px touch targets.
  - It does not conflict with the central wordmark or right-aligned mode/bag triggers.

---

## 4. Contextual Overlay Inventory

| ID | Name | Type | Purpose | Blueprint Traceability |
|---|---|---|---|---|
| **OVL-01** | **Persistent Minimal HUD** | Fixed Viewport Layer (`z-index: 50`) | Global interface layer housing Wayfinder, Brand Wordmark, Mode Switcher, Audio, and Bag trigger. | `EXPERIENCE_BLUEPRINT.md` §2, §5 |
| **OVL-02** | **Product Detail Experience (PDP)** | Slide-Out Drawer / Bottom Sheet | Contextual garment inspection, multi-angle imagery, verified fabric character, size selection, and Add to Bag. | `EXPERIENCE_BLUEPRINT.md` §2, §4.A, §8 |
| **OVL-03** | **Textile Detail Sheet** | Contextual Slide-Out Sheet | Deep-dive panel for macro weave photography, yarn notes, and verified craft technique documentation. | `EXPERIENCE_BLUEPRINT.md` §2, §4.C |
| **OVL-04** | **Shopping Bag Drawer** | Slide-Over Overlay | Cart review drawer with line items, quantity adjustments (`- 1 +`), item removal, and subtotal calculation. | `EXPERIENCE_BLUEPRINT.md` §2, §4.E, §9 |
| **OVL-05** | **Order Review Step** | Inquiry Modal Step 1 | Itemized summary of selected garments, sizes, quantities, and subtotal with "Back to Bag" action. | `EXPERIENCE_BLUEPRINT.md` §4.E, §9 |
| **OVL-06** | **Customer Details Step** | Inquiry Modal Step 2 | Customer inquiry form with inline validation, back-navigation, and submission failure retry. | `EXPERIENCE_BLUEPRINT.md` §4.E, §9 |
| **OVL-07** | **Inquiry Confirmation State** | Modal Confirmation State | Displays unique inquiry reference ID, guidance notes, and "Return to Collection" CTA. Shown only upon successful submission. | `EXPERIENCE_BLUEPRINT.md` §4.E, §9 |

---

## 5. UI State Inventory

| Component / Layer | Meaningful UI States | State Description & Behavior |
|---|---|---|
| **HUD: Mode Switcher** | `Spatial Active`<br>`Editorial Active` | Text pill highlight (`[Spatial View ↔ Editorial Index]`). Instant mode toggle with zero context loss. |
| **HUD: Audio Toggle** | `Muted (Default)`<br>`Playing`<br>`Disabled` | Muted by default with clear visual indicator (strikethrough icon). Opt-in click fades in ambient audio. |
| **HUD: Bag Trigger** | `Empty: Bag (0)`<br>`Populated: Bag (n)`<br>`Pulse State` | Displays item count. Pulses subtly for 1200ms upon item addition. |
| **Spatial Plinths** | `Default`<br>`Focused / Keyboard Focus`<br>`Active (PDP Open)` | Neutral lighting → subtle plinth illumination + label reveal on hover/focus → 3/4 hero camera framing when opened. |
| **Editorial Product Cards** | `Default`<br>`Hover / Focus`<br>`Active (PDP Open)` | Card shows primary front photo → hover/focus reveals alternate view → click opens PDP drawer. |
| **PDP Size Selector** | `Unselected`<br>`Selected`<br>`Unavailable / Disabled` | Derived from verified data. Selected size shows dark fill; out-of-stock sizes show strikethrough and disabled state. |
| **PDP Add-to-Bag Button** | `Default`<br>`Adding (Loading)`<br>`Added (Success)`<br>`Sold Out (Disabled)` | `Add to Bag` → brief transition → `Added to Bag` for 1200ms → returns to default. If item is sold out, renders `Sold Out` disabled. |
| **Shopping Bag Drawer** | `Empty`<br>`Populated`<br>`Updating (Quantity Change)` | Empty displays *"Your shopping bag is currently empty"* + *"Explore Collection"* CTA. Populated lists items and subtotal. |
| **Inquiry Form Inputs** | `Default / Blank`<br>`Focused`<br>`Invalid / Error`<br>`Valid / Filled` | Clean minimal inputs. Required field check & regex email validation. Displays inline helper text on error. |
| **Inquiry Submission** | `Default`<br>`Submitting (Loading)`<br>`Submission Failure (Retry)`<br>`Confirmed (Success)` | Click `Submit` → loader → on network error: displays error banner & retains inputs; on success: transitions to OVL-07. |

---

## 6. Sequential Inquiry Checkout Flow & Failure Audit

The inquiry workflow is strictly sequential, non-transactional, and fully recoverable:

```
[SHOPPING BAG DRAWER (OVL-04)]
  │  • Line items, quantity controls ([- 1 +]), remove link, subtotal
  │  • Action: "Proceed to Checkout" (Disabled if cart is empty)
  ▼
[STEP 1: ORDER REVIEW (OVL-05)]
  │  • Itemized summary of garments, selected sizes, quantities, and subtotal
  │  • Back Action: "← Return to Bag" (Returns to OVL-04 with cart state completely intact)
  │  • Forward Action: "Continue to Details →"
  ▼
[STEP 2: CUSTOMER DETAILS (OVL-06)]
  │  • Form Fields: Full Name (required), Email Address (required), Phone (optional), Region (required)
  │  • Back Action: "← Return to Order Review" (Preserves all entered form values in local/store state)
  │  • Validation Rules:
  │      - Full Name: Non-empty check.
  │      - Email Address: Standard RFC 5322 regex validation.
  │      - Region: Non-empty selection check.
  │  • Error State: Invalid fields highlight with quiet alert styling; submission is prevented.
  │  • Submission Action: "Submit Order Inquiry"
  ▼
[SUBMISSION HANDLING & FAILURE RECOVERY]
  ├── CASE A: Network / Submission Failure
  │     • System displays non-destructive error alert: "Unable to submit your inquiry. Please check your connection and retry."
  │     • Form fields, entered data, and cart contents remain 100% PRESERVED.
  │     • User can click "Retry Submission" without retyping information.
  │
  └── CASE B: Submission Success
        • Dispatches inquiry payload to store / inquiry handler.
        • Cart state is cleanly archived / cleared.
        ▼
[CONFIRMATION STATE (OVL-07)]
  • Displays: "Inquiry Received", unique Reference ID (e.g. `MIT-INQ-8492`), and customer contact recap.
  • Notes: Explanation that our team will reach out with availability and tailoring confirmation.
  • Action: "Explore the Collection" (Navigates cleanly back to Central Gallery or Editorial Index).
```

---

## 7. Interaction Inventory

| ID | Category | Trigger | Action & System Response | Blueprint Traceability |
|---|---|---|---|---|
| **INT-01** | **Mode Switching** | Click `[Index]` or `[Spatial]` on HUD | Toggles between 3D Spatial Gallery and Editorial Index. Preserves garment focus, cart, and scroll position. | `EXPERIENCE_BLUEPRINT.md` §3, §5 |
| **INT-02** | **Non-Destructive Navigation** | Click `MITTIKĀ` wordmark | Navigates camera/view smoothly to the primary gallery vista. Does NOT clear cart, selected variants, or user state. | `EXPERIENCE_BLUEPRINT.md` §2, §5, §6 |
| **INT-03** | **Wayfinder Navigation** | Click Wayfinder section link | Navigates camera or view to target environment (`Entrance`, `Gallery`, `Textiles`, `Story`). Auto-collapses Wayfinder. | `EXPERIENCE_BLUEPRINT.md` §2, §5 |
| **INT-04** | **Spatial Pedestal Selection** | Tap/Click garment plinth in Gallery | Camera glides into garment 3/4 framing; slides open Contextual PDP Drawer (OVL-02); 3D canvas dims slightly. | `EXPERIENCE_BLUEPRINT.md` §4.A, §6, §8 |
| **INT-05** | **Editorial Product Selection** | Click product card in Index | Slides open Contextual PDP Drawer (OVL-02) over the grid without navigating away. | `EXPERIENCE_BLUEPRINT.md` §4.B, §7, §8 |
| **INT-06** | **PDP Image Switcher** | Click thumbnail (Front, Back, Macro) | Switches primary image in PDP drawer; updates active thumbnail border. | `EXPERIENCE_BLUEPRINT.md` §8 |
| **INT-07** | **Variant / Size Selection** | Click size button | Sets active size variant; updates Add-to-Bag button state from disabled to active. | `EXPERIENCE_BLUEPRINT.md` §8 |
| **INT-08** | **Add to Bag** | Click "Add to Bag" | Dispatches item to cart store; triggers 1200ms button success state; pulses HUD bag count. | `EXPERIENCE_BLUEPRINT.md` §8, §9 |
| **INT-09** | **Bag Quantity Control** | Click `[-]` or `[+]` in Bag | Decrements or increments quantity. Decrementing from 1 removes item. Dynamically updates subtotal. | `EXPERIENCE_BLUEPRINT.md` §9 |
| **INT-10** | **Bag Item Removal** | Click "Remove" text link | Removes item from cart store; updates subtotal; renders empty state if cart reaches 0. | `EXPERIENCE_BLUEPRINT.md` §9 |
| **INT-11** | **Checkout Navigation (Back/Forward)** | Click step transition buttons | Steps through Bag → Order Review → Customer Details → Confirmation. Retains all entered data on back-navigation. | `EXPERIENCE_BLUEPRINT.md` §9 |
| **INT-12** | **Textile Exhibit Selection** | Click craft node in Pavilion | Camera aligns to exhibit; opens Textile Detail Sheet (OVL-03) with macro weave imagery and technique narrative. | `EXPERIENCE_BLUEPRINT.md` §4.C |
| **INT-13** | **Audio Toggle** | Click sound icon in HUD | Toggles global audio state between muted and unmuted. Zero autoplay; explicit user action required. | `EXPERIENCE_BLUEPRINT.md` §2, §5 |
| **INT-14** | **Overlay Dismissal** | Click `×`, press `Esc`, click scrim | Closes active drawer/modal; restores background interactivity and camera framing cleanly. | `EXPERIENCE_BLUEPRINT.md` §5 |
| **INT-15** | **Mobile Horizontal Swipe** | Swipe left/right on Gallery screen | Glides camera between garment plinths in the horizontal spatial carousel. | `EXPERIENCE_BLUEPRINT.md` §10 |

---

## 8. Mobile Experience Inventory

| Area | Desktop Specification | Mobile Adaptation (Phone / Small Tablet) |
|---|---|---|
| **Spatial Mode** | Controlled camera glide between pedestals with mouse parallax. | **Horizontal Spatial Carousel:** Swipe left/right between pedestals; single tap to inspect garment. Parallax disabled. |
| **Editorial Mode** | 3-column editorial grid. | **2-column / single-column responsive feed** with generous touch targets. |
| **HUD & Wayfinder** | Inline horizontal utility bar with expandable Wayfinder dropdown. | Compressed top bar with sticky brand mark, collapsed Wayfinder sheet, mode toggle, and `Bag (n)`. |
| **Overlays (PDP / Bag)** | Slide-out right-hand drawer (`max-w-md`). | **Full-height bottom sheet** with swipe-down dismissal handle and sticky bottom action bar. |
| **Touch Ergonomics** | Cursor hover reveals and tooltips. | Minimum 44×44px hit targets for all buttons, variant chips, close triggers, and stepper controls. |
| **Mobile Fallback** | Full spatial rendering. | If mobile hardware exhibits rendering strain, the system simplifies shaders or offers a 1-tap jump to Editorial Mode. |

---

## 9. Comprehensive Accessibility Design Requirements (WCAG 2.2 Level AA)

| Accessibility Domain | Specific Design & Interaction Requirement | Blueprint Traceability |
|---|---|---|
| **Spatial Experience Alternative** | The **Editorial Index (VIEW-01)** serves as the primary, fully accessible alternative to the 3D spatial environments for screen reader users and keyboard-only visitors. | `EXPERIENCE_BLUEPRINT.md` §3, §11, §15 |
| **Keyboard Garment Inspection** | In Spatial Mode, garment pedestals are registered in the logical DOM tab sequence. Users can navigate pedestals using `Tab` / `Shift+Tab`; pressing `Enter` or `Space` activates the pedestal and opens the PDP drawer. | `EXPERIENCE_BLUEPRINT.md` §6, §15 |
| **Drawer Focus Management** | When any drawer or modal (PDP, Bag, Wayfinder, Inquiry) opens: focus automatically shifts to the first interactive element (or close button); focus is strictly trapped inside the container; pressing `Escape` dismisses the drawer and returns focus cleanly to the trigger element. | `EXPERIENCE_BLUEPRINT.md` §5, §15 |
| **Reduced Motion Preference** | When `prefers-reduced-motion: reduce` is active: all 3D camera pan, dolly, and pedestal glide animations are completely disabled and replaced with instantaneous crossfades; cursor parallax is disabled. | `EXPERIENCE_BLUEPRINT.md` §6, §15 |
| **Status Announcements (`aria-live`)** | Dynamic shopping bag additions, quantity adjustments, and form validation errors are announced to screen readers via an `aria-live="polite"` region without disrupting focus. | `EXPERIENCE_BLUEPRINT.md` §5, §9, §15 |
| **Editorial Index WebGL Fallback** | When WebGL fails to initialize on mount, the application seamlessly presents the Editorial Index. The grid is built with semantic HTML (`<main>`, `<section>`, `<article>`), logical heading hierarchy (`<h1>`-`<h3>`), explicit `alt` text for all photography, and high-contrast text. | `EXPERIENCE_BLUEPRINT.md` §11, §15 |
| **Color Contrast & Focus Rings** | All typography adheres strictly to >= 4.5:1 contrast against `#FAFAFA` (Paper), `#E3DDD5` (Linen), and `#1C2A39` (Navy). All interactive elements feature a visible 2px solid focus ring. | `EXPERIENCE_BLUEPRINT.md` §15 |

---

## 10. Traceability Matrix

| Inventory Item | Classification / Type | Primary Blueprint Source |
|---|---|---|
| **ENV-01 to ENV-04** | Spatial Environments | `EXPERIENCE_BLUEPRINT.md` §2, §4.A, §4.C, §4.D, §6, §12 |
| **VIEW-01** | Non-Spatial Discovery View | `EXPERIENCE_BLUEPRINT.md` §2, §3, §4.B, §7 |
| **OVL-01** | Global Persistent Interface | `EXPERIENCE_BLUEPRINT.md` §2, §5 |
| **OVL-02 to OVL-07** | Contextual Overlays & Inquiry Modals | `EXPERIENCE_BLUEPRINT.md` §2, §4.E, §8, §9 |
| **INT-01 to INT-15** | Interaction Actions | `EXPERIENCE_BLUEPRINT.md` §3, §5, §6, §8, §9, §10 |
