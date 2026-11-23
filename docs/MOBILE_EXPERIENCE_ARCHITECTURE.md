# STAGE 03 / TASK 03 / STEP 13A
## MOBILE EXPERIENCE & RESPONSIVE ADAPTATIONS ARCHITECTURE
**MITTIKĀ — Spatial Fashion Editorial & Curatorial Commerce Website**

```
Document Identifier:    docs/MOBILE_EXPERIENCE_ARCHITECTURE.md
Stage:                  Stage 03 — UI/UX Design
Task:                   Task 03 — Screen & Interaction Wireframes
Step:                   Step 13 — Mobile Experience & Responsive Adaptations
Substep:                Step 13A — Mobile Experience Architecture Specification
Governing Direction:    Concept 2: The Decoupled Editorial Folio (Hybrid Spatial-Editorial Sanctuary)
Author:                 Senior Spatial UX Architect, Mobile Interaction Designer & Responsive Systems Architect
Gating Status:          ARCHITECTURE SPECIFICATION ONLY (Non-Executable / Non-Code)
Date:                   2026-11-22
```

---

## 01 — EXECUTIVE SUMMARY

This architecture specification establishes the holistic mobile and responsive strategy for the MITTIKĀ digital flagship. 

MITTIKĀ is an unhurried, tactile fashion editorial and curatorial commerce platform celebrating indigenous, rain-fed Indian textiles and tailored architectural silhouettes. On desktop, the platform unites a procedural Three.js spatial discovery layer with an authoritative Swiss editorial surface. On mobile devices, however, naive 3D translation—such as shrinking desktop viewports, free touch orbiting, or heavy WebGL scroll-syncing—results in severe cognitive friction, thermal throttling, rapid battery depletion, gesture contention, and impaired reading typography.

**The core architectural breakthrough of Step 13A is the principle of "Mobile as an Independent Experience"**:
1. **The Decoupled Spatial Model:** Mobile deactivates continuous, high-overhead 3D camera tracking during reading and browsing. In its place, the WebGL canvas serves as a serene, stationary architectural stage (or low-overhead ambient vista) rendered behind an uncompromising, touch-optimized editorial broadsheet.
2. **Textile-First Ergonomics:** Textile discovery is not reduced to generic e-commerce product grids. Instead, high-resolution macro weave plates, transmitted-light inspections, and craft lineages are experienced through dedicated **Horizontal Plinth Carousels** with tactile snap-stops and **92dvh** bottom sheets.
3. **Pure Native Physics (Zero Scroll Hijacking):** All vertical scrolling is governed strictly by native browser physics. Complex gestural traps and artificial momentum overrides are prohibited.
4. **Commerce Invariance:** The approved non-transactional inquiry workflow (`OVL-04` through `OVL-07`) remains 100% immutable across all viewports.
5. **Universal Fallback Dignity:** For low-power devices, degraded networks, or missing WebGL contexts, MITTIKĀ transforms into an equal-citizen digital art publication set against a solid Linen (`#E3DDD5`) non-gradient matte surface with zero narrative or commercial compromise.

---

## 02 — PREFLIGHT & GATING VERIFICATION

Before establishing this architecture, a physical inspection of the authoritative repository state was performed to verify prerequisite gating:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   STEP 13A PREFLIGHT VERIFICATION MATRIX                               │
├───────────────────────────────┬──────────────────────────────────┬─────────────────┬───────────────────┤
│ Verification Item             │ Authoritative Source Document    │ Verified State  │ Compliance Status │
├───────────────────────────────┼──────────────────────────────────┼─────────────────┼───────────────────┤
│ Active Milestone              │ docs/PROJECT_PROGRESS.md         │ Task 03 Active  │ PASS (Verified)   │
│ Upstream Step Closure         │ docs/DECISION_LOG.md (DEC-024)   │ Steps 01–12C Cl.│ PASS (Verified)   │
│ Master Plan Roadmap Hierarchy │ docs/PROJECT_MASTER_PLAN.md      │ Stage 03 Active │ PASS (Verified)   │
│ Cumulative Testing Register   │ docs/WIREFRAME_BRAND_STORY.md §17│ 37 Obligations  │ PASS (Reconciled) │
│ Design Foundation Alignment   │ docs/DESIGN_FOUNDATION.md        │ Palette/Tokens  │ PASS (Verified)   │
│ Design System Specification   │ docs/DESIGN_SYSTEM_SPECIFICATION.md Touch Envelopes│ PASS (Verified)   │
│ Screen Interaction Inventory  │ docs/SCREEN_INTERACTION_INVENTORY.md Screen Catalog │ PASS (Verified)   │
│ Step 13A Authorization        │ User Execution Directive         │ Step 13A Auth.  │ PASS (Verified)   │
└───────────────────────────────┴──────────────────────────────────┴─────────────────┴───────────────────┘
```

**Gating Audit Findings:**
- Task 03 remains the active engineering design milestone.
- Steps 01 through 12 are formally closed with deferred testing (`DEC-015` through `DEC-024`).
- Step 13 is the authorized next sequential step.
- Master Roadmap Stage 12 (*Responsive Development*) remains strictly `Pending`, confirming zero roadmap distortion.
- Cumulative deferred testing register accurately reconciles to **37 obligations**.

---

## 03 — MOBILE EXPERIENCE PHILOSOPHY

The mobile architecture of MITTIKĀ is founded on six non-negotiable philosophical pillars:

### A. Mobile as an Independent Experience
Mobile is not a degraded desktop layout squeezed into a $375\text{px}$ viewport. It possesses its own ergonomic center of gravity (the lower thumb zone), its own reading rhythm (shorter scanning bursts), and its own physical interaction constraints. Where desktop relies on expansive horizontal breathing room and hovering, mobile relies on vertical cadence, tactile bottom-docked sheets, and tap-confirmed reveals.

### B. Textile-First Discovery
Traditional Indian textiles (100s yarn-count Jamdani, hand-spun organic cotton, living vat indigo) possess micro-scale tactile depth that thumbnail images destroy. The mobile experience prioritizes high-density photographic plates, full-width edge-to-edge material crops, and dedicated double-tap/discrete macro zoom controls over dense multi-column product grids.

### C. Spatial Atmosphere Without Interaction Fatigue
Spatial experiences that force users to drag virtual joysticks or orbit 3D cameras across small touchscreens cause acute physical and mental exhaustion. On mobile, architecture provides mood and context, not a navigation obstacle course. Spatial cameras move along scripted rails only during deliberate, user-initiated section transitions; reading always occurs over stable, high-contrast, stationary surfaces.

### D. Commerce & Inquiry Invariants
The inquiry-based commerce journey (`OVL-04` Bag $\rightarrow$ `OVL-05` Order Review $\rightarrow$ `OVL-06` Customer Details $\rightarrow$ `OVL-07` Confirmation) is inviolable. Responsive adaptation alters container geometries (e.g. from right-side slide-over drawers to full-height mobile sheets) but never modifies field validation, idempotency keys, quad-state price resilience, or consultation dispatch logic.

### E. Uncompromising Accessibility (WCAG 2.2 AA Target)
Every touch target enforces a strict minimum envelope of **$44\times 44\text{px}$** with $8\text{px}$ physical separation. Screen readers (VoiceOver on iOS, TalkBack on Android) traverse a logical, linear semantic DOM that completely ignores non-interactive 3D WebGL canvases (`aria-hidden="true"`). Dynamic text scaling up to $200\%$ is architecturally accommodated without clipping or horizontal scrolling.

### F. Hardware & Performance Realism
Mobile devices exhibit immense fragmentation in GPU capability, thermal dissipation, and memory bandwidth. The architecture rejects optimistic 60 FPS 3D assumptions on low-end hardware. All performance budgets are treated as provisional hypotheses subject to empirical validation in Stage 13.

---

## 04 — CORE ARCHITECTURAL PRINCIPLES

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                    NINE CORE ARCHITECTURAL PRINCIPLES                                  │
├────┬─────────────────────────────┬─────────────────────────────────────────────────────────────────────┤
│ 01 │ Zero Scroll Hijacking       │ 100% native browser momentum physics. Zero scroll locks or traps.   │
├────┼─────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
│ 02 │ Decoupled Camera Motion     │ Vertical reading scroll never drives real-time 3D camera orbits.    │
├────┼─────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
│ 03 │ Dynamic Viewport Compliance │ Layouts bind to `dvh` (Dynamic Viewport Height) to eliminate jumps. │
├────┼─────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
│ 04 │ Thumb-Zone Ergonomics       │ Primary interactive controls reside in the lower 40% of the screen. │
├────┼─────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
│ 05 │ 44px Minimum Touch Envelope │ All buttons, chips, links, and triggers enforce ≥ 44×44px hit boxes.│
├────┼─────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
│ 06 │ High-Contrast Typography    │ Text renders on opaque solid surfaces (#FAFAFA / #E3DDD5).          │
├────┼─────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
│ 07 │ Non-Gradient Matte Ground   │ Strictly zero unapproved gradients; solid Linen #E3DDD5 fallback.   │
├────┼─────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
│ 08 │ Progressive Image Loading   │ Level 0 data-URI blur → Level 1 WebP → Level 2 Macro on demand.     │
├────┼─────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
│ 09 │ Immediate State Memory      │ Bag items, inquiry forms, and scroll offsets survive tab switches.  │
└────┴─────────────────────────────┴─────────────────────────────────────────────────────────────────────┘
```

