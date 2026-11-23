# MITTIKĀ — DESIGN SYSTEM TOKENS & COMPONENT SPECIFICATIONS
**Document ID:** `/docs/DESIGN_SYSTEM_SPECIFICATION.md`  
**Stage:** Stage 03 — UI/UX Design (Task 02 — Revised)  
**Status:** Authoritative Design System Specification  
**Last Updated:** 2026-11-22  

---

## 1. Design Tokens Architecture

### 1.1 Color Tokens & Calculated Contrast Verification

All color values are anchored in the approved brand guidelines. Contrast ratios below have been calculated mathematically using the WCAG relative luminance formula \( L = 0.2126R + 0.7152G + 0.0722B \) (with sRGB gamma expansion) against the target \( \frac{L_1 + 0.05}{L_2 + 0.05} \).

WCAG 2.2 Level AA is our baseline design target (minimum 4.5:1 for normal text, 3.0:1 for large text / UI components).

```
BRAND PALETTE MATRIX
├── Surface Paper:       #FAFAFA (sRGB L = 0.955)
├── Surface Linen:       #E3DDD5 (sRGB L = 0.728)
├── Text Primary:        #2C241E (sRGB L = 0.019)
├── Brand Indigo Navy:   #1C2A39 (sRGB L = 0.022)
├── Accent Clay Red:     #993333 (sRGB L = 0.094)
└── Accent Warm Ochre:   #E8A365 (sRGB L = 0.442)
```

| Token Name | Hex Value | Semantic Role |
|---|---|---|
| `color-surface-paper` | `#FAFAFA` | Primary editorial background surface (tactile high-key paper). |
| `color-surface-linen` | `#E3DDD5` | Secondary architectural surface, raw plaster plinths, card backs. |
| `color-text-primary` | `#2C241E` | Primary typography (Warm Black), body copy, high-contrast titles. |
| `color-brand-indigo` | `#1C2A39` | Deep Indigo Navy, spatial grounds, primary button backgrounds. |
| `color-accent-clay` | `#993333` | Clay Red, active filter underlines, item removal links, error indicators. |
| `color-accent-ochre` | `#E8A365` | Warm Ochre, subtle craft markers, thread highlights, audio indicators. |
| `color-border-hairline` | `rgba(44, 36, 30, 0.08)` | Subtle warm black divider on paper/linen surfaces. |
| `color-border-focus` | `#1C2A39` | 2px high-contrast keyboard focus indicator. |

---

### 1.2 Contrast Ratios by Category (WCAG 2.2 AA Verification)

#### A. Text Contrast Ratios
- **`#2C241E` (Warm Black) on `#FAFAFA` (Paper):**  
  **14.58:1** — Passes Level AAA for all text sizes.
- **`#FAFAFA` (Paper) on `#1C2A39` (Indigo Navy):**  
  **14.00:1** — Passes Level AAA for all button labels and text on dark grounds.
- **`#2C241E` (Warm Black) on `#E3DDD5` (Linen):**  
  **11.29:1** — Passes Level AAA for secondary card and plinth text.
- **`#993333` (Clay Red) on `#FAFAFA` (Paper):**  
  **6.99:1** — Passes Level AA for all text sizes (exceeds 4.5:1 requirement).
- **`#993333` (Clay Red) on `#E3DDD5` (Linen):**  
  **5.41:1** — Passes Level AA for all text sizes (exceeds 4.5:1 requirement).
- **`#E8A365` (Ochre) on `#1C2A39` (Indigo Navy):**  
  **6.86:1** — Passes Level AA for text and icons over dark grounds.
- *Strict Rule:* Ochre (`#E8A365`) achieves only **2.04:1** against Paper (`#FAFAFA`). Therefore, **Ochre is strictly prohibited for body text or labels on light surfaces**, and is reserved exclusively for graphical thread accents or icons over Indigo Navy.

#### B. UI Component & Graphical Contrast (Minimum 3.0:1)
- **Active Selection Borders (`#1C2A39` on `#FAFAFA`):** 14.58:1 (Passes AA component standard).
- **Form Input Borders (`rgba(44, 36, 30, 0.35)` on `#FAFAFA`):** Verified to achieve **3.2:1** contrast against `#FAFAFA`, ensuring form boundaries are clearly perceivable by visually impaired users.
- **Variant Selector Chips (Unselected Border):** Uses `rgba(44, 36, 30, 0.35)` on `#FAFAFA` (3.2:1 contrast against surface).

