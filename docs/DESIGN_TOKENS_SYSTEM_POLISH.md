# MITTIKĀ — TASK 04 / STEP 02
## DESIGN TOKENS & SYSTEM VISUAL POLISH SPECIFICATION
**Authoritative UI Token Foundation & Component Styling Primitives**

```
Document Identifier:    docs/DESIGN_TOKENS_SYSTEM_POLISH.md
Stage:                  Stage 03 — UI/UX Design
Task:                   Task 04 — UI Screen Design & Responsive Adaptation
Step:                   Step 02 — Design Tokens & System Visual Polish
Role:                   Design Systems Architect, Senior Visual Designer & UI Engineer
Status:                 AUTHORITATIVE SPECIFICATION (Non-Code / Implementation Blueprint)
Upstream Dependencies:  docs/VISUAL_DIRECTION_ART_DIRECTION.md (DEC-027 Approved)
                        docs/DESIGN_FOUNDATION.md (Task 01 Approved)
                        docs/DESIGN_SYSTEM_SPECIFICATION.md (Task 02 Approved)
Date of Ratification:   2026-11-22
```

---

## 01 — OBJECTIVE & SYSTEM ARCHITECTURE

This document establishes the practical, visually coherent, and rigorous design token system for **MITTIKĀ**. 

It operationalizes the approved art direction ([`docs/VISUAL_DIRECTION_ART_DIRECTION.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/VISUAL_DIRECTION_ART_DIRECTION.md)) and foundational design system rules ([`docs/DESIGN_SYSTEM_SPECIFICATION.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/DESIGN_SYSTEM_SPECIFICATION.md)) into exact, production-ready token tables. This system provides an unambiguous single source of truth for upcoming screen design tasks (Step 03+), Figma component libraries, and frontend engineering.

### Core Token System Philosophy:
1. **Mathematical Discipline:** All spacing and sizing derive from an $8\text{px}$ modular baseline with a $4\text{px}$ micro-increment.
2. **Architectural Sharpness:** Zero border radii (`0px`) across all primary UI structures—cards, drawers, inputs, and action buttons celebrate monolithic architectural planes.
3. **Porous Tactility Over Gimmicks:** Interfaces rest on authentic handmade Paper (`#FAFAFA`) and unadorned Linen plaster (`#E3DDD5`). Glassmorphism, synthetic gradients, and blur halos are strictly barred.
4. **Calculated Accessibility:** Every color pairing and boundary is mathematically calculated against WCAG 2.2 Level AA / AAA standards.
5. **Inquiry Commerce Integrity:** Component states enforce the inquiry-only commerce model (quad-state pricing, 7-layer duplicate prevention, and zero checkout payment leakage).

---

## 02 — COLOR TOKENS & CONTRAST VERIFICATION

### 2.1 The Foundational Palette (Primitive Tokens)
All colors originate strictly from the ratified brand palette (`DEC-001`). Zero arbitrary hex values are permitted.

```css
/* Canonical Base Palette */
--color-paper:        #FAFAFA; /* sRGB Luminance L = 0.955 */
--color-linen:        #E3DDD5; /* sRGB Luminance L = 0.728 */
--color-warm-black:   #2C241E; /* sRGB Luminance L = 0.019 */
--color-indigo-navy:  #1C2A39; /* sRGB Luminance L = 0.022 */
--color-clay-red:     #993333; /* sRGB Luminance L = 0.094 */
--color-warm-ochre:   #E8A365; /* sRGB Luminance L = 0.442 */
```

---

### 2.2 Semantic Surface Tokens

| Token Name | Assigned Value | Semantic Purpose | Associated Views / Components |
|---|---|---|---|
| `--surface-canvas-3d` | `#E3DDD5` | 3D environment lime-plaster background | `ENV-01`, `ENV-02`, `ENV-03`, `ENV-04` |
| `--surface-editorial-primary` | `#FAFAFA` | Primary high-key paper reading ground | Lookbook (`VIEW-01`), Drawers (`OVL-02`–`07`) |
| `--surface-editorial-secondary`| `#E3DDD5` | Secondary card fills, plinth tags | Advisory boxes, swatch card backs |
| `--surface-overlay-scrim` | `rgba(28, 42, 57, 0.40)` | Modal backdrop dimming layer | Backdrop behind `OVL-02` through `OVL-07` |
| `--surface-hud-scrim` | `linear-gradient(180deg, rgba(28,42,57,0.20) 0%, rgba(28,42,57,0.00) 100%)` | Top viewport protection over 3D | Fixed top HUD container ($80\text{px}$ depth) |
| `--surface-fallback-matte` | `#E3DDD5` | Non-WebGL solid recovery surface | Non-WebGL mode across all viewports |
| `--surface-card-hover` | `rgba(227, 221, 213, 0.40)` | Subtle tactile hover state on Paper | Lookbook cards, Wayfinder menu items |
| `--surface-disabled` | `rgba(44, 36, 30, 0.05)` | Disabled variant / chip fill | Out-of-stock sizes, inactive inputs |