---

## 05 — RESPONSIVE BREAKPOINT ARCHITECTURE

To ensure seamless visual scaling from compact handsets to ultra-wide displays without awkward layout jumps, MITTIKĀ establishes an 8-tier responsive spectrum:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                      RESPONSIVE BREAKPOINT SPECTRUM                                    │
├──────┬──────────────────┬─────────────────┬─────────────────┬──────────────────────┬───────────────────┤
│ Tier │ Classification   │ Viewport Range  │ Content Width   │ Navigation Model     │ Spatial Behavior  │
├──────┼──────────────────┼─────────────────┼─────────────────┼──────────────────────┼───────────────────┤
│ **1**│ Small Mobile     │ `320px–374px`   │ `100%` (16px G) │ Minimal Bottom Dock  │ Static Ambient 2D │
│ **2**│ Standard Mobile  │ `375px–429px`   │ `100%` (20px G) │ Floating Pill / Dock │ Decoupled Vista   │
│ **3**│ Large Mobile     │ `430px–767px`   │ `100%` (24px G) │ Floating Pill / Dock │ Decoupled Vista   │
│ **4**│ Tablet Portrait  │ `768px–1023px`  │ `90%` (max 680) │ Sticky Sub-Bar       │ Low-Pass 3D Sync  │
│ **5**│ Compact Desktop  │ `1024px–1199px` │ `680px` centered│ Sticky Sub-Bar / HUD │ Rail-to-Node 3D   │
│ **6**│ Wide Desktop     │ `1200px–1439px` │ `680px` centered│ Pinned Left Rail     │ Full 3D Camera    │
│ **7**│ Large Desktop    │ `1440px–1919px` │ `760px` centered│ Pinned Left Rail     │ Full 3D Camera    │
│ **8**│ Ultra-Wide Display│ `≥ 1920px`      │ `840px` centered│ Pinned Left Rail     │ Full 3D Cinema    │
└──────┴──────────────────┴─────────────────┴─────────────────┴──────────────────────┴───────────────────┘
```

*Note: G = Gutter padding. Content Width specifies the maximum broadsheet or container bounding box.*

### Transition Logic:
- **Mobile Spectrum (`320px–767px`):** Single-column vertical flow; full-width imagery; bottom-sheet modal drawers; scroll-driven 3D camera completely decoupled.
- **Tablet Spectrum (`768px–1023px`):** Balanced margins; dual-column metadata cards; sticky horizontal sub-bars; camera responds with heavy damping ($1.2\text{s}$ scrub).
- **Desktop Spectrum (`≥ 1024px`):** Full spatial stage; dual-rail layouts; anchored chapter navigation rails; right-anchored slide-over drawers ($560\text{px}$–$640\text{px}$).

---

## 06 — DEVICE-TIER & HARDWARE CAPABILITY STRATEGY

To safeguard frame pacing and battery life across diverse hardware, the mobile architecture introduces an adaptive **3-Tier Hardware Strategy**:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                      ADAPTIVE DEVICE-TIER MATRIX                                       │
├───────┬───────────────────────────────┬──────────────────────────────────┬─────────────────────────────┤
│ Tier  │ Hardware Profile              │ Runtime Capabilities Allocated   │ Spatial & Rendering Policy  │
├───────┼───────────────────────────────┼──────────────────────────────────┼─────────────────────────────┤
│ **A** │ Flagship Mobile               │ WebGL2, 60 FPS, WebP/AVIF,       │ Stationary 3D vista; PBR    │
│       │ (iOS A15+, Snapdragon 8 Gen2+)│ High-DPI textures (2048px macro) │ materials; baked shadows.   │
├───────┼───────────────────────────────┼──────────────────────────────────┼─────────────────────────────┤
│ **B** │ Mid-Range Mobile              │ WebGL2 / WebGL1, 30–60 FPS,      │ Simplified Three.js scene;  │
│       │ (Snapdragon 6/7, Helio, Exynos)│ Standard textures (1024px plates)│ unlit/diffuse; no post-fx.  │
├───────┼───────────────────────────────┼──────────────────────────────────┼─────────────────────────────┤
│ **C** │ Constrained / Legacy Mobile   │ Software WebGL, low VRAM (<2GB), │ 100% 2D Editorial Folio;    │
│       │ (Low-end Android, WebView)    │ High-latency cellular connection │ solid #E3DDD5 Linen ground. │
└───────┴───────────────────────────────┴──────────────────────────────────┴─────────────────────────────┘
```

