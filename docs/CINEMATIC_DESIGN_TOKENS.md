# MITTIKĀ — CINEMATIC DESIGN TOKEN SPECIFICATION

**Document Version:** 1.0  
**Status:** Formalized & Active  
**Scope:** Cinematic Web Experience (Acts 01–05) & Global Integration  
**Framework:** Tailwind CSS v3.4 + CSS Custom Properties  
**Repository:** `D:\Portfolio projects\Mittika\WEBSITE`  
**Execution Date:** November 24, 2026  

---

## 1. DESIGN PHILOSOPHY & FOUNDATIONS

The MITTKĀ design token system bridges traditional Indian handloom craft with sharp Swiss/Nordic architectural modernism. 

The visual identity is governed by four core principles:
1. **Material Realism:** Surfaces evoke physical textiles (unbleached Bengal cotton, raw khadi, matka silk, indigo vat wash, and limestone gallery surfaces).
2. **Architectural Restraint:** Zero-radius borders (`rounded-none` / `0px`), crisp hairline borders (`1px`), and structured spatial grid alignment.
3. **Dual Atmosphere:**
   - **Production Website:** Lit gallery linen canvas (`#E3DDD5`) with warm-black typography (`#2C241E`).
   - **Cinematic Experience:** Atmospheric museum sanctuary with dark charcoal canvas (`#1E1C1A`), deep gallery void (`#181716`), and bone-white architectural typography (`#F7F5F0`).
4. **Curatorial Typography:** Editorial hierarchy combining Cormorant Garamond (classical serif display), Inter (clean modernist body), and Space Mono (technical telemetry/metadata).

---

## 2. COLOR PALETTE

### 2.1 Canonical Global Brand Palette
Declared in `tailwind.config.js` and `:root` (`src/index.css`), shared across production and cinematic experiences:

| Token Name | Tailwind Class | CSS Variable | Hex Code | Semantic Role |
|---|---|---|---|---|
| `paper` | `bg-paper`, `text-paper` | `--color-paper` | `#FAFAFA` | Pure exhibition paper white; card backgrounds, high-contrast modal grounds. |
| `linen` | `bg-linen`, `text-linen` | `--color-linen` | `#E3DDD5` | Primary production canvas; unbleached handloom cotton tone. |
| `warm-black` | `bg-warm-black`, `text-warm-black` | `--color-warm-black` | `#2C241E` | Primary production typography; deep natural charcoal-umber pigment. |
| `indigo-navy` | `bg-indigo-navy`, `text-indigo-navy` | `--color-indigo-navy` | `#1C2A39` | Brand anchor; natural indigo vat dye tone; primary button and selection fill. |
| `clay-red` | `bg-clay-red`, `text-clay-red` | `--color-clay-red` | `#993333` | Artisanal accent; terracotta earthenware dye; active toggles and warning tags. |
| `warm-ochre` | `bg-warm-ochre`, `text-warm-ochre` | `--color-warm-ochre` | `#E8A365` | Warm solar accent; raw brass and madder warmth. |
| `border-linen` | `border-border-linen` | `--color-border-linen` | `#C8C2B8` | Subtle divider on linen canvas; hairpins and card separation. |

### 2.2 Formalized Cinematic Experience Tokens
Formalized in Stage 4.2.4 to eliminate arbitrary hex values (`#181716`, `#1E1C1A`, `#F7F5F0`, `#C4975A`) across cinematic scenes:

| Token Name | Tailwind Class | CSS Variable | Hex Code | Semantic Role |
|---|---|---|---|---|
| `canvas-dark` | `bg-canvas-dark`, `border-canvas-dark` | `--color-canvas-dark` | `#181716` | Deep museum gallery void; primary canvas for Act 03 (Textile) and Act 04 (Garment). |
| `canvas-charcoal` | `bg-canvas-charcoal`, `border-canvas-charcoal` | `--color-canvas-charcoal` | `#1E1C1A` | Raw charcoal studio canvas; background for Act 02 (Thread) and Preview HUD. |
| `bone-white` | `text-bone-white`, `border-bone-white` | `--color-bone-white` | `#F7F5F0` | Primary high-contrast architectural typography on dark canvases; Act 01 paper ground. |
| `thread-ochre` | `text-thread-ochre`, `stroke-thread-ochre` | `--color-thread-ochre` | `#C4975A` | Hand-spun thread vector stroke; warm filament accent line in Act 02. |

---

## 3. TYPOGRAPHY SYSTEM

### 3.1 Font Families
| Token | CSS Font Family | Tailwind Class | Semantic Application |
|---|---|---|---|
| Display | `'Cormorant Garamond', 'Recoleta', Georgia, serif` | `font-serif` / `font-display` | Chapter headlines, Act titles, garment names, editorial pull quotes. |
| Body | `'Inter', 'Neutral Grotesque', sans-serif` | `font-sans` / `font-body` | Narrative monologues, curatorial prose, body descriptions. |
| Monospace | `'Space Mono', monospace` | `font-mono` | Architectural telemetry, phase indices, progress percentages, technical specs. |