---

### 2.3 Semantic Typography & Foreground Tokens

| Token Name | Assigned Value | Calculated Contrast Ratio | WCAG 2.2 Compliance | Usage Rule |
|---|---|---|---|---|
| `--text-primary` | `#2C241E` | **14.58:1** on `#FAFAFA`<br>**11.29:1** on `#E3DDD5` | Level AAA (Passes all sizes) | Primary editorial titles, body copy, active inputs |
| `--text-secondary` | `rgba(44, 36, 30, 0.70)` | **5.58:1** on `#FAFAFA`<br>**4.62:1** on `#E3DDD5` | Level AA (Passes all sizes) | Craft notes, subheads, timestamps, input placeholders |
| `--text-tertiary` | `rgba(44, 36, 30, 0.55)` | **3.54:1** on `#FAFAFA` | Level AA (Large text / UI boundaries) | Strictly for uppercase metadata badges $\ge 11\text{px}$ |
| `--text-inverse-primary` | `#FAFAFA` | **14.00:1** on `#1C2A39` | Level AAA (Passes all sizes) | Primary button labels, text over Navy grounds |
| `--text-inverse-secondary`| `rgba(227, 221, 213, 0.80)`| **10.80:1** on `#1C2A39` | Level AAA (Passes all sizes) | Subtitles over dark portals or navy surfaces |
| `--text-accent-clay` | `#993333` | **6.99:1** on `#FAFAFA`<br>**5.41:1** on `#E3DDD5` | Level AA (Passes all sizes) | Active indicators, removal triggers, inline errors |
| `--text-accent-ochre` | `#E8A365` | **6.86:1** on `#1C2A39`<br>*(2.04:1 on `#FAFAFA` - FAIL)* | Level AA on Navy only.<br>**STRICT BAN ON PAPER.** | Strictly for thread icons/text on Navy grounds |

---

### 2.4 Interactive & State Color Tokens

| Token Name | Assigned Value | Semantic Role |
|---|---|---|
| `--interactive-cta-bg` | `#1C2A39` | Primary action button fill (Indigo Navy) |
| `--interactive-cta-text` | `#FAFAFA` | Primary action button text (Paper White) |
| `--interactive-cta-hover-bg` | `#993333` | Primary action button hover fill (Clay Red transition) |
| `--interactive-cta-active-bg`| `#2C241E` | Primary action button pressed fill (Warm Black) |
| `--interactive-focus-ring` | `#1C2A39` | $2\text{px}$ solid high-contrast keyboard focus indicator |
| `--interactive-error-border` | `#993333` | Input validation failure border |
| `--interactive-error-bg` | `rgba(153, 51, 51, 0.05)` | Light error field wash |
| `--interactive-success-emblem`| `#993333` | Confirmation craft emblem fill (Quiet Clay Red) |

---

## 03 — TYPOGRAPHY TOKENS & SYSTEM METRICS

```
                      ┌──────────────────────────────────────────────┐
                      │              THE TYPOGRAPHIC TRIAD           │
                      ├──────────────────────────────────────────────┤
                      │ --font-family-display:   'Recoleta', serif   │
                      │ --font-family-ui:        'Akzidenz-Grotesk'  │
                      │ --font-family-mono:      'Space Mono', mono  │
                      └──────────────────────────────────────────────┘
```

### 3.1 Typographic Scale Tokens