### Dynamic Capability Detection:
On initial arrival, the client conducts a lightweight capability audit:
1. WebGL2 context availability and extension support (`WEBGL_compressed_texture_s3tc`, `OES_texture_float`).
2. Hardware concurrency and estimated device memory (`navigator.deviceMemory`).
3. Connection type (`navigator.connection.effectiveType`).
4. System motion preference (`prefers-reduced-motion: reduce`).

If constraints indicate Tier C or battery-saver mode, the runtime automatically mounts the **Editorial Broadsheet Fallback** without displaying an error state.

---

## 07 — ENVIRONMENT ARCHITECTURE: ENV-01 (ENTRANCE THRESHOLD)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ ENV-01 MOBILE ARCHITECTURE: THE CONTEMPLATIVE ENTRY                                                    │
├─────────────────────────┬──────────────────────────────────────────────────────────────────────────────┤
│ Desktop Characteristics │ 3D monumental courtyard portal; mouse-directed parallax; centered entry cue.│
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Mobile Characteristics  │ Vertical architectural framing; zero gyroscopic motion; prominent touch cue. │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Layout Transformation   │ Fullscreen `100dvh` container; wordmark top ($48\text{px}$ padding);         │
│                         │ central manifesto quote ($24\text{px}$ Recoleta); entrance button at bottom. │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Spatial Transformation  │ Camera locked at fixed coordinate ($0, 1.6, 10.0$); zero touch-orbiting.     │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Content Hierarchy       │ 1. Wordmark → 2. Ethos Statement → 3. Entry CTA `[ ENTER THE EXHIBITION → ]`.│
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Touch Envelope          │ Primary CTA spans full width (minus $48\text{px}$ margins), height $52\text{px}$.│
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Fallback Behavior       │ Solid Linen (`#E3DDD5`) background with tactile paper grain; zero 3D canvas. │
└─────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

---

## 08 — ENVIRONMENT ARCHITECTURE: ENV-02 (CENTRAL FASHION GALLERY)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ ENV-02 MOBILE ARCHITECTURE: THE COLONNADE & EXHIBIT PLINTHS                                            │
├─────────────────────────┬──────────────────────────────────────────────────────────────────────────────┤
│ Desktop Characteristics │ Colonnade gallery; scroll-driven traversal; hover garment silhouettes.       │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Mobile Characteristics  │ **Touch-Swipe Garment Plinth Carousel** with fixed snap points.              │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Layout Transformation   │ Top persistent split HUD ($60\text{px}$); centered full-height garment plinth│
│                         │ stage; bottom swipeable pagination track with exhibit labels.                │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Spatial Transformation  │ Free camera traversal disabled. Swiping horizontally triggers discrete,      │
│                         │ scripted camera glides between plinths ($400\text{ms}$ cubic-bezier ease).   │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Interaction Model       │ Tap garment plinth $\rightarrow$ triggers `OVL-02` (Product Detail Drawer)   │
│                         │ sliding up from bottom ($92\text{dvh}$). Tap `[ Index ]` $\rightarrow$ VIEW-01.│
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Performance Policy      │ Only active plinth and immediate neighbors loaded in memory; non-active culled│
└─────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

---

## 09 — ENVIRONMENT ARCHITECTURE: ENV-03 (TEXTILE PAVILION)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ ENV-03 MOBILE ARCHITECTURE: THE WEAVER'S ATRIUM                                                        │
├─────────────────────────┬──────────────────────────────────────────────────────────────────────────────┤
│ Desktop Characteristics │ 14m circular rotunda; 5 radial plinths; downward pitch inspection.           │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Mobile Characteristics  │ **Horizontal Plinth Carousel** with bottom-docked exhibit counter.           │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Layout Transformation   │ Eliminates radial orbiting. Exhibits 01–05 arranged along linear touch rail; │
│                         │ tapping any textile plinth expands `OVL-03` as a $92\text{dvh}$ bottom sheet. │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Macro Viewer Model      │ In-situ $2.0\times$ macro inspection; pan gestures bounded by coordinate     │
│                         │ clamps; tap-to-recenter control; zero off-screen tearing.                    │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Garment Bridge          │ Contextual cards within sheet (`[ Navy Slub Suit → ]`) crossfade to `OVL-02`.│
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Fallback Behavior       │ Swiss-grid editorial broadsheet on solid `#E3DDD5` Linen; 100% macro parity. │
└─────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

---

## 10 — ENVIRONMENT ARCHITECTURE: ENV-04 (BRAND STORY)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ ENV-04 MOBILE ARCHITECTURE: THE SPATIAL EDITORIAL SANCTUARY                                            │
├─────────────────────────┬──────────────────────────────────────────────────────────────────────────────┤
│ Desktop Characteristics │ 760px centered broadsheet; pinned left rail navigation; background Z-rail cam│
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Mobile Characteristics  │ 100% width broadsheet ($20\text{px}$ gutters); floating bottom chapter pill; │
│                         │ 3D camera tracking completely decoupled (stationary ambient courtyard).      │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Navigation Model        │ Floating pill `[ Ch. 02/05: The Living Hand ▾ ]` at `bottom: 24px`. Tapping   │
│                         │ expands 5-item bottom sheet for instant chapter jumping.                     │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Footnote Modals         │ Inline accordion cards expand directly beneath prose line ($240\text{ms}$);  │
│                         │ `Escape` or tap outside collapses note and restores focus.                   │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Terminal Gateways       │ Dual gateway cards stack vertically ($48\text{px}$ touch buttons) at base.   │
└─────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

---

## 11 — OVERLAY ARCHITECTURE: OVL-01 THROUGH OVL-07