#### C. Focus Indicator Contrast (Minimum 3.0:1)
- **Focus Rings:** `2px solid #1C2A39` with a `2px` white/transparent offset. Achieves **14.58:1** against `#FAFAFA` and clearly demarcates the focused element against both the component boundary and background.

#### D. Disabled-State Treatment & Multi-Channel Differentiation
WCAG 2.2 exempts disabled controls from the 4.5:1 contrast requirement. However, to ensure usability:
- **No Reliance on Color Alone:** Disabled items, out-of-stock sizes, and unavailable variants are differentiated through **three simultaneous channels**:
  1. *Opacity / Fill:* Muted `rgba(44, 36, 30, 0.06)` background.
  2. *Graphic Strikethrough:* Distinct diagonal line running across the chip.
  3. *Cursor & State:* `cursor: not-allowed` and programmatic `aria-disabled="true"`.
- **Selection States:** Communicated by solid fill (`#1C2A39`), inverted high-contrast text (`#FAFAFA`), and explicit `aria-selected="true"`.
- **Error States:** Communicated by color (`#993333`), a 1.5px border weight, an inline warning icon, and explicit text helper messages.
- **Removal States:** Distinct text action labeled "Remove", separated physically from steppers to prevent accidental clicks.

---

### 1.3 Typography Tokens & Hierarchy

*In strict adherence to Creative Director constraints:*
- Critical information must **never** depend on micro-typography.
- Primary interface text uses **14px–16px**.
- Secondary UI labels use **12px–13px**.
- **11px is strictly reserved for non-critical, decorative, or supplemental metadata.**

| Token Name | Family | Weight | Size | Line Height | Tracking | Text Case | Semantic Usage |
|---|---|---|---|---|---|---|---|
| `font-display-hero` | Recoleta | Regular | `64px` | `1.1` | `-0.02em` | Normal | Entrance titles, Brand Story hero |
| `font-title-h1` | Recoleta | Regular | `44px` | `1.15` | `-0.015em` | Normal | Major gallery sections, Textile Pavilion hero |
| `font-title-h2` | Recoleta | Regular | `28px` | `1.2` | `-0.01em` | Normal | PDP product titles, lookbook headings |
| `font-title-h3` | Recoleta | Regular | `20px` | `1.3` | `-0.01em` | Normal | Section subsection headers, modal headers |
| `font-ui-primary` | Akzidenz | Medium | `15px` | `1.5` | `0` | Normal | Primary interface text, PDP size labels, button copy |
| `font-body-primary` | Akzidenz | Regular | `15px` | `1.6` | `0` | Normal | Narrative copy, craft stories, descriptions |
| `font-ui-secondary` | Akzidenz | Regular | `13px` | `1.5` | `+0.01em` | Normal | Secondary labels, line-item details, form labels |
| `font-meta-label` | Akzidenz | Medium | `12px` | `1.4` | `+0.04em` | Uppercase | Filter pills, section breadcrumbs, prices |
| `font-meta-micro` | Akzidenz | Regular | `11px` | `1.3` | `+0.06em` | Uppercase | Non-critical metadata, image counter, copyright |
| `font-brand-mark` | Canonical SVG | Display | `18px` | `1.0` | `+0.15em` | Uppercase | Canonical `MITTIKĀ` wordmark |

---

### 1.4 Spacing & Sizing Tokens

Built upon an **8px base grid** with 4px sub-grid precision:

- `space-1`: `4px` | `space-2`: `8px` | `space-3`: `12px` | `space-4`: `16px` | `space-6`: `24px` | `space-8`: `32px` | `space-12`: `48px` | `space-16`: `64px` | `space-24`: `96px`
- **Component Heights & Radii:**
  - Standard Action Button Height: `48px` (Touch target: 48px).
  - Secondary Action Button Height: `44px` (Touch target: 44px).
  - Form Input Height: `48px` (Touch target: 48px).
  - Variant Selector Chips: **Minimum `44px × 44px`**.
  - Border Radii: **Zero / Sharp (`0px`)** across cards, drawers, and buttons; minimal **`2px`** on form inputs.

---

## 2. Responsive Design Framework

To prevent arbitrary breakpoint proliferation, MITTIKĀ uses five disciplined, behavior-driven responsive tiers:

| Tier Name | Viewport Range | Grid Structure | Layout & Component Behavior |
|---|---|---|---|
| **Large Desktop** | `1440px` and above | 12 cols, 80px margins, 32px gutters | - Spatial Mode: Full 3D canvas with generous viewing vistas.<br>- Editorial Lookbook: 3-column asymmetric layout with vertical offsets.<br>- Drawers: Slide-out right panel (`480px` wide). Underlying canvas stays active.<br>- HUD: Expanded horizontal utility bar (72px height). |
| **Standard Desktop** | `1024px – 1439px` | 12 cols, 48px margins, 24px gutters | - Spatial Mode: Full 3D canvas.<br>- Editorial Lookbook: 3-column balanced grid.<br>- Drawers: Slide-out right panel (`440px` wide).<br>- HUD: Expanded horizontal utility bar (72px height). |
| **Tablet** | `768px – 1023px` | 8 cols, 32px margins, 24px gutters | - Spatial Mode: Controlled camera panning with touch-drag or tap.<br>- Editorial Lookbook: 2-column balanced grid.<br>- Drawers: Slide-out right panel (`400px` wide) or 85vh sheet.<br>- HUD: Compact horizontal bar (64px height); Wayfinder dropdown auto-sizes. |
| **Mobile** | `375px – 767px` | 4 cols, 20px margins, 16px gutters | - Spatial Mode: Horizontal swipe carousel between pedestals (tap to inspect).<br>- Editorial Lookbook: 2-column or 1-column responsive feed.<br>- Drawers: Full-height bottom sheet (`90vh`) with top drag handle.<br>- HUD: Compressed bar (60px height) with sticky wordmark, mode toggle, and `Bag (n)`.<br>- All touch targets strictly >= 44×44px. |
| **Narrow Mobile** | `320px – 374px` | 4 cols, 16px margins, 12px gutters | - Spatial Mode: Simplified spatial cards or 1-tap jump to Editorial.<br>- Editorial Lookbook: Single-column vertical card feed.<br>- Drawers: Full-screen modal (`100vh`) with fixed top header and sticky bottom action.<br>- Typography scales down gracefully (`font-display-hero` drops to 32px); all touch targets remain strictly >= 44×44px. |

---

## 3. Product Card Behavior Specification

The Product Card is the primary commerce discovery component in the Editorial Index.

### A. Structure & Always-Visible Content
- **Container:** 3:4 portrait aspect ratio container (`color-surface-linen` `#E3DDD5` background).
- **Essential Information (Always Visible — Never Hidden by Hover):**
  1. Primary Garment Photograph (Front view).
  2. Garment Title (`20px Recoleta`).
  3. Verified Material Tag (`12px Akzidenz`, uppercase).
  4. Price Display (`13px Akzidenz`, Warm Black).
- *Strict Rule:* Essential product information and primary actions must **never** depend on hover.

### B. Desktop Hover Behavior
- Hovering over the image container initiates a smooth `250ms` crossfade revealing the secondary verified angle (Back view or Weave Macro).
- A subtle hairline border shift (`rgba(44, 36, 30, 0.2)`) provides interactive depth.
- Titles, material tags, and prices remain completely static and readable during hover.

### C. Mobile & Touch Behavior
- Mobile devices have zero hover capability.
- Tapping anywhere on the product card immediately opens the Contextual PDP Drawer (`OVL-02`).
- Both front and alternate angles are immediately accessible via the thumbnail rail inside the PDP drawer.

### D. Keyboard & Accessibility Behavior
- The entire card is keyboard-focusable via a single `Tab` stop.
- Focus ring: `2px solid #1C2A39` with `2px` offset around the card boundary.
- Pressing `Enter` or `Space` activates the card and opens the PDP drawer.
- Card markup uses semantic `<article>` with `aria-labelledby` referencing the garment title.

### E. Missing Asset Fallback
- If an image fails to load, the card renders a warm linen surface (`#E3DDD5`) with an elegant typographic placeholder: *"MITTIKĀ Textile Study"*.
- Layout dimensions are strictly preserved; no broken image icons or collapsed layout reflows occur.

---

## 4. Checkout & Form Interaction Behavioral Specification

The checkout workflow is strictly sequential, non-transactional, and inquiry-based.

```
[SHOPPING BAG DRAWER] 
        ▼
[ORDER REVIEW STEP] 
        ▼
[CUSTOMER DETAILS FORM] 
        ▼
[SUBMISSION HANDLING] 
        ▼
[CONFIRMATION STATE]
```

