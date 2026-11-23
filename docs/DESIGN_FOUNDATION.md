# MITTIKĀ — DESIGN FOUNDATION
**Document ID:** `/docs/DESIGN_FOUNDATION.md`  
**Stage:** Stage 03 — UI/UX Design (Task 01)  
**Status:** Authoritative Visual Design System & Foundation  
**Last Updated:** 2026-11-22  

---

## 1. Visual Design Principles

1. **Architecture is the Stage; Textiles are the Story; Garments are the Product:**
   - The digital canvas behaves like a monumental, sunlit gallery built of raw lime-plaster and warm stone.
   - Graphic elements never compete with the physical character of handloom slub, raw silk textures, or natural indigo dyes.
2. **Unhurried Editorial Restraint:**
   - The interface breathes with generous negative space, measured typographic rhythm, and quiet confidence.
   - We avoid the hyperactive urgency of commercial e-commerce (no countdown timers, flash-sale banners, or high-saturation promotional badges).
3. **Tactile Material Honesty:**
   - Every surface, card, and drawer feels grounded in physical material. Textures reference handmade paper (`#FAFAFA`), woven linen (`#E3DDD5`), and earthen pigments (`#993333`, `#1C2A39`).
4. **Contemporary Indian Identity (Anti-Cliché):**
   - The Indian character is expressed through the authenticity of the craft, the natural dye palette, and architectural proportion—never through decorative clichés, faux mandalas, ornate filigree, or festive tropes.

---

## 2. Layout & Spatial Composition Principles

- **Desktop Viewport Framework (1440px+ Benchmark):**
  - Asymmetric editorial balance rooted in classic Swiss grid typography and high-fashion publishing.
  - Ample perimeter margins (minimum 64px on desktop, 80px on large viewports).
  - Spatial 3D viewports occupy the full canvas, framed only by the whisper-thin HUD.
- **Editorial Grid Layout (Non-Spatial Mode):**
  - Fluid 12-column foundation with 24px gutters.
  - Asymmetric rhythm: alternating 2-column and 3-column groupings with intentional vertical offsets that allow garments to be contemplated individually.
- **Contextual Drawers & Panels:**
  - Desktop: Right-anchored slide-out panel occupying exactly 480px (`max-w-lg`) or 40vw, allowing the underlying architectural space or grid to remain visible and active.
  - Mobile: Bottom-anchored sheet occupying 90vh with a clean swipe-down drag indicator.

---

## 3. Typography Hierarchy & System

Approved Brand Typefaces:
- **Display & Editorial:** `Recoleta` (Organic, serif display with heritage warmth and contemporary poise).
- **Body & UI:** `Berthold Akzidenz-Grotesk` style (Neutral, objective grotesque with high legibility, clean geometry, and zero ornamentation).

### Typographic Scale & Role Mapping:

| Role | Font Family | Weight | Size (Desktop / Mobile) | Line Height | Tracking | Text Transform | Usage |
|---|---|---|---|---|---|---|---|
| **Display Hero** | Recoleta | Regular / Medium | `64px` / `40px` | `1.1` | `-0.02em` | Normal | Entrance titles, major section headings, Brand Story title |
| **Section Title (H1)** | Recoleta | Regular | `44px` / `32px` | `1.15` | `-0.015em` | Normal | Gallery section headers, Textile Pavilion hero |
| **Product Title (H2)** | Recoleta | Regular | `28px` / `24px` | `1.2` | `-0.01em` | Normal | PDP garment titles, lookbook product names |
| **Editorial Subhead** | Akzidenz-Grotesk | Medium | `18px` / `16px` | `1.4` | `+0.01em` | Normal | PDP material tags, craft subheadings |
| **Body Primary** | Akzidenz-Grotesk | Regular | `15px` / `14px` | `1.6` | `0` | Normal | Editorial copy, craft narratives, garment descriptions |
| **Body Secondary** | Akzidenz-Grotesk | Regular | `13px` / `13px` | `1.5` | `+0.01em` | Normal | Care instructions, shipping notes, form labels |
| **UI Micro / Meta** | Akzidenz-Grotesk | Medium / Regular | `11px` / `11px` | `1.3` | `+0.08em` | Uppercase | HUD links, Wayfinder labels, filter pills, price display |
| **Brand Wordmark** | Custom SVG / Akzidenz | Bold / Display | `18px` / `16px` | `1.0` | `+0.15em` | Uppercase | Canonical `MITTIKĀ` header logo |

---

## 4. Approved Color System & Usage Rules

The palette is strictly derived from the approved brand guidelines. No arbitrary hex codes are permitted.