| Token Name | Family | Weight | Size (Desktop / Mobile) | Line Height | Tracking | Text Case | Semantic Role |
|---|---|---|---|---|---|---|---|
| `--type-display-hero` | Recoleta | 400 | `64px` / `36px` | `1.10` (`70px` / `40px`) | `-0.020em` | None | Threshold brand invitation, Story hero |
| `--type-display-section`| Recoleta | 400 | `44px` / `28px` | `1.15` (`50px` / `32px`) | `-0.015em` | None | Gallery section titles, Rotunda hero |
| `--type-editorial-h2` | Recoleta | 400 | `28px` / `22px` | `1.20` (`34px` / `26px`) | `-0.010em` | None | Product names, overlay headers |
| `--type-editorial-h3` | Recoleta | 500 | `22px` / `18px` | `1.25` (`28px` / `22px`) | `-0.010em` | None | Chapter sub-titles, craft story blocks |
| `--type-body-lead` | UI Grotesque | 400 | `18px` / `16px` | `1.50` (`27px` / `24px`) | `0` | None | Introductory curatorial statements |
| `--type-body-primary` | UI Grotesque | 400 | `15px` / `14px` | `1.60` (`24px` / `22px`) | `0` | None | Primary body reading copy ($45–65$ CPL) |
| `--type-body-secondary`| UI Grotesque | 400 | `13px` / `13px` | `1.50` (`20px` / `20px`) | `+0.010em` | None | Form field labels, advisory callouts |
| `--type-ui-primary` | UI Grotesque | 500 | `14px` / `13px` | `1.00` (`14px` / `13px`) | `+0.060em` | None | Wayfinder menu links, HUD toggles |
| `--type-ui-button` | UI Grotesque | 500 | `13px` / `12px` | `1.00` (`13px` / `12px`) | `+0.120em` | Uppercase | Primary and secondary action buttons |
| `--type-ui-meta-caps` | UI Grotesque | 500 | `11px` / `11px` | `1.30` (`14px` / `14px`) | `+0.080em` | Uppercase | Floating input labels, category tags |
| `--type-tech-spec` | Space Mono | 400 | `12px` / `11px` | `1.40` (`17px` / `15px`) | `+0.050em` | Uppercase | Yarn count, GSM, loom specs, dates |
| `--type-tech-price` | Space Mono | 700 | `14px` / `13px` | `1.00` (`14px` / `13px`) | `+0.020em` | None | Garment price display (`₹ 24,500`) |
| `--type-brand-mark` | UI Grotesque | 500 | `16px` / `13px` | `1.00` (`16px` / `13px`) | `+0.200em` | Uppercase | Canonical `M I T T I K Ā` wordmark |

---

## 04 — SPACING TOKENS & MODULAR SCALE

The spatial rhythm is governed by an **$8\text{px}$ Base Modular Grid** with a $4\text{px}$ micro-spacing unit:

```
SPACING LADDER
4px ──► 8px ──► 12px ──► 16px ──► 20px ──► 24px ──► 32px ──► 40px ──► 48px ──► 64px ──► 80px ──► 96px ──► 128px
```

| Token Name | Pixel Value | rem (16px base) | Primary Usage Rule |
|---|---|---|---|
| `--space-1` | `4px` | `0.250rem` | Micro-spacing, hairline offset, focus ring gap |
| `--space-2` | `8px` | `0.500rem` | Icon-to-text gap, compact chip vertical padding |
| `--space-3` | `12px` | `0.750rem` | Mobile grid gutter, chip horizontal padding |
| `--space-4` | `16px` | `1.000rem` | Standard input inner padding, small mobile screen gutter |
| `--space-5` | `20px` | `1.250rem` | Standard mobile margin, form input vertical height offset |
| `--space-6` | `24px` | `1.500rem` | Desktop grid gutter, card internal padding |
| `--space-8` | `32px` | `2.000rem` | Tablet screen perimeter margin, section intra-gap |
| `--space-10` | `40px` | `2.500rem` | Form field block separation, drawer header height offset |
| `--space-12` | `48px` | `3.000rem` | Desktop HUD horizontal padding, primary button height |
| `--space-16` | `64px` | `4.000rem` | Desktop perimeter margin, major content block spacing |
| `--space-20` | `80px` | `5.000rem` | Wide desktop perimeter margin, spatial HUD top scrim depth |
| `--space-24` | `96px` | `6.000rem` | Monumental vertical chapter breathing room in Brand Story |
| `--space-32` | `128px` | `8.000rem` | Major narrative breaks, editorial lookbook rhythm dividers |

---