All contextual overlays adapt to the mobile touch paradigm without altering their underlying state machines:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       OVERLAY MOBILE ADAPTATION MATRIX                                 │
├────────┬──────────────────────────┬─────────────────────────────┬──────────────────────────────────────┤
│ ID     │ Overlay Name             │ Desktop Geometry            │ Mobile Responsive Adaptation         │
├────────┼──────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ OVL-01 │ HUD & Global Wayfinder   │ Split top bar (72px)        │ Split 60px HUD; bottom Wayfinder draw│
│ OVL-02 │ Product Detail Drawer    │ Right slide-over (640px)    │ 92dvh Bottom Sheet with drag handle  │
│ OVL-03 │ Textile Detail Sheet     │ Centered broadsheet modal   │ 92dvh Bottom Sheet with sticky header│
│ OVL-04 │ Shopping Bag Drawer      │ Right slide-over (480px)    │ 92dvh Bottom Sheet with sticky CTA   │
│ OVL-05 │ Order Review             │ Centered modal (600px)      │ Full-screen sheet with snapshot lock │
│ OVL-06 │ Customer Details Form    │ Centered modal (680px)      │ Full-screen sheet; 48px touch inputs │
│ OVL-07 │ Inquiry Confirmation     │ Centered receipt (640px)    │ Full-screen broadsheet; scrollable   │
└────────┴──────────────────────────┴─────────────────────────────┴──────────────────────────────────────┘
```

### Mobile Overlay Behavior Rules:
1. **Vertical Viewport Management:** Overlays lock background body scroll via `overflow: hidden` on `<html>` and `<body>` (preventing elastic rubber-banding).
2. **Dynamic Height Clamping:** Sheets utilize `max-height: 92dvh` with a `8dvh` top clearance gap to afford spatial context and unambiguous dismissal affordance.
3. **Three-Tier Dismissal:** Every mobile overlay supports:
   - Visible `[ × CLOSE ]` icon button (minimum $44\times 44\text{px}$) in the top right.
   - Downward touch drag gesture on the top grab handle ($> 120\text{px}$ delta).
   - Tapping the top backdrop scrim ($8\text{dvh}$ exposed margin).
4. **Virtual Keyboard Clearance:** Forms within `OVL-06` reposition active inputs above the virtual keyboard using `scrollIntoView({ block: 'center', behavior: 'smooth' })`.

---

## 12 — MOBILE NAVIGATION ARCHITECTURE

Mobile navigation avoids cumbersome multi-level hamburger trees, favoring direct, contextual controls:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ [TOP SPLINT HUD: 60px — FIXED TOP — Z-INDEX: 50]                                │
│  ❖ CENTRAL GALLERY ▾                     M I T T I K Ā                   BAG(1) │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│                       [ACTIVE ENVIRONMENT VIEWPORT]                             │
│                                                                                 │
├─────────────────────────────────────────────────────────────────────────────────┤
│ [FLOATING CONTEXTUAL DOCK: 44px — FIXED BOTTOM — Z-INDEX: 45]                   │
│  [ ← PREV ]                     EXHIBIT 02 / 05                     [ NEXT → ]  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Navigation Rules:
- **Primary Wayfinder:** Tapping `❖ [ENVIRONMENT] ▾` slides down a clean, 4-row drawer (`ENV-01` Entrance, `ENV-02` Gallery, `ENV-03` Textiles, `ENV-04` Brand Story).
- **Cart Bag Trigger:** Pinned top-right `BAG (n)`. Displays active item badge; tapping slides up `OVL-04`.
- **Browser History Integration:** Every environment transition pushes a clean history entry (`history.pushState`). The hardware Back button cleanly transitions to the previous environment without leaving the site.
- **Scroll Memory:** Returning to a previously visited environment restores the exact broadsheet or plinth scroll offset.

---

## 13 — MOBILE SPATIAL INTERACTION & CAMERA CHOREOGRAPHY

To reconcile spatial immersion with mobile hardware constraints:

```mermaid
flowchart TD
    TouchStart[User Touch Swipe Initiated] --> CheckTarget{Is Touch on Editorial Surface?}
    CheckTarget -- Yes --> NativeScroll[Execute 100% Native Browser Physics Scroll]
    CheckTarget -- No --> CheckVelocity{Is Swipe Delta > 40px?}
    CheckVelocity -- Yes --> ScriptedGlide[Trigger Scripted Camera Glide to Next Node]
    CheckVelocity -- No --> CancelGlide[Cancel - Retain Current Camera Framing]
    ScriptedGlide --> SettleCamera[Camera Settles at Target Plinth Coordinates]
    NativeScroll --> PassiveSync[Update Background Lighting / Vista Passively]