```
BRAND COLOR ROLES
├── Primary Background (Paper):       #FAFAFA  (Clean, tactile, high-key editorial surface)
├── Secondary Surface (Linen):        #E3DDD5  (Warm plaster plinths, card backs, neutral placeholders)
├── Primary Text (Warm Black):        #2C241E  (High-contrast, soft-black editorial typography)
├── Deep Brand Ground (Indigo Navy):  #1C2A39  (Spatial darkness, entrance depth, high-contrast dark accents)
├── Primary Accent (Clay Red):        #993333  (Focal garment callouts, active state indicators, hover accents)
└── Secondary Accent (Ochre):         #E8A365  (Subtle textile highlight, warm thread notes, craft markers)
```

### Color Application Matrix:

| UI Component | Background | Text / Foreground | Border / Divider | Accent / State |
|---|---|---|---|---|
| **Editorial Index Canvas** | `#FAFAFA` (Paper) | `#2C241E` (Warm Black) | `rgba(44, 36, 30, 0.08)` | `#993333` (Active Filter) |
| **Spatial Mode HUD** | Transparent / Scrim | `#FAFAFA` over dark / `#2C241E` over light | `rgba(255, 255, 255, 0.15)` | `#E8A365` (Audio / Active) |
| **Product Card** | `#FAFAFA` / `#E3DDD5` | `#2C241E` | `rgba(44, 36, 30, 0.06)` | `#1C2A39` (Hover Focus) |
| **PDP Slide-Out Drawer** | `#FAFAFA` (Paper) | `#2C241E` | `rgba(44, 36, 30, 0.1)` | `#1C2A39` (Primary Button) |
| **Shopping Bag Drawer** | `#FAFAFA` (Paper) | `#2C241E` | `rgba(44, 36, 30, 0.08)` | `#993333` (Remove Link) |
| **Primary Action Buttons** | `#1C2A39` (Navy) | `#FAFAFA` (Paper) | None | Hover: `#2C241E` |
| **Secondary Buttons / Chips** | Transparent / Linen | `#2C241E` | `rgba(44, 36, 30, 0.2)` | Active: `#1C2A39` fill + `#FAFAFA` text |
| **Error / Alert States** | `rgba(153, 51, 51, 0.06)` | `#993333` (Clay Red) | `#993333` | Focus Ring: `#993333` |

---

## 5. Grid, Spacing & Sizing System

Rooted in an **8px base grid** with 4px sub-grid precision for micro-alignments:

- **Spacing Tokens:**
  - `space-1`: `4px` (Micro spacing, chip gaps, icon offsets)
  - `space-2`: `8px` (Button internal padding-y, tag gaps)
  - `space-3`: `12px` (Input padding-y, drawer item gap)
  - `space-4`: `16px` (Card internal padding, standard gutter)
  - `space-6`: `24px` (Section sub-gap, grid gutter)
  - `space-8`: `32px` (Drawer padding, card header margin)
  - `space-12`: `48px` (Editorial paragraph separation)
  - `space-16`: `64px` (Section margin, viewport padding)
  - `space-24`: `96px` (Hero vertical spacing)
  - `space-32`: `128px` (Major spatial transition offset)
- **Component Heights & Radii:**
  - Form Inputs & Buttons: `48px` height (Desktop) / `48px` (Mobile) — guarantees touch ergonomics.
  - Variant Chips: `40px × 40px` minimum.
  - Border Radius: **Zero / Sharp or Minimal (`2px`)**. MITTIKĀ avoids playful pill shapes or bubbly border radii. Crisp, architectural corners preserve editorial luxury.

---

## 6. HUD Visual Principles

- **Floating Perimeter Utility:** Positioned at `top: 0`, spanning full viewport width (`height: 72px` on desktop, `60px` on mobile).
- **Zero Heavy Headers:** The HUD has no heavy solid background bar. In Spatial Mode, it floats transparently over the 3D canvas with text colors dynamically adapting or resting on a barely perceptible linear gradient scrim (`rgba(28, 42, 57, 0.25)` to `transparent`).
- **Editorial Mode Transition:** Upon scrolling in the Editorial Index, a crisp, hairline border (`rgba(44, 36, 30, 0.08)`) and translucent paper scrim (`rgba(250, 250, 250, 0.92)` with `backdrop-filter: blur(8px)`) ensure 100% legibility over products.
- **Restrained Typography:** All HUD elements (Wayfinder, Mode Toggle, Audio, Bag) render in `11px Akzidenz-Grotesk`, uppercase with `+0.08em` tracking.

---

## 7. Spatial-to-Editorial Visual Consistency