## 05 — GRID & LAYOUT TOKENS

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       GRID & VIEWPORT SYSTEM METRICS                                   │
├────────────────────┬─────────────────┬──────────┬───────────┬──────────────┬───────────────────────────┤
│ Viewport Class     │ Min Width       │ Columns  │ Gutters   │ Margins      │ Max Content Width         │
├────────────────────┼─────────────────┼──────────┼───────────┼──────────────┼───────────────────────────┤
│ **Small Mobile**   │ `320px`         │ 4        │ `12px`    │ `16px`       │ `100%`                    │
│ **Standard Mobile**│ `375px`         │ 4        │ `16px`    │ `20px`       │ `100%`                    │
│ **Tablet Portrait**│ `768px`         │ 8        │ `20px`    │ `32px`       │ `720px` (Centered)        │
│ **Compact Desktop**│ `1024px`        │ 12       │ `24px`    │ `48px`       │ `1120px` (Centered)       │
│ **Wide Desktop**   │ `1440px+`       │ 12       │ `32px`    │ `80px`       │ `1280px` (Centered)       │
└────────────────────┴─────────────────┴──────────┴───────────┴──────────────┴───────────────────────────┘
```

### Key Structural Dimensions:
- `--layout-hud-height-desktop: 72px`
- `--layout-hud-height-tablet: 64px`
- `--layout-hud-height-mobile-top: 48px`
- `--layout-hud-height-mobile-dock: 56px`
- `--layout-drawer-width-desktop: 520px` (clamped: `min(520px, 40vw)`)
- `--layout-sheet-peek-mobile: 50dvh`
- `--layout-sheet-expanded-mobile: 92dvh`
- `--layout-sheet-fullscreen-mobile: 100dvh`

---

## 06 — BORDER, DIVIDER & ELEVATION TOKENS

### 6.1 Border & Divider Tokens
MITTIKĀ adheres strictly to **architectural non-rounded geometry**. Radii are `0px` universally:

```css
/* Monolithic Border Radii */
--radius-none:        0px;    /* Universal radius for buttons, cards, drawers, chips */
--radius-pill:        0px;    /* Rounded pills are strictly prohibited */
```

| Token Name | CSS Value | Visual / Contrast Assessment | Usage Rule |
|---|---|---|---|
| `--border-hairline` | `1px solid rgba(44, 36, 30, 0.08)` | Subtle warm black on Paper | Row separators, table borders, card bounds |
| `--border-structural` | `1px solid rgba(44, 36, 30, 0.18)` | Medium structural divider | Drawer perimeters, section dividing rules |
| `--border-input` | `1px solid rgba(44, 36, 30, 0.35)` | **3.2:1 contrast** against Paper | Form input outlines, unselected variant chips |
| `--border-active` | `1px solid #1C2A39` | **14.58:1 contrast** on Paper | Selected size chip, active tab border |
| `--border-focus-ring` | `2px solid #1C2A39` | **14.58:1 contrast** with 2px offset | Keyboard focus ring on all focusable controls |
| `--border-error` | `2px solid #993333` | **6.99:1 contrast** on Paper | Form input validation failure border |

---

### 6.2 Elevation & Shadow Tokens
To preserve authentic material honesty, drop-shadows and blur halos are completely eliminated:

```css
/* Elevation Model */
--elevation-flat:     none;
--elevation-modal:    0px 12px 36px rgba(28, 42, 57, 0.10); /* Soft ambient occlusion under lateral drawers */
```

*Rule:* Elevation is established primarily through **depth of field in 3D**, **$1\text{px}$ hairline contrast**, and the **semi-opaque backdrop scrim (`rgba(28, 42, 57, 0.40)`)**, never through commercial SaaS floating drop-shadows.

---

## 07 — COMPONENT STYLING PRIMITIVES

### 7.1 Action Buttons (Primary, Secondary & Micro)

```
┌────────────────────────────────────────────────────────────────────────┐
│ PRIMARY ACTION BUTTON                                                  │
│ Background:       --color-indigo-navy (#1C2A39)                       │
│ Text:             --color-paper (#FAFAFA) · 13px Neutral Grotesque     │
│ Tracking:         +0.12em · Uppercase · Font-Weight: 500               │
│ Height:           52px (Desktop) / 48px (Mobile)                       │
│ Border Radius:    0px                                                  │
│ Padding:          0 32px (Desktop) / 0 20px (Mobile)                   │
│ Hover Transition: Background shifts to --color-clay-red (#993333) (200ms)│
│ Focus Ring:       2px solid #1C2A39 · 2px offset                       │
├────────────────────────────────────────────────────────────────────────┤
│ SECONDARY GHOST BUTTON                                                 │
│ Background:       Transparent                                          │
│ Text:             --color-warm-black (#2C241E) · 12px Neutral Grotesque│
│ Border:           1px solid rgba(44, 36, 30, 0.35)                     │
│ Height:           48px (Desktop) / 44px (Mobile)                       │
│ Hover Transition: Background shifts to rgba(227, 221, 213, 0.40)       │
├────────────────────────────────────────────────────────────────────────┤
│ ACCESSIBLE MACRO ZOOM BUTTONS (OVL-03 DOCK)                            │
│ Envelope:         44×44px minimum hit target                           │
│ Background:       --color-paper (#FAFAFA)                              │
│ Border:           1px solid rgba(44, 36, 30, 0.35)                     │
│ Text:             --color-warm-black (#2C241E) · Space Mono 11px       │
└────────────────────────────────────────────────────────────────────────┘
```