### 3.2 Typography Scale & Tracking Conventions
| Role | Font Family | Size (Mobile $\rightarrow$ Desktop) | Tracking | Leading |
|---|---|---|---|---|
| **Editorial Hero** | Display | `text-2xl` (24px) $\rightarrow$ `text-6xl` (60px) | `tracking-tight` (-0.025em) | `leading-[1.08]` |
| **Section Title** | Display | `text-xl` (20px) $\rightarrow$ `text-4xl` (36px) | `tracking-tight` (-0.025em) | `leading-tight` |
| **Curatorial Prose** | Body | `text-xs` (12px) $\rightarrow$ `text-base` (16px) | `tracking-normal` (0) | `leading-relaxed` (1.625) |
| **Telemetry / Index** | Monospace | `text-[8px]` $\rightarrow$ `text-[11px]` | `tracking-wider` (0.05em) | `leading-none` |
| **Chapter Eyebrow** | Monospace | `text-[9px]` $\rightarrow$ `text-xs` (12px) | `tracking-[0.2em]` / `[0.25em]` | `leading-none` |

---

## 4. LAYOUT & SPATIAL GEOMETRY

### 4.1 Viewport Pinning & Height
- **Pinned Scene Height:** `100dvh` (fallback `100vh`) via `.cinematic-pinned-viewport`. Prevents mobile address bar reflow jumps.
- **Scroll Container Track:** `h-[300vh]` to `h-[500vh]` depending on narrative phase density.
- **Zero Border Radius:** Strictly enforced `0px` radius (`--radius-none: 0px`, `rounded-none`). No rounded pill buttons, rounded card corners, or soft bevels.

### 4.2 Container Max-Width Scale
| Token | Pixel Equivalent | Application |
|---|---|---|
| `max-w-5xl` | 1024px | Fixed floating Preview HUD and telemetry controls. |
| `max-w-6xl` | 1152px | Curatorial scene content and text plates. |
| `max-w-7xl` | 1280px | Full cinematic spatial stage and split-plate viewports. |

### 4.3 Standard Margins & Padding
- **Viewport Outer Gutter:** `p-4 sm:p-8 lg:p-12` (fluid horizontal margin across all acts).
- **HUD Internal Padding:** `px-2.5 sm:px-6 py-2 sm:py-3`.
- **Card Plate Padding:** `p-3.5 sm:p-4 lg:p-6`.

---

## 5. MOTION & CHOREOGRAPHY TOKENS

### 5.1 GSAP ScrollTrigger Standards
| Parameter | Standard Value | Rationale |
|---|---|---|
| **Normal Scrub** | `1.0` | 1-second lag smoothing; provides fluid physical inertia on wheel/touch. |
| **Architectural Scrub** | `1.2` | Slightly heavier momentum used in Act 04 (Garment) for monumental physical presence. |
| **Transition Ease** | `"power2.out"` | Decelerating entrance curves for natural spatial settling. |
| **Cross-fade Ease** | `"power2.inOut"` | Symmetrical opacity transitions between phases. |
| **Scrubbed Motion** | `"none"` | Linear mapping between scroll offset and spatial progress. |

### 5.2 Accessibility & Reduced Motion
- When `prefers-reduced-motion: reduce` or `manualReducedMotion === true`:
  - Scroll tracks collapse from `300–500vh` to `auto` / `min-h-[100dvh]`.
  - Pinned viewports unpin (`position: relative !important`).
  - All scene phases unstack into a linear editorial article.
  - GSAP animations bypass tweening (`duration: 0.01ms`).

---

## 6. SURFACES & COMPONENT PATTERNS

### 6.1 Preview Control HUD
```tsx
className="fixed top-2 left-2 right-2 sm:top-4 sm:left-4 sm:right-4 z-50 max-w-5xl mx-auto bg-neutral-900/95 backdrop-blur-md border border-neutral-700 shadow-xl px-2.5 sm:px-6 py-2 sm:py-3 flex items-center justify-between font-mono text-[9px] sm:text-[11px] uppercase tracking-wider text-bone-white box-border rounded-none"
```

### 6.2 Narrative Phase Information Plate
```tsx
className="bg-neutral-900/85 backdrop-blur-md border border-neutral-700/80 p-4 sm:p-6 max-w-lg shadow-2xl rounded-none box-border"
```

### 6.3 Specimen Card Plate
```tsx
className="bg-canvas-dark/90 border border-neutral-800 p-2 sm:p-3 rounded-none overflow-hidden box-border"
```

---

## 7. INTENTIONAL EXCEPTIONS (NOT TOKENIZED)

The following values are deliberately retained as component-specific inline declarations to avoid over-abstraction:
1. **SVG Vector Paths & Coordinates:** Cubic Bezier control points and tension line coordinates in `Act02ThreadScene.tsx`.
2. **Opacity Modifiers:** Subtle ambient video and background opacity classes (`opacity-25`, `opacity-35`, `opacity-90`) tailored to individual visual balance.
3. **Filter Brightness/Contrast:** Exact image grading filters (`brightness-[0.96] contrast-[1.06]`) applied to preserve fabric thread visibility.