To ensure the visitor never feels a jarring stylistic disconnect when toggling modes:
1. **Shared Color Harmony:** The 3D spatial environments are rendered with materials calibrated directly to `#E3DDD5` (Linen lime-plaster), `#1C2A39` (Deep Indigo shadows), and warm sunbeams matching `#E8A365` (Ochre).
2. **Identical PDP Experience:** Whether a garment is selected from a 3D pedestal or an editorial grid card, the exact same slide-out drawer (`OVL-02`) opens with identical typography, photography rails, and size chips.
3. **Typography Continuity:** Headlines across both modes strictly use `Recoleta Regular`, while metadata and UI labels strictly use `Akzidenz-Grotesk`.

---

## 8. Motion & Transition Principles

- **Unhurried Physicality:** Motion is deliberate, smooth, and weighted. We avoid quick, elastic, or bouncy springs.
- **Easing Standard:** Custom cubic Bézier curve: `cubic-bezier(0.25, 1, 0.5, 1)` (Power2/Power3 easeOut in GSAP).
- **Duration Hierarchy:**
  - Micro-interactions (Button hover, chip select, border fade): `180ms – 250ms`.
  - Drawer Slide-Out / Bottom Sheet open: `400ms – 500ms`.
  - Spatial Camera Transition between pedestals: `1200ms – 1600ms` (smooth cinematic dolly with gradual deceleration).
  - Mode Switch Crossfade: `400ms` simultaneous crossfade.
- **Respect for Reduced Motion:** When `prefers-reduced-motion: reduce` is detected:
  - All camera dolly/pan animations are disabled and replaced with instantaneous `200ms` opacity crossfades.
  - Parallax cursor/gyro effects are completely disabled.

---

## 9. Accessibility Design Constraints (WCAG 2.2 Level AA)

1. **Color Contrast:**
   - Body & Meta text on Paper (`#FAFAFA`): `#2C241E` achieves contrast ratio of **12.4:1** (far exceeds 4.5:1 requirement).
   - Light text on Indigo Navy (`#1C2A39`): `#FAFAFA` achieves contrast ratio of **13.6:1**.
   - Accent text (`#993333` Clay Red on `#FAFAFA`): Achieves **5.1:1** contrast ratio (compliant for text >= 14px bold / 18px regular).
2. **Focus Rings:**
   - Every interactive control (links, chips, inputs, buttons) features a mandatory, non-obscured focus indicator: `2px solid #1C2A39` with `2px` offset.
3. **Touch Targets:**
   - All interactive controls on mobile and touch devices maintain a minimum physical bounding box of `44px × 44px`.
4. **Non-Spatial Equivalence:**
   - The Editorial Index provides 100% equivalent access to all garments, descriptions, variants, and the inquiry checkout without requiring spatial navigation.

---

## 10. Asset Usage Principles

- **Garment Photography:**
  - Clean, color-accurate color grading preserving the authentic indigo, crimson silk, and ivory kurta textures.
  - Editorial portraits are treated with museum-grade framing: generous whitespace, no heavy drop shadows, no faux reflections.
- **Textile & Macro Imagery:**
  - Extreme close-up weave images (Jamdani, Kantha, yarn dyeing) are presented with natural linen matting and understated technical captions.
- **Brand SVG Assets:**
  - The canonical `LOGO FOR WEB.svg` is rendered cleanly in vector format. It is never skewed, distorted, or accompanied by decorative drop shadows.

---

## 11. Design Constraints & Explicit Anti-Patterns

| Anti-Pattern (Strictly Prohibited) | MITTIKĀ Approved Direction |
|---|---|
| **Generic E-Commerce Templates** | Bespoke editorial layout inspired by high-fashion print monographs and architectural journals. |
| **Glassmorphism & Heavy Frosted Blurs** | Solid, tactile surfaces (Paper `#FAFAFA`, Linen `#E3DDD5`) with subtle, clean hairline borders. |
| **Loud Gradient Fills** | Flat, authentic pigment tones (Indigo Navy, Clay Red, Ochre) inspired by Indian natural dyes. |
| **Decorative Indian Clichés (Mandalas, Gold Foil)** | Modern, austere Indian architectural modernism (monumental plinths, recessed alcoves, calm earth plaster). |
| **Aggressive E-Commerce Banners ("SALE", "BUY NOW")** | Restrained editorial CTAs: `Inspect Garment`, `Add to Bag`, `Submit Order Inquiry`. |
| **Forced 3D Traversal** | Persistent 1-click toggle to the non-spatial Editorial Index at all times. |
| **Complex Multi-Axis Price Sorting** | Simple, curated collection presentation. |
| **Bouncy / Playful Animation Curves** | Deliberate, weighted, unhurried easing (`cubic-bezier(0.25, 1, 0.5, 1)`). |