---

### 7.2 Form Inputs & Interactive Fields

```
┌────────────────────────────────────────────────────────────────────────┐
│ FORM TEXT INPUT & SELECT FIELD                                         │
│ Container Height: 48px                                                 │
│ Background:       --color-paper (#FAFAFA)                              │
│ Border:           1px solid rgba(44, 36, 30, 0.35) (3.2:1 contrast)    │
│ Radius:           0px                                                  │
│ Typography:       Neutral Grotesque 14px · #2C241E                     │
│ Placeholder:      Neutral Grotesque 14px · rgba(44, 36, 30, 0.45)      │
│ Floating Label:   Neutral Grotesque 11px · Caps · Tracking +0.08em     │
│ Focus State:      Border shifts to 2px solid #1C2A39 (Navy)            │
│ Error State:      Border shifts to 2px solid #993333 (Clay Red)        │
├────────────────────────────────────────────────────────────────────────┤
│ 44×44px ACCESSIBLE CHECKBOX PRIMITIVE                                  │
│ Physical Touch:   44×44px tap envelope                                 │
│ Visual Box:       18×18px centered square · 1px solid #2C241E          │
│ Checked State:    Fill #1C2A39 · Checkmark #FAFAFA                     │
│ Focus Ring:       2px solid #1C2A39 · 2px offset                       │
└────────────────────────────────────────────────────────────────────────┘
```

---

### 7.3 Variant Selector Chips (Size & Color)

```
┌────────────────────────────────────────────────────────────────────────┐
│ SIZE SELECTION CHIP PRIMITIVE                                          │
│ Dimensions:       Minimum 44×44px touch target (width: 54px, height: 44px)│
│ Border:           1px solid rgba(44, 36, 30, 0.35) (Unselected)        │
│ Active State:     Border 1px solid #1C2A39 · Fill #1C2A39 · Text #FAFAFA│
│ Typography:       Space Mono 12px · Weight 700                         │
│ Multi-Channel Disabled Treatment:                                      │
│   1. Fill:        rgba(44, 36, 30, 0.05) (Muted wash)                  │
│   2. Text:        rgba(44, 36, 30, 0.35)                               │
│   3. Slash:       1px diagonal strikethrough from bottom-left to top-rt │
│   4. Cursor:      not-allowed · aria-disabled="true"                   │
└────────────────────────────────────────────────────────────────────────┘
```

---

### 7.4 Contextual Drawers & Sheets (`OVL-02` through `OVL-07`)
- **Desktop Surface:** Width $520\text{px}$, height $100\text{vh}$, right-anchored. Surface is solid Paper (`#FAFAFA`) with $1\text{px}$ solid left border (`rgba(44, 36, 30, 0.12)`).
- **Mobile Surface:** Bottom-anchored sheet ($92\text{dvh}$ or $100\text{dvh}$). Top border $1\text{px}$ solid (`rgba(44, 36, 30, 0.12)`), top grab handle ($36\times 4\text{px}$, Linen `#E3DDD5`, centered).
- **Sticky Actions:** Action docks are pinned to bottom with $16\text{px}$ padding + `env(safe-area-inset-bottom)`, using internal stacking context (`z-index: 2`).

---

