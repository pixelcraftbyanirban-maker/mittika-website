# MITTIKĀ — WIREFRAME: ENTRANCE THRESHOLD (`ENV-01`)
**Document ID:** `/docs/WIREFRAME_ENTRANCE_THRESHOLD.md`  
**Stage:** Stage 03 — UI/UX Design (Task 03 — Step 2 — Revised)  
**Status:** Authoritative Structural Wireframe & Spatial Composition  
**Last Updated:** 2026-11-22  

---

## 1. Executive Summary & Spatial Purpose

The **Entrance Threshold (`ENV-01`)** is the introductory architectural portal of the MITTIKĀ digital experience. 

### Core Experiential Objectives:
- **Architectural Primacy:** The physical space is the protagonist. Monumental earth-plaster walls, deep portal framing, and raking natural light dominate the visual field.
- **Visual Glimpse (The Teaser):** Frame a quiet, tantalizing view into the **Central Fashion Gallery (`ENV-02`)** through the open doorway.
- **Editorial Subordination:** Graphic and typographic elements are quiet and grounded. They support the architecture rather than transforming the environment into a commercial marketing landing page.
- **Frictionless Bypass:** Provide an immediate, unmistakable affordance to bypass the 3D space and enter the **Editorial Index (`VIEW-01`)** with a single click.

---

