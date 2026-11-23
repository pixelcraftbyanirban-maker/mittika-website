# MITTIKĀ — WIREFRAME: PERSISTENT HUD & GLOBAL NAVIGATION
**Document ID:** `/docs/WIREFRAME_HUD_GLOBAL_NAVIGATION.md`  
**Stage:** Stage 03 — UI/UX Design (Task 03 — Step 1 — Revised)  
**Status:** Authoritative Structural Wireframe & Interaction Layout  
**Last Updated:** 2026-11-22  

---

## 1. Executive Summary & Core Purpose

This document establishes the structural wireframe, layout math, spatial positioning, keyboard tab flow, and responsive behavior of the **Persistent Minimal HUD (`OVL-01`)** and its integrated **Wayfinder Dropdown**.

The HUD is the unified global navigation layer of MITTIKĀ. It remains anchored to the viewport across both Spatial Discovery and Editorial Index modes, providing immediate, non-destructive navigation, instant mode switching, audio control, and global shopping bag access.

---

## 2. Desktop Structural Wireframes (1024px – 1440px+)

### A. Desktop Default State (Spatial Mode — Viewport Top)
```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [72px HUD CONTAINER — FIXED VIEWPORT TOP — Z-INDEX: 50 — PADDING: 0 48px/80px]                                         │
│                                                                                                                        │
│  [LEFT: WAYFINDER TRIGGER]                 [CENTER: BRAND WORDMARK]              [RIGHT: UTILITIES & COMMERCE]         │
│  ┌───────────────────────┐                 ┌──────────────────────┐              ┌──────────────┬─────┬─────────────┐  │
│  │ ❖ GALLERY       ▾     │                 │      M I T T I K Ā   │              │ SPATIAL|INDEX│  🔇 │   BAG (0)   │  │
│  └───────────────────────┘                 └──────────────────────┘              └──────────────┴─────┴─────────────┘  │
│   (min 44×44px hit target)                  (Non-destructive home)                (Mode switch)  (Audio)(Cart drawer)  │
│                                                                                                                        │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│ (Subtle vertical linear gradient scrim: rgba(28, 42, 57, 0.20) -> transparent over 80px for contrast over 3D)          │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### B. Desktop Scrolled State (Editorial Index Mode)
```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [72px HUD — BACKGROUND: rgba(250, 250, 250, 0.95) — BACKDROP-BLUR: 8px — BORDER-BOTTOM: 1px SOLID rgba(44,36,30,0.08)] │
│                                                                                                                        │
│  ┌───────────────────────┐                 ┌──────────────────────┐              ┌──────────────┬─────┬─────────────┐  │
│  │ ❖ COLLECTION    ▾     │                 │      M I T T I K Ā   │              │ SPATIAL|INDEX│  🔇 │   BAG (2)   │  │
│  └───────────────────────┘                 └──────────────────────┘              └──────────────┴─────┴─────────────┘  │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### C. Desktop Expanded Wayfinder Dropdown State
```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│  ┌───────────────────────┐                                                                                             │
│  │ ❖ GALLERY       ▴     │ (Active Trigger State — aria-expanded="true")                                               │
│  ├───────────────────────┴──────────────────────────────┐                                                              │
│  │ [WAYFINDER DROPDOWN — BG: #FAFAFA — BORDER: 1px]     │                                                              │
│  │                                                      │                                                              │
│  │  01. ENTRANCE                                        │ -> (min 44px link height; font-ui-primary 14px)              │
│  │  ─────────────────────────────────────────────────── │                                                              │
│  │  02. CENTRAL GALLERY           [CURRENT]             │ -> (Visual bullet / high-contrast label)                     │
│  │  ─────────────────────────────────────────────────── │                                                              │
│  │  03. TEXTILE PAVILION                                │ -> (Navigates to craft chamber)                              │
│  │  ─────────────────────────────────────────────────── │                                                              │
│  │  04. BRAND STORY                                     │ -> (Navigates to brand manifesto)                            │
│  └──────────────────────────────────────────────────────┘                                                              │
│                                                                                                                        │
│ [BACKDROP SCRIM: Transparent click-shield dismisses dropdown on outside click or Esc]                                  │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Tablet Structural Wireframe (768px – 1023px)

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [64px HUD CONTAINER — PADDING: 0 32px — Z-INDEX: 50]                                                     │
│                                                                                                          │
│  [LEFT: COMPACT WAYFINDER]             [CENTER: WORDMARK]                 [RIGHT: COMPACT CONTROLS]      │
│  ┌────────────────────┐                ┌──────────────────┐               ┌──────────┬────┬───────────┐  │
│  │ ❖ GALLERY    ▾     │                │   M I T T I K Ā  │               │ 3D|INDEX │ 🔇 │  BAG (1)  │  │
│  └────────────────────┘                └──────────────────┘               └──────────┴────┴───────────┘  │
│   (min 44×44px target)                  (Non-destructive)                  (Pill)    (Mute)(Drawer)   │
└──────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Mobile Structural Architecture (320px – 767px)

### A. Unified HUD System (Responsive Rearrangement)
On mobile screens (`< 768px`), the Persistent HUD is **responsively rearranged into two ergonomic sub-regions of a single unified navigation system**:
1. **Top Header Bar (`60px` height):** Pinned to viewport top. Houses high-priority orientation and commerce: Wayfinder (left), MITTIKĀ Wordmark (center), and Shopping Bag Trigger (right).
2. **Bottom Control Dock (`48px` height):** Pinned to viewport bottom. Houses thumb-friendly mode and audio controls: Mode Switcher (center-left) and Audio Toggle (right).

```
┌─────────────────────────────────────────────────────────────────────────┐
│ [TOP REGION: 60px HUD — PADDING: 0 20px — FIXED TOP — Z-INDEX: 50]      │
│                                                                         │
│  [WAYFINDER]               [CENTER: WORDMARK]             [COMMERCE]    │
│  ┌──────────────┐          ┌─────────────────┐            ┌───────────┐ │
│  │ ☰ GALLERY    │          │  M I T T I K Ā  │            │  BAG (1)  │ │
│  └──────────────┘          └─────────────────┘            └───────────┘ │
│   (min 44×44px)             (Non-destructive)              (min 44×44)  │
│                                                                         │
│                           [ACTIVE VIEWPORT CANVAS]                      │
│                (Spatial 3D Carousel or Editorial Lookbook)              │
│                                                                         │
│  [BOTTOM REGION: PERSISTENT CONTROL DOCK — FIXED BOTTOM — Z-INDEX: 50]  │
│  ┌───────────────────────────────────────────────┬────────────────────┐ │
│  │             [ SPATIAL VIEW  |  EDITORIAL ]    │         🔇         │ │
│  └───────────────────────────────────────────────┴────────────────────┘ │
│   (Centered thumb-friendly mode toggle)           (Audio opt-in toggle) │
└─────────────────────────────────────────────────────────────────────────┘
```

### B. Collective System Behavior & State Continuity
- **Single State Authority:** Both top and bottom sub-regions bind directly to the unified Zustand store (`activeMode`, `activeSection`, `audioMuted`, `cart`).
- **Mode Switching Behavior:** Tapping `[ Spatial | Editorial ]` in the bottom dock updates `activeMode`. The top Wayfinder label immediately updates its context indicator (`Gallery ▾` in Spatial vs. `Collection ▾` in Editorial), and the viewport crossfades without reload.
- **Audio State Preservation:** Tapping the audio toggle in the bottom dock updates `audioMuted`. Audio playback continues uninterrupted during section changes and mode toggling.
- **Zero Duplicate Controls:** The bottom dock contains *strictly mode and audio toggles*. It does not duplicate Wayfinder links, logos, or bag triggers.
- **Overlay Collision Prevention:** When a contextual overlay (PDP bottom sheet, Bag drawer, or Wayfinder sheet) opens (`Z-Index: 60`), the bottom control dock is automatically masked behind the dark backdrop scrim (`Z-Index: 40`) or hidden below the sheet. It never floats awkwardly over drawers or obstructs primary action buttons.

### C. Mobile Expanded Wayfinder Sheet State
```
┌─────────────────────────────────────────────────────────────────────────┐
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ (Dark Backdrop Scrim: rgba(28, 42, 57, 0.40) covers bottom dock)         │
│                                                                         │
│ ┌─────────────────────────────────────────────────────────────────────┐ │
│ │ [TOP ANCHORED MOBILE SHEET — BG: #FAFAFA — FULL WIDTH — RADIUS: 0]   │ │
│ │                                                                     │ │
│ │  NAVIGATION                                           [ × CLOSE ]   │ │
│ │  (12px uppercase meta)                                 (44×44px hit)│ │
│ │ ─────────────────────────────────────────────────────────────────── │ │
│ │  01. ENTRANCE                                          (52px height)│ │
│ │ ─────────────────────────────────────────────────────────────────── │ │
│ │  02. CENTRAL GALLERY                  [CURRENT]        (52px height)│ │
│ │ ─────────────────────────────────────────────────────────────────── │ │
│ │  03. TEXTILE PAVILION                                  (52px height)│ │
│ │ ─────────────────────────────────────────────────────────────────── │ │
│ │  04. BRAND STORY                                       (52px height)│ │
│ └─────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 5. Brand Wordmark Navigation & State-Preservation Behavior

To prevent unexpected resets or disorientation, the canonical `MITTIKĀ` wordmark has an intentional, consistent, non-destructive destination:

1. **In Spatial Discovery Mode:**
   - Clicking `MITTIKĀ` navigates the camera smoothly to the **Primary Central Gallery Vista** (the foundational architectural anchor of the spatial experience).
   - If the user is at the Entrance Threshold, it remains at Entrance. If deep inside the Textile Pavilion or Brand Story, it glides the camera back to the Central Gallery.
2. **In Editorial Index Mode:**
   - Clicking `MITTIKĀ` smoothly scrolls the page back to the **Top of the Collection Grid**, allowing quick catalog re-orientation.
3. **When a Contextual Overlay is Active:**
   - If a drawer (PDP or Bag) is open, the wordmark is behind the semi-transparent scrim (`Z-Index: 40`). Clicking outside on the scrim safely dismisses the drawer, returning the user to their exact active location.
4. **Strict State Preservation Guarantee:**
   - **Clicking the wordmark NEVER clears shopping bag contents.**
   - **Clicking the wordmark NEVER deselects active product variants.**
   - **Clicking the wordmark NEVER resets customer inquiry form inputs.**
   - It acts purely as a peaceful "Return to Home / Top of Active Mode" navigational control.

---

## 6. Semantic DOM Structure & Keyboard Navigation Flow

To accommodate both desktop and mobile visual arrangements without creating confusing keyboard focus jumps, the semantic DOM tree is structured as follows:

```html
<!-- SEMANTIC DOM ARCHITECTURE -->
<header role="banner" class="hud-global">
  <!-- Top Region: Navigation, Identity & Cart -->
  <div class="hud-top-bar">
    <button class="hud-wayfinder-trigger" aria-expanded="false" aria-controls="wayfinder-menu">
      Gallery ▾
    </button>
    <a href="#main-content" class="hud-wordmark" aria-label="MITTIKĀ — Return to main view">
      <svg><!-- Canonical Wordmark --></svg>
    </a>
    <button class="hud-bag-trigger" aria-label="Shopping bag containing 0 items">
      BAG (0)
    </button>
  </div>

  <!-- Control Region: Mode & Audio (Desktop: inline right; Mobile: fixed bottom dock) -->
  <nav class="hud-controls" aria-label="Experience controls">
    <div class="hud-mode-switcher" role="radiogroup" aria-label="Display mode">
      <button role="radio" aria-checked="true">Spatial</button>
      <button role="radio" aria-checked="false">Editorial</button>
    </div>
    <button class="hud-audio-toggle" aria-label="Toggle ambient audio. Currently muted.">
      🔇
    </button>
  </nav>

  <!-- Expandable Wayfinder Dropdown / Sheet -->
  <div id="wayfinder-menu" class="hud-wayfinder-menu" hidden>
    <!-- Navigation Links -->
  </div>
</header>
```

### Predictable Keyboard Focus Order:

```
UNIFIED TAB SEQUENCE (Desktop & Mobile):
[1. Wayfinder Trigger] ──► [2. MITTIKĀ Wordmark] ──► [3. Bag Trigger] ──► [4. Mode Switcher] ──► [5. Audio Toggle]
```

#### Why This Eliminates Focus Jumps:
- **On Mobile:** Focus traverses the top bar elements linearly from left to right (`Wayfinder` → `Wordmark` → `Bag`), and then moves naturally down to the bottom dock (`Mode Switcher` → `Audio Toggle`). Focus **never jumps erratically back and forth** across the screen.
- **On Desktop:** Using CSS grid/flexbox, the right-side cluster visually groups `[Mode Switcher]` `[Audio Toggle]` `[Bag Trigger]`. Because all utility controls are contained within the same header block, keyboard users experience a cohesive, logical flow through the utility controls.
- **Focus Rings:** High-contrast `2px solid #1C2A39` with a `2px` offset is maintained on every focused element.

---

## 7. Detailed Element Placement & Spatial Dimensions

| Element | Viewport Region | Desktop Dimensions | Mobile Dimensions | Touch Target |
|---|---|---|---|---|
| **Top HUD Bar** | Fixed Viewport Top | Height: `72px`, Padding: `0 80px` (`2xl`) / `0 48px` (`xl`). | Height: `60px`, Padding: `0 20px`. | N/A (Container) |
| **Bottom Control Dock** | Fixed Viewport Bottom | Not displayed (integrated into Top HUD on desktop). | Height: `48px`, Width: `100vw`, Padding: `0 16px`. | N/A (Container) |
| **Wayfinder Trigger** | Top Left | Left aligned. Typography: `13px Akzidenz Medium`, tracking `+0.04em`. | Left aligned. Hamburger icon + `12px` label. | **Strictly min 44×44px** |
| **Brand Wordmark** | Top Center | Exact horizontal midpoint (`left: 50%`, `transform: translateX(-50%)`). SVG: `120×18px`. | Centered. SVG: `100×15px`. | **Strictly min 44×44px** |
| **Shopping Bag Trigger** | Top Far Right | Text: `BAG (n)`. Typography: `14px Akzidenz Medium`. | Text: `BAG (n)` in top right header. | **Strictly min 44×44px** |
| **Mode Switcher** | Top Right (Desktop) / Bottom Dock (Mobile) | Flex row: `[ Spatial \| Index ]`. Padding: `4px 12px`, border: `1px solid rgba(44,36,30,0.15)`. | Centered in bottom dock. Full touch-target height. | **Strictly min 44×44px** |
| **Audio Toggle** | Top Right (Desktop) / Bottom Dock (Mobile) | Icon button: `20×20px` speaker inside bounding box. Strikethrough indicates mute. | Right-aligned in bottom dock. | **Strictly min 44×44px** |
| **Wayfinder Dropdown** | Anchored below Wayfinder trigger | Width: `280px`. Left offset: `0`. Top: `72px`. Hairline border: `1px solid rgba(44,36,30,0.1)`. | Full-width top sheet (`100vw`). Links: `52px` height. | Links min `44px` height |

---

## 8. HUD Behavior Across Spatial and Editorial Modes

| Dimension | Spatial Discovery Mode | Editorial Index Mode |
|---|---|---|
| **Background Surface** | Transparent (`rgba(0,0,0,0)`). Floats cleanly over 3D canvas. | Scrolled: `rgba(250, 250, 250, 0.95)` with `backdrop-filter: blur(8px)`. Top of page: Transparent. |
| **Bottom Border** | None. Transparent. | Hairline divider: `1px solid rgba(44, 36, 30, 0.08)`. |
| **Top Scrim** | Subtle vertical linear gradient scrim (`rgba(28, 42, 57, 0.20)` fading to `transparent` over 80px) to guarantee text contrast against dynamic 3D lighting. | None (scrim deactivated; solid paper background provides contrast). |
| **Typography Color** | Dynamically adapts: `#FAFAFA` over dark 3D threshold; `#2C241E` over high-key sunlit plinths. | Always `#2C241E` (Warm Black). Contrast ratio: 14.58:1 against `#FAFAFA`. |
| **Mode Switcher State** | `SPATIAL` text is highlighted with `#1C2A39` fill + `#FAFAFA` text; `INDEX` is muted text. | `INDEX` text is highlighted with `#1C2A39` fill + `#FAFAFA` text; `SPATIAL` is muted text. |

---

## 9. Layer Stack & Z-Index Management

```
LAYER STACK & Z-INDEX HIERARCHY
├── Z-Index 10: 3D Spatial Canvas (Three.js WebGL viewport)
├── Z-Index 20: Editorial Index Page Content & Lookbook Grid
├── Z-Index 40: Backdrop Scrims (Drawers, Wayfinder click-shields, masks bottom dock)
├── Z-Index 50: Persistent HUD Container (Top bar & mobile bottom dock)
├── Z-Index 55: Expanded Wayfinder Dropdown (Renders directly below HUD top bar)
└── Z-Index 60: Contextual Slide-Over Drawers (PDP Drawer, Bag Drawer, Inquiry Modal)
```

---

*This revised specification clarifies mobile HUD architecture as a unified responsive rearrangement, specifies intentional non-destructive wordmark navigation, and corrects keyboard focus order across all viewports.*