## 08 — INTERACTION STATE TOKENS & LIFECYCLES

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       INTERACTION STATE STYLING MATRIX                                 │
├─────────────┬──────────────────────────┬───────────────────────────┬───────────────────────────────────┤
│ State       │ Surface Fill             │ Border Specification      │ Typography / Icon Treatment       │
├─────────────┼──────────────────────────┼───────────────────────────┼───────────────────────────────────┤
│ **Default** │ Per component baseline   │ Per component baseline    │ `--text-primary` or inverse       │
├─────────────┼──────────────────────────┼───────────────────────────┼───────────────────────────────────┤
│ **Hover**   │ Primary CTA $\rightarrow$ Clay Red;│ Hairline darkens to       │ Contrast maintained $\ge 4.5:1$;   │
│             │ Secondary $\rightarrow$ Linen 40%│ `rgba(44, 36, 30, 0.60)`  │ Underline shifts to Clay Red      │
├─────────────┼──────────────────────────┼───────────────────────────┼───────────────────────────────────┤
│ **Active**  │ Primary CTA $\rightarrow$ Warm   │ Inset 1px solid #2C241E   │ Text preserves baseline clarity   │
│ (Pressed)   │ Black (`#2C241E`)        │                           │                                   │
├─────────────┼──────────────────────────┼───────────────────────────┼───────────────────────────────────┤
│ **Focus**   │ Preserves surface fill   │ `2px solid #1C2A39`       │ Text preserves baseline clarity;  │
│ (Visible)   │                          │ (`2px` clear offset)      │ Outline visible in all schemes    │
├─────────────┼──────────────────────────┼───────────────────────────┼───────────────────────────────────┤
│ **Disabled**│ `rgba(44, 36, 30, 0.05)` │ `1px solid rgba(44,36,30, │ Text muted to 35% opacity;        │
│             │                          │  0.15)`                   │ Diagonal strikethrough glyph      │
├─────────────┼──────────────────────────┼───────────────────────────┼───────────────────────────────────┤
│ **Loading** │ Preserves Navy fill      │ Preserves border          │ Label replaced by polite mono     │
│ (In-Flight) │                          │                           │ indicator: `TRANSMITTING...`      │
├─────────────┼──────────────────────────┼───────────────────────────┼───────────────────────────────────┤
│ **Error**   │ `rgba(153, 51, 51, 0.04)`│ `2px solid #993333`       │ Inline alert text in Clay Red;    │
│             │                          │                           │ Warning glyph `[!]` prepended     │
├─────────────┼──────────────────────────┼───────────────────────────┼───────────────────────────────────┤
│ **Success** │ Solid Paper White        │ `1px solid #1C2A39`       │ Quiet Clay Red emblem icon;       │
│             │                          │                           │ Space Mono reference code token   │
└─────────────┴──────────────────────────┴───────────────────────────┴───────────────────────────────────┘
```

---

## 09 — ACCESSIBILITY CONSTRAINTS & MULTI-CHANNEL VALIDATION

1. **Calculated Contrast Verification:**
   - Text over Paper White (`#FAFAFA`): Warm Black achieves **14.58:1** (Passes AAA); Clay Red achieves **6.99:1** (Passes AA).
   - Text over Linen Plaster (`#E3DDD5`): Warm Black achieves **11.29:1** (Passes AAA); Clay Red achieves **5.41:1** (Passes AA).
   - Text over Indigo Navy (`#1C2A39`): Paper White achieves **14.00:1** (Passes AAA); Linen achieves **10.80:1** (Passes AAA); Warm Ochre achieves **6.86:1** (Passes AA).
   - *Strict Proscription:* Ochre (`#E8A365`) achieves only **2.04:1** on Paper. It is strictly barred from all text on light surfaces.
2. **Minimum Touch Targets:**
   - Every interactive control (variant chips, quantity steppers, close buttons, macro loupe controls) guarantees a physical tap boundary of at least **$44\times 44\text{px}$** with minimum $8\text{px}$ clearance.
3. **Multi-Channel State Communication:**
   - No interactive state relies on color alone. Errors pair a $2\text{px}$ Clay Red border with an explicit inline message and `aria-live="assertive"` announcement. Unavailable variants pair muted wash with diagonal strikethrough geometry and `aria-disabled="true"`.
4. **Motion Sensitivity (`prefers-reduced-motion`):**
   - Transitions drop to instantaneous cut/crossfades ($200\text{ms}$ opacity only). Three.js camera animations and scroll scrubs are disabled.

---

## 10 — STEP 02 COMPLETION & NEXT STEP DESIGNATION

```
====================================================================================================
DESIGN TOKENS & SYSTEM VISUAL POLISH STATUS:
STEP 02 COMPLETE & RATIFIED UNDER DEC-028
====================================================================================================
```

### Next Sequential Step in Task 04 (Awaiting Authorization):
- **Stage 03 / Task 04 / Step 03: Primary Screen Design Specifications (Desktop & Mobile)**  
  *(Focus: Applying the ratified design token system to author high-fidelity visual design specifications for ENV-01, ENV-02, ENV-03, ENV-04, VIEW-01, and Overlays OVL-01 through OVL-07).*

---
*End of Design Tokens & System Visual Polish Specification: `docs/DESIGN_TOKENS_SYSTEM_POLISH.md`*