```

### Governing Rules:
1. **Zero Free Orbiting:** Continuous manual rotation of the 3D scene via drag gestures is eliminated on mobile. Cameras are pinned to choreographed, discrete nodes.
2. **Gesture Separation:** Vertical drags strictly scroll the DOM text layer; horizontal swipes (outside text containers) navigate plinth sequences.
3. **Decoupled Reading:** While reading in `ENV-04` or overlays, the 3D canvas is static. No GPU cycles are spent rendering moving geometry.

---

## 14 — TEXTILE & GARMENT EXPLORATION ERGONOMICS

Mobile exploration must celebrate material tactile qualities without clunky multi-touch gestures:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ [OVL-03 TEXTILE DETAIL SHEET: MOBILE VIEWPORT]                                  │
├─────────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────────────────────┐ │
│ │ [MACRO TEXTURE VIEWPORT: 100% WIDTH — 1:1 RATIO]                            │ │
│ │                                                                             │ │
│ │                                                                             │ │
│ │  [ 2.0× ZOOM ACTIVE ]                                   [ TAP TO RESET ]    │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│  Single finger pan moves texture across viewport within boundary clamps.        │
│  Double-tap toggles between 1.0x Overview and 2.0x Thread Inspection.           │
├─────────────────────────────────────────────────────────────────────────────────┤
│  TECHNICAL ARCHIVE DATA:                                                        │
│  · Fiber: 100% Indigenous Desi Cotton (Rain-Fed Organic)                        │
│  · Yarn Count: 100s High-Twist Hand-Spun Warp & Weft                            │
│  · Loom: Bengal Delta Pit-Loom with Bamboo Extra-Weft Shuttle                   │
│  · Weight: 45 GSM Sheer Gauze                                                   │
├─────────────────────────────────────────────────────────────────────────────────┤
│  CONSTRUCTED GARMENTS FROM THIS WEAVE:                                          │
│  ┌───────────────────────────────────────────────────────────────────────────┐  │
│  │ [ Navy Slub Relaxed Suit · Exhibit 01 ]                [ INSPECT PDP → ]  │  │
│  └───────────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 15 — MOBILE TYPOGRAPHY & EDITORIAL HIERARCHY

In strict alignment with [`docs/DESIGN_FOUNDATION.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/DESIGN_FOUNDATION.md) and [`docs/DESIGN_SYSTEM_SPECIFICATION.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/DESIGN_SYSTEM_SPECIFICATION.md):

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                    MOBILE TYPOGRAPHIC SPECIFICATION TABLE                              │
├──────────────────┬──────────────────┬──────────┬─────────────┬─────────────┬─────────────┬─────────────┤
│ Role             │ Typeface         │ Weight   │ Mobile Size │ Line Height │ Letterspace │ Color Token │
├──────────────────┼──────────────────┼──────────┼─────────────┼─────────────┼─────────────┼─────────────┤
│ Display Hero     │ Recoleta         │ Regular  │ `32px`      │ `1.15`      │ `-0.02em`   │ `#2C241E`   │
│ Section Title H1 │ Recoleta         │ Regular  │ `24px`      │ `1.2`       │ `-0.015em`  │ `#2C241E`   │
│ Subheading H2    │ Recoleta         │ Medium   │ `18px`      │ `1.25`      │ `-0.01em`   │ `#2C241E`   │
│ Pull Quote       │ Recoleta         │ Italic   │ `18px`      │ `1.35`      │ `0`         │ `#2C241E`   │
│ Body Primary     │ Akzidenz-Grotesk │ Regular  │ `14px`      │ `1.6`       │ `0`         │ `#2C241E`   │
│ Body Secondary   │ Akzidenz-Grotesk │ Regular  │ `12px`      │ `1.5`       │ `+0.01em`   │ `rgba(.70)` │
│ Eyebrow Meta     │ Akzidenz-Grotesk │ Medium   │ `11px`      │ `1.3`       │ `+0.12em`   │ `rgba(.60)` │
│ Button Label     │ Akzidenz-Grotesk │ Medium   │ `13px`      │ `1.0`       │ `+0.08em`   │ `#FAFAFA`   │
└──────────────────┴──────────────────┴──────────┴─────────────┴─────────────┴─────────────┴─────────────┘
```

**Mobile Line-Length Discipline:**
On mobile screens ($375\text{px}–430\text{px}$), body text naturally flows at **42–58 characters per line** (CPL) with $20\text{px}$ margins, adhering strictly to the optimal reading range and eliminating horizontal eye fatigue.

---

## 16 — MOBILE MOTION SYSTEM & ENERGY DISCIPLINE

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                      MOBILE MOTION HIERARCHY & TIMING                                  │
├─────────────────────┬──────────────┬──────────────────────────┬────────────────────────────────────────┤
│ Interaction Class   │ Duration     │ Easing Function          │ Performance Constraints               │
├─────────────────────┼──────────────┼──────────────────────────┼────────────────────────────────────────┤
│ Bottom Sheet Slide  │ 280ms        │ `cubic-bezier(.16,1,.3,1)`│ GPU-accelerated `transform: translateY`│
│ Cross-Section Fade  │ 320ms        │ `ease-out`               │ Canvas opacity crossfade; zero geometry│
│ Footnote Accordion  │ 240ms        │ `cubic-bezier(.2,0,0,1)` │ Height transition clamped to 300px     │
│ Camera Node Glide   │ 400ms        │ `cubic-bezier(.25,1,.5,1)` GSAP Dampened; abortable on touch drag │
└─────────────────────┴──────────────┴──────────────────────────┴────────────────────────────────────────┤
```

### Energy Discipline:
- **Zero RequestAnimationFrame Looping:** When no animations are actively playing and the user is idle, Three.js render loops are halted completely (`invalidate()` demand-rendering).
- **Reduced Motion Preference:** When `prefers-reduced-motion: reduce` is active, all durations are set to `0ms` (instant cuts) and the 3D scene locks to static 2D imagery.

---

## 17 — MOBILE COMMERCE UX & INQUIRY INVARIANTS

The mobile commerce architecture maintains absolute structural parity with the approved inquiry sequence:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ MOBILE INQUIRY COMMERCE JOURNEY                                                 │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│   [ OVL-04: SHOPPING BAG ] (92dvh Bottom Sheet)                                 │
│   · View selected garments, variants, and quantities.                           │
│   · Complete item removal with undo toast.                                      │
│   · Subtotal displayed (or suppressed if pricing pending).                      │
│   · CTA: [ PROCEED TO INQUIRY REVIEW → ] (48px height, fixed bottom)            │
│                              │                                                  │
│                              ▼                                                  │
│   [ OVL-05: ORDER REVIEW ] (Full-Screen Modal Sheet)                            │
│   · Immutable snapshot of requested collection pieces.                          │
│   · Delivery notes & consultation guidance.                                     │
│   · CTA: [ PROVIDE PATRON DETAILS → ]                                           │
│                              │                                                  │
│                              ▼                                                  │
│   [ OVL-06: CUSTOMER DETAILS ] (Full-Screen Modal Sheet)                         │
│   · Name, Email, Telephone (with international validation).                     │
│   · Contact preference toggle: [ Email / Telephone / WhatsApp ].                │
│   · Consultation notes textarea (~1000 char capacity).                          │
│   · Mandatory Privacy Acknowledgement checkbox.                                 │
│   · CTA: [ SUBMIT BESPOKE INQUIRY ] (Idempotency token locked)                  │
│                              │                                                  │
│                              ▼                                                  │
│   [ OVL-07: INQUIRY CONFIRMATION ] (Full-Screen Editorial Broadsheet)           │
│   · Authoritative backend Reference Code (`MITTIKA-YYYY-XXXXX`).                │
│   · Single-tap copy to clipboard with polite screen-reader announcement.        │
│   · Concise next-steps atelier consultation timeline.                           │
│   · CTA: [ RETURN TO CENTRAL GALLERY ] (Discharges cart state safely)           │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Non-Negotiable Commerce Invariants:**
1. Zero payment gateways, credit card inputs, or mock financial processing.
2. Complete suppression of subtotals if any item has pending or bespoke pricing (`quad-state pricing`).
3. 7-layer duplicate submission defense (client lock, submit debounce, stable UUIDv4 token).
4. Shopping bag state is 100% preserved during cross-environment traversal.

---

## 18 — MOBILE ACCESSIBILITY ARCHITECTURE (WCAG 2.2 AA)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 3-TIER MOBILE ACCESSIBILITY MATRIX                                     │
├─────────────────────┬──────────────────────────────────────────────────────────────────────────────────┤
│ TIER 1:             │ 1. Minimum 44×44px touch targets across all interactive elements.                │
│ Architectural Core  │ 2. Parallel semantic DOM structure; 3D canvas is aria-hidden="true".             │
│                     │ 3. Focus trapping within active mobile bottom sheets and modal dialogs.          │
│                     │ 4. Visible focus indicator: 2px solid #1C2A39 with 2px offset.                   │
├─────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
│ TIER 2:             │ 1. Calculated contrast ratios:                                                   │
│ Design Verification │    - Warm Black (#2C241E) on Paper (#FAFAFA): 14.58:1 (AAA)                      │
│                     │    - Warm Black (#2C241E) on Linen (#E3DDD5): 11.29:1 (AAA)                      │
│                     │    - Indigo Navy (#1C2A39) on Paper: 12.82:1 (AAA)                               │
│                     │ 2. Text reflow up to 200% zoom without clipping or horizontal scroll.            │
├─────────────────────┼──────────────────────────────────────────────────────────────────────────────────┤
│ TIER 3:             │ 1. VoiceOver (iOS) and TalkBack (Android) gesture & screen-reading verification. │
│ Laboratory Testing  │ 2. Dynamic Type & Android OS font-scaling stress testing.                        │
│ Obligations         │ 3. Physical hardware touch-target validation in mobile lab.                      │
└─────────────────────┴──────────────────────────────────────────────────────────────────────────────────┘
```

---

## 19 — MOBILE PERFORMANCE ARCHITECTURE & PROVISIONAL BUDGETS

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 PROVISIONAL MOBILE PERFORMANCE BUDGETS                                 │
├────────────────────────────────┬───────────────────────────┬───────────────────────────────────────────┤
│ Metric                         │ Architectural Target      │ Mitigation Strategy                       │
├────────────────────────────────┼───────────────────────────┼───────────────────────────────────────────┤
│ Scene Draw Calls               │ < 18 draw calls / frame   │ Material batching & instanced geometry    │
│ Triangle Count                 │ < 35,000 polygons total   │ Decimated mobile LODs for courtyard walls │
│ Texture Memory (VRAM)          │ < 45 MB total active      │ KTX2 Basis Universal compression; unload  │
│ DOM Initial Paint (FCP)        │ < 1.2s on 4G connection   │ Server-rendered HTML broadsheet; async 3D │
│ Total Blocking Time (TBT)      │ < 150ms                   │ Off-main-thread texture transcoding       │
│ Interaction to Next Paint (INP)│ < 100ms                   │ Native CSS transitions; debounced inputs  │
└────────────────────────────────┴───────────────────────────┴───────────────────────────────────────────┘
```
*Disclaimer: All figures represent architectural design hypotheses to be verified in Stage 13 Performance Lab.*

---

## 20 — FALLBACK & FAILURE ARCHITECTURE

When WebGL context fails, GPU memory is exceeded, or data-saver is active:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                              EQUAL-CITIZEN 2D EDITORIAL FOLIO FALLBACK                                 │
├─────────────────────────┬──────────────────────────────────────────────────────────────────────────────┤
│ Container Background    │ Solid Linen (#E3DDD5) non-gradient matte surface with subtle paper grain.    │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ 3D Canvas Handling      │ Unmounted cleanly from DOM; requestAnimationFrame loop terminated.          │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Content & Media Parity  │ 100% parity across all 5 textile exhibits, garments, and brand chapters.     │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ Navigation Parity       │ Wayfinder drawer, chapter pills, and plinth tracks function identically.     │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────┤
│ User Feedback           │ Discreet, polite toast: "Viewing in High-Fidelity Editorial Mode".           │
└─────────────────────────┴──────────────────────────────────────────────────────────────────────────────┘
```

---

## 21 — CROSS-ENVIRONMENT CONSISTENCY

To prevent a fragmented experience across `ENV-01` through `ENV-04`:
1. **Persistent Visual Rhythm:** Top HUD ($60\text{px}$) and Bottom Dock ($44\text{px}$) maintain identical coordinates, typography, and styling across all 4 environments.
2. **Unified Color Atmosphere:** `#FAFAFA` Paper surfaces always sit against `#E3DDD5` Linen or 3D courtyard grounds with `#2C241E` typography.
3. **Cart Ubiquity:** The Shopping Bag trigger is accessible from every environment, retaining active items across transitions.
4. **Transition Continuity:** Environment crossfades execute using identical $320\text{ms}$ smooth dissolves.

---

## 22 — EDGE-CASE & RESILIENCE MATRIX

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   MOBILE EDGE-CASE & RESILIENCE MATRIX                                 │
├────┬─────────────────────────────┬─────────────────────────────────────────────────────────────────────┤
│ ID │ Anomaly / Edge Condition    │ Architectural Detection & Handling                                  │
├────┼─────────────────────────────┼─────────────────────────────────────────────────────────────────────┤
│ E1 │ Virtual Keyboard Expansion  │ `window.visualViewport` resize listener repositions form above keys.│
│ E2 │ Rapid Orientation Shift     │ Recalculates `dvh` units; re-centers active plinth without reload.  │
│ E3 │ Dynamic Browser Bar Resize  │ CSS `dvh` units prevent jumping as URL bar expands/collapses.       │
│ E4 │ Notch & Home Bar Clashing   │ Container respects `env(safe-area-inset-top)` and `bottom`.         │
│ E5 │ WebGL Context Loss in Bag   │ Canvas drops to solid Linen; bag sheet remains 100% responsive.     │
│ E6 │ Double-Tap Zoom Accidental  │ `touch-action: pan-y` disables double-tap browser zoom on buttons.  │
│ E7 │ 404 on Macro Texture Asset  │ Displays `#E3DDD5` Linen card with caption and weave icon glyph.    │
│ E8 │ Network Interruption in Form│ Form data cached in sessionStorage; offline toast with retry CTA.   │
│ E9 │ Deep Link to Chapter Hash   │ Instantly scrolls to `#story-ch-03` and sets chapter pill index.    │
│ E10│ Fast Swipe Across Plinths   │ Touch velocity clamped; transitions exactly 1 plinth per gesture.   │
│ E11│ High-Contrast Inversion     │ Tested against OS invert; text remains legible with AAA contrast.   │
│ E12│ Rapid Route Switching       │ Cancels active GSAP camera glides immediately; mounts target view.  │
└────┴─────────────────────────────┴─────────────────────────────────────────────────────────────────────┘
```

---

## 23 — MOBILE RISK REGISTER

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                          MOBILE RISK REGISTER                                          │
├─────────┬──────────────────────────────┬──────────┬─────────────┬──────────────────────────────────────┤
│ Risk ID │ Risk Description             │ Severity │ Probability │ Mitigation Architecture              │
├─────────┼──────────────────────────────┼──────────┼─────────────┼──────────────────────────────────────┤
│ R-MOB-01│ Thermal throttling on 3D     │ High     │ Moderate    │ Decouple camera from scroll; demand  │
│         │ long sessions                │          │             │ rendering; static ambient vistas.    │
├─────────┼──────────────────────────────┼──────────┼─────────────┼──────────────────────────────────────┤
│ R-MOB-02│ High cellular data footprint │ High     │ High        │ 3-tier progressive image loading;    │
│         │ from macro weave plates      │          │             │ KTX2 texture compression.            │
├─────────┼──────────────────────────────┼──────────┼─────────────┼──────────────────────────────────────┤
│ R-MOB-03│ Touch conflict: scroll vs    │ Moderate │ High        │ Vertical drags strictly native DOM;  │
│         │ horizontal carousel gesture  │          │             │ horizontal swipe isolated to plinth. │
├─────────┼──────────────────────────────┼──────────┼─────────────┼──────────────────────────────────────┤
│ R-MOB-04│ Small mobile text truncation │ Moderate │ Moderate    │ Fluid typography scales; Recoleta    │
│         │ at 320px screen width        │          │             │ titles capped at 24px on 320px.      │
├─────────┼──────────────────────────────┼──────────┼─────────────┼──────────────────────────────────────┤
│ R-MOB-05│ Virtual keyboard covers CTA  │ High     │ High        │ Sticky submit button decoupled from  │
│         │ in inquiry form (OVL-06)     │          │             │ page bottom; visualViewport tracking.│
├─────────┼──────────────────────────────┼──────────┼─────────────┼──────────────────────────────────────┤
│ R-MOB-06│ Accidental sheet dismissal   │ Moderate │ Moderate    │ Sheet drag threshold requires >120px │
│         │ during macro panning         │          │             │ delta; panning clamped within bounds.│
└─────────┴──────────────────────────────┴──────────┴─────────────┴──────────────────────────────────────┘
```

---

## 24 — TESTING OBLIGATION MANAGEMENT & PROPOSALS

### Preservation of Inherited Testing Register:
All **37 cumulative deferred testing obligations** inherited from Steps 07–12 remain **100% open and deferred**. None have been modified, marked completed, or weakened:
- Production QA / Browser Sandbox: 17 obligations
- Mobile Hardware & Device Lab: 8 obligations
- Assistive Technology Lab: 9 obligations
- Performance Lab: 2 obligations
- Legal & Operations Review: 1 obligation
- **Inherited Subtotal:** **37 obligations**

### Proposed New Mobile Testing Obligations (Step 13 Additions):
To validate the architectural decisions formulated in Step 13A, five specialized mobile obligations are proposed for future laboratory execution:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                              PROPOSED NEW MOBILE TESTING OBLIGATIONS                                   │
├───────────────┬──────────────────────────────┬──────────────────┬──────────────────────────────────────┤
│ Test ID       │ Target Verification Area     │ Execution Lab    │ Scope of Verification                │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-MOB-01   │ Dynamic dvh & Keyboard Shift │ Mobile Device Lab│ Verify form inputs and CTAs in OVL-06│
│               │                              │                  │ clear iOS/Android virtual keyboards. │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-MOB-02   │ Touch Carousel Snap Physics  │ Mobile Device Lab│ Verify 1-plinth swipe snap boundaries│
│               │                              │                  │ in ENV-02 and ENV-03 on touchscreens.│
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-MOB-03   │ Mobile VoiceOver / TalkBack  │ Assistive Tech   │ Verify screen reader linear DOM flow │
│               │ Traversal & Landmark Tree    │                  │ with 3D canvas hidden (TalkBack/VO). │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-MOB-04   │ Thermal & Battery Throttling │ Performance Lab  │ Profile 15-minute active mobile use; │
│               │                              │                  │ verify demand rendering saves energy.│
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-MOB-05   │ Small Mobile (320px) Reflow  │ Production QA    │ Verify zero horizontal scroll or text│
│               │                              │                  │ clipping at minimum 320px width.     │
└───────────────┴──────────────────────────────┴──────────────────┴──────────────────────────────────────┘
```

**Cumulative Register with Proposed Additions:**
$37\text{ Inherited} + 5\text{ Proposed Mobile} = \mathbf{42\text{ Total Deferred Obligations}}$.

---

## 25 — ARCHITECTURAL CONCEPT EXPLORATION

Three distinct architectural models were formulated and evaluated:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   THREE MOBILE ARCHITECTURAL CONCEPTS                                  │
├────────────────────────┬──────────────────────────────────────────┬────────────────────────────────────┤
│ Concept Identifier     │ Core Philosophy                          │ Key Interaction Paradigm           │
├────────────────────────┼──────────────────────────────────────────┼────────────────────────────────────┤
│ **Concept 1**          │ Direct Spatial Projection                │ Free touch orbiting; scaled-down   │
│ (Spatial Mirror)       │ (Desktop 3D mirrored onto mobile screens)│ 3D scene; floating UI pill controls│
├────────────────────────┼──────────────────────────────────────────┼────────────────────────────────────┤
│ **Concept 2**          │ The Decoupled Editorial Folio            │ Stationary ambient 3D backdrops;   │
│ (Recommended Hybrid)   │ (Hybrid Spatial-Editorial Sanctuary)     │ Swiss editorial sheets; snap rails.│
├────────────────────────┼──────────────────────────────────────────┼────────────────────────────────────┤
│ **Concept 3**          │ Pure 2D Flat Minimalist Application      │ WebGL completely disabled on mob;  │
│ (Flat Minimalist)      │ (High-density pure 2D digital app shell) │ Standard tabular tabs & grid views.│
└────────────────────────┴──────────────────────────────────────────┴────────────────────────────────────┘
```

### Detailed Evaluation of Concept 1 (Direct Spatial Projection):
- *Philosophy:* Attempts to preserve the full desktop 3D immersion on mobile.
- *Fatal Flaws:* Dragging to look around a 3D courtyard on a $390\text{px}$ screen creates severe motion fatigue, occludes content with fingers, and triggers extreme GPU thermal throttling. Text layered directly over moving 3D geometry causes legibility failure.

### Detailed Evaluation of Concept 2 (The Decoupled Editorial Folio — Recommended):
- *Philosophy:* Reconciles spatial grandeur with mobile ergonomics. The 3D scene provides atmospheric depth and context, but camera motion is decoupled from reading. Surfaces are solid, tactile, and legible. Plinths use structured swipe snap-tracks.
- *Advantages:* 100% native scroll physics; zero motion sickness; superior battery efficiency; flawless WCAG AA typography; preserves the poetic soul of MITTIKĀ.

### Detailed Evaluation of Concept 3 (Pure 2D Flat Minimalist Application):
- *Philosophy:* Discards WebGL on mobile entirely, presenting a flat e-commerce catalog.
- *Fatal Flaws:* Strips away MITTIKĀ's defining architectural identity, turning a bespoke cultural flagship into an ordinary fashion webshop.

---

## 26 — OBJECTIVE CONCEPT COMPARISON MATRIX & RECOMMENDATION

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                      OBJECTIVE CONCEPT EVALUATION MATRIX                               │
├────────────────────────────────────────┬───────────────────┬─────────────────────┬─────────────────────┤
│ Evaluation Criterion                   │ Concept 1 (Mirror)│ Concept 2 (Hybrid)  │ Concept 3 (Pure 2D) │
├────────────────────────────────────────┼───────────────────┼─────────────────────┼─────────────────────┤
│ 1. Editorial & Cultural Identity       │ 7 / 10            │ **10 / 10**         │ 4 / 10              │
│ 2. Mobile Usability & Ergonomics       │ 3 / 10            │ **9 / 10**          │ 9 / 10              │
│ 3. Textile Material Appreciation       │ 5 / 10            │ **10 / 10**         │ 7 / 10              │
│ 4. Accessibility & Screen Reader Flow  │ 4 / 10            │ **9 / 10**          │ 10 / 10             │
│ 5. Performance & Battery Efficiency    │ 2 / 10            │ **8 / 10**          │ 10 / 10             │
│ 6. Technical Feasibility & Stability   │ 4 / 10            │ **9 / 10**          │ 10 / 10             │
│ 7. Commerce & Inquiry Integrity        │ 6 / 10            │ **10 / 10**         │ 10 / 10             │
│ 8. Responsive Scalability (320px–768px)│ 3 / 10            │ **9 / 10**          │ 9 / 10              │
│ 9. Absence of Interaction Fatigue      │ 2 / 10            │ **9 / 10**          │ 8 / 10              │
│ 10. Long-Term Maintainability          │ 4 / 10            │ **9 / 10**          │ 9 / 10              │
├────────────────────────────────────────┼───────────────────┼─────────────────────┼─────────────────────┤
│ **TOTAL SCORE (out of 100)**           │ **40 / 100**      │ **92 / 100**        │ **86 / 100**        │
├────────────────────────────────────────┼───────────────────┼─────────────────────┼─────────────────────┤
│ **ARCHITECTURAL VERDICT**              │ **REJECTED**      │ **RECOMMENDED**     │ **FALLBACK BASE**   │
└────────────────────────────────────────┴───────────────────┴─────────────────────┴─────────────────────┘
```

### Recommendation Statement:
**Concept 2: The Decoupled Editorial Folio** is authoritatively recommended. It provides the highest experiential quality while honoring mobile physical realities, preserving MITTIKĀ's poetic identity, and guaranteeing accessibility compliance.

---

## 27 — ARCHITECTURAL DECISIONS

1. **`AD-MOB-01` (Decoupled Camera Policy):** Real-time vertical scrolling on mobile shall never drive continuous 3D camera orbits. Cameras glide discretely between scripted vantage points only upon explicit user navigation.
2. **`AD-MOB-02` (Dynamic Viewport Sizing):** All fullscreen containers and mobile sheets shall use CSS `dvh` units and respect `env(safe-area-inset-*)`.
3. **`AD-MOB-03` (Bottom-Sheet Modal Standardization):** Overlays `OVL-02`, `OVL-03`, and `OVL-04` shall standardize on a `92dvh` bottom-sheet geometry with top drag-to-dismiss handles.
4. **`AD-MOB-04` (Solid Non-Gradient Surface Ground):** All mobile fallback and small-mobile surfaces shall strictly use **Solid Linen (`#E3DDD5`) non-gradient matte grounds** in accordance with `DEC-016`.
5. **`AD-MOB-05` (Touch Target Floor):** Every interactive element across all mobile tiers shall enforce a minimum bounding box of **$44\times 44\text{px}$**.

---

## 28 — DEFERRED DECISIONS

The following architectural topics are formally deferred to subsequent project stages:
1. **Empirical Mobile FPS Thresholds:** Defer dynamic WebGL FPS monitoring and runtime downgrade triggers to Stage 13 Performance Optimization.
2. **Touch-Pan Velocity Constants:** Defer physics friction constants for macro weave panning to Stage 12/13 development.
3. **Dynamic Viewport Polyfill Fallbacks:** Defer legacy browser `dvh` polyfill evaluation to Stage 12 implementation.

---

## 29 — EXTERNAL OPERATIONAL & TECHNICAL DEPENDENCIES

1. **Verified Mobile Photography Crops:** Archival image assets must provide $1:1$ and $4:5$ vertical crops optimized for mobile viewports without cropping out crucial weave details.
2. **Touch Device Testing Fleet:** Procurement of physical testing hardware for the Mobile Device Lab (iOS Safari on iPhone 13/15, Android Chrome on Samsung Galaxy, Pixel, and low-RAM device).
3. **Stage 13 Performance Benchmark Harness:** Infrastructure to measure draw calls, frame pacing, and thermal profiles on mobile WebGL runtimes.

---

## 30 — NEXT-STAGE RECOMMENDATIONS

Upon Creative Director review and formal approval of this architecture specification:
1. **Proceed to Step 13B:** Author the detailed, implementation-ready wireframe specification: `docs/WIREFRAME_MOBILE_EXPERIENCE.md`.
2. **Detail Fullscreen Schematics:** Map ASCII wireframes for small mobile ($320\text{px}$), standard mobile ($375\text{px}$–$430\text{px}$), and tablet portrait ($768\text{px}$).
3. **Map Bottom-Sheet Lifecycles:** Formulate complete ASCII state diagrams for mobile drawer expansion, keyboard handling, and dismissal.

---
*End of Architecture Specification: `docs/MOBILE_EXPERIENCE_ARCHITECTURE.md`*