## 2. Desktop Spatial Composition Wireframe (1024px – 1440px+)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [PERSISTENT HUD: FIXED TOP (72px) — Z-INDEX: 50 — TRANSPARENT OVER 3D WITH TOP SCRIM]                                  │
│  ❖ ENTRANCE ▾                                       M I T T I K Ā                                  SPATIAL|INDEX  🔇 BAG(0)│
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                                        │
│   ◄── LEFT FLANKING WALL ──►                ◄── ARCHITECTURAL PORTAL ──►               ◄── RIGHT FLANKING WALL ──►     │
│   (Warm earth-plaster texture)               (Deep Indigo Navy surround)                (Warm earth-plaster texture)   │
│                                                                                                                        │
│                                            ┌─────────────────────────────┐                                             │
│                                            │  [PORTAL APERTURE]          │                                             │
│                                            │                             │                                             │
│                                            │   Sunlit colonnade visible  │                                             │
│                                            │   in soft atmospheric depth │                                             │
│                                            │                             │                                             │
│                                            │   [Silhouette of first      │                                             │
│                                            │    garment plinth beyond]   │                                             │
│                                            │                             │                                             │
│                                            └─────────────────────────────┘                                             │
│                                                                                                                        │
│                                            [RESTRAINED BRAND INVITATION]                                               │
│                                            "Traditional threads of India into a modern world of fashion."              │
│                                            (font-body-primary 15px Akzidenz — Warm Black #2C241E)                      │
│                                                                                                                        │
│                                            ┌─────────────────────────────┐                                             │
│                                            │     [ ENTER GALLERY → ]     │  (Primary CTA — 48px height — #1C2A39)      │
│                                            └─────────────────────────────┘                                             │
│                                                                                                                        │
│                                                [ Explore Collection Index ]   (Secondary Bypass Text Link — 44px hit)  │
│                                                                                                                        │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│ [BOTTOM MARGIN: 48px — FLOOR PLANE: Raw stone floor catching raking natural light from threshold]                       │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Spatial Composition & Content Hierarchy

### A. Architectural Dominance (70%+ Visual Area):
- **Monolithic Framing:** Broad flanking walls finished in raw linen lime-plaster (`#E3DDD5`) frame a deep portal surround finished in deep indigo navy (`#1C2A39`), evoking an authentic heavy stone or timber gateway.
- **The Gateway Aperture:** Proportioned according to classical architectural balance. Natural light spills across the threshold floor from an unseen open courtyard beyond.
- **The Teaser View:** Through the doorway opening, the visitor perceives the sunlit architectural corridor of the **Central Fashion Gallery (`ENV-02`)** and the soft silhouette of the first garment plinth in the distance.
- **Concealed Commerce:** Garment prices, sizes, add-to-bag controls, and commercial inventory are intentionally hidden behind the threshold to establish architectural poise and curiosity first.

### B. Subordinated Typographic Anchoring:
- To avoid looking like a generic e-commerce banner, the brand tagline and action buttons are positioned **quietly along the lower vertical baseline** of the threshold, allowing the architecture above to breathe.
- **Brand Tagline:** Set in `15px Akzidenz-Grotesk` in `#2C241E` (Warm Black). Restrained, single-line or tight two-line rhythm.
- **Primary Action (`[ENTER GALLERY →]`):** A crisp, minimal `48px` button in solid `#1C2A39` with `#FAFAFA` text.
- **Secondary Bypass (`[Explore Collection Index]`):** An understated text link with a minimum `44px` interactive touch target, providing an immediate path to commerce.

---

## 4. Camera & Orientation Specifications (Experience-Level)

*Note: All numerical coordinates and lens angles below serve as provisional design guidance for Stage 05, not rigid implementation locks.*

- **Eye-Level Horizon:** The camera is positioned along the central architectural symmetry axis at human eye level (approx. 1.6m standing eye height), looking directly through the portal aperture.
- **Controlled Perspective:** Symmetrical or slight editorial offset with a level horizon (0° roll/tilt) to establish architectural monumentality, calm, and stability.
- **Natural Human Field of View:** A cinematic, standard focal length (approx. 45° vertical FOV, 45mm lens equivalent) avoiding wide-angle barrel distortion or fisheye artifacts.
- **Subtle Clamped Parallax (Desktop):** Subtle cursor parallax strictly clamped to narrow bounds (approx. ±2° yaw/pitch) with smooth damping. Provides tactile spatial depth without triggering motion sickness.
- **Calm Forward Transition into Central Gallery (`ENV-02`):**
  - Activating `[Enter Gallery →]` or clicking the open doorway triggers a calm, smooth forward dolly along the central axis, gliding through the doorway threshold.
  - The transition is unhurried and continuous; as the camera passes the portal frame, the entrance walls smoothly clear the field of view and the Central Fashion Gallery resolves into sharp, warm illumination.

---

## 5. Mobile & Tablet Spatial Composition

### A. Mobile Spatial Wireframe (375px – 767px)
```
┌─────────────────────────────────────────────────────────────────────────┐
│ [TOP REGION: 60px HUD — PADDING: 0 20px — FIXED TOP — Z-INDEX: 50]      │
│  ☰ ENTRANCE                 M I T T I K Ā                       BAG (0) │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│                         ┌─────────────────────┐                         │
│                         │ [PORTAL APERTURE]   │                         │
│                         │                     │                         │
│                         │  Vertical portal    │                         │
│                         │  framing sunlit     │                         │
│                         │  gallery beyond     │                         │
│                         │                     │                         │
│                         │  [Garment pedestal  │                         │
│                         │   silhouette]       │                         │
│                         │                     │                         │
│                         └─────────────────────┘                         │
│                                                                         │
│                        "Traditional threads of India                    │
│                         into a modern world of fashion"                 │
│                        (font-ui-secondary 14px Akzidenz)                │
│                                                                         │
│                        ┌──────────────────────┐                         │
│                        │   [ ENTER GALLERY ]  │  (48px height primary)  │
│                        └──────────────────────┘                         │
│                                                                         │
│                         [ Explore Collection ]   (44px touch text link) │
│                                                                         │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ [BOTTOM REGION: PERSISTENT CONTROL DOCK — FIXED BOTTOM (48px) — Z: 50]  │
│ ┌───────────────────────────────────────────────┬─────────────────────┐ │
│ │              [ SPATIAL VIEW  |  EDITORIAL ]   │          🔇         │ │
│ └───────────────────────────────────────────────┴─────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### B. Mobile Specific Adaptations (Consistent with Step 1 HUD):
- **Unified Mobile HUD System:** Retains the exact approved Step 1 architecture:
  - Top header bar (`60px`): Wayfinder trigger (`☰ ENTRANCE`), centered `MITTIKĀ` wordmark, and `BAG (0)`.
  - Bottom control dock (`48px`): Centered `[ SPATIAL | EDITORIAL ]` mode toggle and right-aligned audio toggle (`🔇`).
  - Overlay collision handling: When any sheet opens, the bottom dock is masked behind the backdrop scrim.
- **Vertical Aspect Framing (9:16):** The portal aperture adapts to vertical proportions. Flanking plaster walls frame the doorway cleanly.
- **Touch Ergonomics:** The `[ENTER GALLERY]` button and `[Explore Collection]` link sit within the comfortable lower thumb zone, with strict minimum `44×44px` interactive touch targets.
- **Gyro Parallax Disabled:** Camera gyro/motion tracking is disabled on mobile to ensure complete visual stability.

---

## 6. Interaction Logic, Orientation & Recovery Paths

### A. Primary Entry Affordances:
1. **Primary Button:** Clicking `[Enter Gallery →]` initiates the smooth forward camera transition into `ENV-02`. The HUD Wayfinder label updates cleanly to `Gallery ▾`.
2. **Doorway Click/Tap:** The open portal aperture acts as an intuitive, broad spatial hit target. Clicking anywhere inside the opening triggers the identical forward transition.
3. **Bypass Link:** Clicking `[Explore Collection Index]` bypasses 3D completely, crossfading into `VIEW-01` (Editorial Index Grid) with zero scroll dislocation.

### B. Non-Interaction Idle Behavior:
- If the visitor does not interact, the environment remains in calm ambient rest (subtle procedural sunbeam drift and dust suspension). **The system never forcibly pushes the user through the door.**

### C. Orientation & Entry Recovery (Wireframe-Level):
- **Unclear Spatial Affordance:** If a user does not realize the portal is a 3D environment, the prominent, high-contrast `[Enter Gallery →]` button and `[Explore Collection Index]` link provide unmistakable, conventional text affordances.
- **Loss of Orientation:** The Persistent HUD is always anchored. Tapping the Wayfinder dropdown allows an immediate jump to any environment (`Entrance`, `Gallery`, `Textiles`, `Story`).
- **Accidental Portal Activation:** If a user triggers the forward camera move by mistake, they can immediately open the Wayfinder (`01 Entrance`) to glide back, or tap the `MITTIKĀ` wordmark to navigate safely to the primary Central Gallery vista.
- **Interrupted or Aborted Transitions:** If the transition is interrupted (e.g. browser tab switch or immediate secondary click), the camera gracefully settles at the destination vista (`ENV-02`) without getting trapped in an intermediate doorway position.
- **Returning to Entrance from Later Environments:** Selecting `01 Entrance` in the Wayfinder initiates a calm, reverse camera glide back to the Entrance Threshold framing.

---

## 7. Wordmark Navigation Alignment

Consistent with the approved Step 1 specification:
- Clicking the central `MITTIKĀ` wordmark in Spatial Mode navigates the camera to the **Primary Central Gallery Vista (`ENV-02`)** (the core spatial home).
- Clicking `MITTIKĀ` in Editorial Mode scrolls smoothly to the **Top of the Collection Grid (`VIEW-01`)**.
- The Entrance Threshold's primary entry CTA (`[Enter Gallery →]`) remains the deliberate, narrative entry mechanism for crossing the threshold into `ENV-02`.
- **Clicking the wordmark NEVER resets the shopping bag, wipes variant selections, or discards user state.**

---

## 8. Accessibility & Non-Gradient Recovery Behavior

### A. Keyboard Navigation & DOM Tab Order:
```
UNIFIED DOM TAB FLOW:
[1. Wayfinder Trigger] ──► [2. MITTIKĀ Wordmark] ──► [3. Bag Trigger] ──► 
[4. "Enter Gallery →" CTA] ──► [5. "Explore Collection" Link] ──► 
[6. Mode Switcher] ──► [7. Audio Toggle]
```
- The primary entry actions receive immediate logical focus after the top header controls.
- Focus indicator: Non-obscured `2px solid #1C2A39` with a `2px` offset.
- Pressing `Enter` or `Space` on `[Enter Gallery →]` initiates the transition.

### B. Reduced Motion Preference:
- When `prefers-reduced-motion: reduce` is active:
  - The forward camera dolly animation is **completely bypassed**.
  - Clicking `[Enter Gallery →]` or the portal initiates an instantaneous `200ms` opacity crossfade directly to the Central Gallery vista.

### C. WebGL Failure & Automated Fallback:
- If WebGL2 context creation fails on mount:
  - The Entrance Threshold automatically defers to the **Editorial Index (`VIEW-01`)**.
  - A discreet notification is displayed: *"Viewing MITTIKĀ in high-fidelity Editorial Mode"*. No 3D crash or broken screens.

### D. Missing Media Asset Fallback (Strictly Non-Gradient):
- If the background video or architectural render fails to load:
  - The canvas falls back to a **solid approved Linen surface (`color-surface-linen` `#E3DDD5`)** or an approved neutral architectural plaster texture plate.
  - **Gradients are strictly prohibited.**
  - All typographic branding, entry buttons, and bypass links remain 100% visible, legible, and interactive.

---

*This revised document establishes the authoritative structural wireframe, spatial composition, and non-gradient recovery behavior for the MITTIKĀ Entrance Threshold (`ENV-01`).*