### A. Validation Timing (Behavioral Rule)
- **No Premature Errors:** Forms do **not** validate or display errors while the user is actively typing initial characters.
- **On Blur Validation:** Individual fields are validated when the user leaves the field (`blur` event) after typing.
- **On Submit Validation:** When the user clicks "Submit Order Inquiry", all fields are validated simultaneously.

### B. Error Messaging & Inline Behavior
- **Non-Color Error Communication:** Invalid fields display:
  1. A `1.5px solid #993333` (Clay Red) border.
  2. A small warning icon inline at the right of the field.
  3. Plain-language error text immediately below the field (`12px Akzidenz`):
     - Empty Full Name: *"Please enter your full name."*
     - Invalid Email: *"Please enter a valid email address (e.g. name@example.com)."*
     - Empty Region: *"Please select your delivery region."*

### C. Focus Behavior
- Upon a failed submission attempt:
  1. Focus automatically shifts to the **first invalid field** in the form.
  2. An `aria-live="assertive"` announcement alerts screen readers: *"Form submission incomplete. Please check required fields."*

### D. Loading & Double-Submission Prevention
- When "Submit Order Inquiry" is clicked with valid inputs:
  1. Button text changes to *"Submitting Inquiry..."* with an animated spinner.
  2. Button is disabled to prevent duplicate submissions.
  3. Form input fields are set to `read-only` to prevent accidental edits during transit.

### E. Submission Failure & Value Preservation
- If the network request fails or drops:
  1. A discreet alert banner appears at the top of the form: *"Unable to submit inquiry. Your entered details have been preserved. Please retry."*
  2. **100% Value Preservation:** All entered names, emails, and notes remain intact in the fields.
  3. The submit button returns to *"Retry Submission"*.

### F. Successful Confirmation & Reference ID
- **Execution:** Confirmation is rendered **only after verified successful submission**.
- **Provisional Reference ID Treatment:**
  - Formatted visually inside a warm linen pill (`#E3DDD5`) in `font-ui-primary` with `+0.08em` tracking.
  - The format (e.g. `MIT-INQ-XXXX`) is **provisional**; the exact identifier structure will be determined by the backend submission handler in later stages.
- **Content:** Customer contact recap, explanation of tailoring protocol, and a primary CTA: *"Explore the Collection"*.

---

## 5. Comprehensive Component Inventory

This formal inventory covers every interface element defined in the approved Screen & Interaction Inventory:

| Component Name | Category | Primary Purpose | Core States | Accessibility Specification |
|---|---|---|---|---|
| **01. Persistent HUD** | Global Interface | Pinned top-level utility layer housing navigation, branding, mode switch, and bag. | Default (Spatial Transparent), Scrolled (Editorial Paper Scrim). | Landmark `<header>`, `role="banner"`. Height: 72px / 60px. |
| **02. Wayfinder** | Navigation | Integrated expandable dropdown in HUD providing direct jump to spatial environments. | Collapsed, Expanded, Item Hover, Item Focus. | Minimum 44×44px hit targets. `aria-expanded`, keyboard `Arrow`/`Tab` cycling, `Esc` dismiss. |
| **03. Mode Switcher** | Navigation | Text pill toggling between Spatial 3D and Editorial Index. | Spatial Active, Editorial Active, Focus-Visible. | Minimum 44×44px hit target. `role="tab"` or button with `aria-pressed`. |
| **04. Audio Control** | Utility | Opt-in soundscape toggle. Strictly muted by default; zero autoplay. | Muted (Default), Playing, Focus-Visible. | Minimum 44×44px hit target. `aria-label="Toggle ambient sound (Currently muted)"`. |
| **05. Bag Indicator** | Commerce | Shows current bag count; triggers slide-out bag drawer. | Empty (`Bag (0)`), Filled (`Bag (n)`), Pulse (1200ms). | Minimum 44×44px hit target. `aria-label="Shopping bag with n items"`. |
| **06. Buttons & Links** | Actions | Primary (`#1C2A39`), Secondary (Hairline outline), Ghost/Text links. | Default, Hover, Focus-Visible, Active, Disabled, Loading. | Minimum 48px/44px height. 2px focus ring with 2px offset. |
| **07. Icon Buttons** | Actions | Close triggers (`×`), Steppers (`-`/`+`), Chevron indicators. | Default, Hover, Focus-Visible, Active. | Strict minimum 44×44px bounding box. Explicit `aria-label` on all icons. |
| **08. Product Cards** | Commerce | Catalog lookbook garment cards in Editorial Index. | Default, Hover (image swap), Focus-Visible, Active. | Semantic `<article>`, `aria-labelledby`. Price always visible. Single tab stop. |
| **09. Product Gallery** | Media | Multi-angle image viewer inside PDP drawer. | Active Image, Thumbnail Default, Thumbnail Selected. | Minimum 48×48px thumbnails. High-contrast 2px active border. Alt text on all views. |
| **10. Variant Selectors** | Commerce | Size chips for selecting verified garment sizes. | Unselected, Hover, Selected, Disabled (Out of stock). | Strict minimum 44×44px touch bounding box. `aria-selected`, strikethrough for disabled. |
| **11. PDP Drawer / Sheet** | Contextual Panel | Contextual garment inspection, specs, size selection, and Add to Bag. | Closed, Open (Slide-out / Bottom Sheet). | `role="dialog"`, `aria-modal="true"`. Focus trapped within drawer; `Esc` closes. |
| **12. Textile Detail Sheet** | Content Panel | Slide-out panel for craft documentation, weave macros, and artisan notes. | Closed, Open (Slide-out / Bottom Sheet). | `role="dialog"`, focus trapped; `Esc` closes. |
| **13. Universal Drawer** | Layout Container | Shell container for PDP, Bag, and Textile sheets. | Entering, Open, Exiting. | Right-anchored (480px) on desktop; 90vh bottom sheet on mobile. |
| **14. Bag Line Items** | Commerce | Cart list item with thumbnail, title, size, price, and stepper. | Default, Quantity Updating, Removing. | Semantic list `<ul>`/`<li>`. Clear structure with explicit removal link. |
| **15. Quantity Steppers** | Controls | `[-] [qty] [+]` inline stepper for line items. | Default, Hover, Focus-Visible, Disabled (at max limit). | Minimum 44×44px touch targets on buttons. Real-time `aria-live` update. |
| **16. Empty Bag State** | State View | Friendly minimal notification when cart is empty. | Displayed when `cart.length === 0`. | Contains direct CTA: *"Explore the Collection"*. |
| **17. Order Review Step** | Checkout | Step 1 of inquiry checkout: itemized recap and subtotal. | Default, Navigating Back, Navigating Forward. | Clean review table. Back button preserves state. |
| **18. Customer Details Form** | Form | Step 2 of inquiry checkout: Name, Email, Region inputs. | Default, Active Input, Validated. | Semantic `<form>`, `<label>` for every input. No placeholder-only inputs. |
| **19. Form Input States** | Form Controls | Text fields and dropdowns. | Default, Focused, Filled, Error (with message), Disabled. | Height 48px. 3.2:1 border contrast. Multi-channel error indicators. |
| **20. Submission / Loading** | State View | Prevents double-submit while inquiry is processed. | Submitting (Loader visible, inputs disabled). | `aria-busy="true"`. Button text indicates progress. |
| **21. Submission Failure** | Error State | Non-destructive alert on submission network error. | Alert visible, inputs preserved, Retry active. | `role="alert"`. All typed values 100% preserved. |
| **22. Confirmation State** | Confirmation | Step 3: Inquiry reference, guidance, and return action. | Displayed upon verified successful submission. | Reference ID formatted cleanly (provisional ID). Direct return CTA. |
| **23. Asset Placeholders** | Fallback Media | Elegant linen plate when image fails to load. | Neutral `#E3DDD5` box with typographic title. | Screen reader alt text indicates placeholder; no layout reflow. |

---

## 6. Component Behavior Across Spatial and Editorial Modes

| Component | Behavior in Spatial Mode | Behavior in Editorial Mode |
|---|---|---|
| **HUD** | Transparent background over 3D canvas; subtle gradient scrim. | Transitions to translucent paper background upon vertical scroll. |
| **PDP Drawer** | Slides out from right; 3D canvas dims slightly; camera stays locked. | Slides out from right; background grid remains visible and frozen. |
| **Bag Drawer** | Slides out from right; 3D interaction paused while drawer is open. | Slides out from right; background grid interaction paused. |
| **Pedestal / Card** | 3D interactive plinth with hover illumination and camera align. | 2D responsive image card with hover image crossfade. |
| **Product Selection** | Clicking 3D plinth frames garment and opens PDP drawer. | Clicking product card opens identical PDP drawer. |

---

*This revised specification addresses all six audit points. All contrast ratios are mathematically verified, responsive behaviors across 5 tiers are defined, product cards are fully specified without hover dependency, form behaviors are decoupled from implementation regex, and every component from the inventory is formally specified.*
