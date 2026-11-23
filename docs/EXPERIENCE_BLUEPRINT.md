# MITTIKĀ — EXPERIENCE BLUEPRINT
**Document ID:** `/docs/EXPERIENCE_BLUEPRINT.md`  
**Stage:** Stage 01 — Master Blueprint Synthesis  
**Status:** Authoritative Specification for Subsequent Stages  
**Last Updated:** 2026-11-22  

---

## 1. Brand & Experience Objectives
- **Brand Identity:** MITTIKĀ
- **Core Concept:** *"Traditional threads of India into a modern world of fashion."*
- **Experience Mission:** Translate traditional Indian textile heritage into contemporary fashion through an immersive, architectural digital storefront where architecture, textiles, garments, and digital interaction harmonize.
- **Commerce Priority:** Commerce and usability are the primary priorities. Spatial storytelling serves as an atmospheric discovery layer, but the website must never impede discovery, product inspection, or purchasing.
- **Brand Voice & Aesthetic:** 
  - Material-forward, unhurried, editorial, architectural, tactile, minimal, and premium.
  - Indian in its textile identity; contemporary and clean in its digital expression.
  - Textiles are described with reverence to fabric character and craft before selling.

---

## 2. Approved Global Architecture
The website structure operates as a synchronized dual-environment system anchored by a permanent, minimal utility layer:

```
MITTIKĀ GLOBAL ARCHITECTURE
│
├── 01. PERSISTENT MINIMALIST HUD (Fixed Viewport Layer, z-index: 50)
│   ├── Left: Spatial & Section Wayfinder (Entrance | Gallery | Textile Pavilion | Brand Story — Non-destructive section navigation)
│   ├── Center: MITTIKĀ Wordmark (Understated SVG anchor; navigates smoothly to primary gallery vista without altering bag or selection state)
│   └── Right:
│       ├── Mode Switcher: [Spatial View ↔ Editorial Index]
│       ├── Audio Toggle: [Muted by default; opt-in only; zero autoplay]
│       └── Shopping Bag: [Bag (0)] — Universal drawer trigger
│
├── 02. DUAL COMMERCE & DISCOVERY MODES (Equal Access to All Products)
│   │
│   ├── A. SPATIAL DISCOVERY MODE (Cinematic Architectural Exploration)
│   │   ├── Section 01: Entrance Threshold (Architectural portal & quiet ambiance)
│   │   ├── Section 02: Central Fashion Gallery (Interactive garment plinths with controlled camera transitions)
│   │   ├── Section 03: Textile Pavilion (Dedicated storytelling chamber: Jamdani, Kantha, yarn dyeing)
│   │   └── Section 04: Brand Story (Editorial manifesto on textile heritage and contemporary tailoring)
│   │
│   └── B. EDITORIAL INDEX MODE (Direct, Fast Commerce Catalog)
│       └── High-density, responsive lookbook/grid with provisional verified material filters
│
└── 03. CONTEXTUAL OVERLAYS (Uniform Access Across Both Modes)
    ├── Product Detail Experience (Contextual PDP Slide-out Drawer / Sheet)
    └── Shopping Bag & Order Inquiry Drawer (Slide-out Cart & Multi-step Inquiry Workflow)
```

---

## 3. Spatial and Editorial Modes
- **Parity Principle:** Both modes are first-class citizens. Both provide complete access to all products, detailed information, and bag/checkout functionality.
- **Spatial Mode:** Procedural/shader Three.js architectural space with ambient video plates. Features controlled camera transitions between predefined spatial coordinates. Ideal for cultural exploration.
- **Editorial Mode:** Clean, fast-loading, typography-driven catalog grid with ample whitespace (`#FAFAFA` background). Ideal for direct, frictionless browsing and purchasing.
- **Seamless Toggling:** Switching modes does not reload the page or drop state. If a garment was in focus in Spatial Mode, toggling to Editorial scrolls smoothly to that garment in the grid, and vice versa.

---

## 4. Primary User Journeys

### A. Spatial Discovery Journey
`Landing / Entrance` → `Controlled Portal Transition` → `Central Fashion Gallery` → `Select Garment Plinth` → `Camera Frames Garment` → `Contextual PDP Drawer Slides Open` → `Review Garment & Select Size` → `Add to Bag` → `Review Bag Drawer or Continue Exploring`.

### B. Direct Shopping Journey
`Landing / Mode Toggle` → `Editorial Index Grid` → `Filter by Material (Provisional)` → `Select Product Card` → `Contextual PDP Drawer Slides Open` → `Select Size & Add to Bag` → `Open Bag Drawer & Proceed to Inquiry Checkout`.

### C. Textile Exploration Journey
`HUD Wayfinder or Gallery Portal` → `Textile Pavilion Chamber` → `Select Craft Exhibit (Jamdani, Kantha, Dyeing)` → `Open Textile Detail Sheet (Macro Weave & Provenance Notes)` → `Close Sheet & Return to Pavilion or Gallery`.

### D. Brand Exploration Journey
`HUD Wayfinder ("Brand Story")` → `Typography-Driven Editorial Narrative` → `Learn Philosophy & Craft Legacy` → `Direct Navigation back to Gallery or Editorial Index`.

### E. Purchase & Inquiry Journey
`PDP Drawer` → `Select Verified Available Variant` → `Click "Add to Bag"` → `Visual Confirmation State` → `Open Bag Drawer` → `Verify Line Items & Subtotal` → `Proceed to Order Review` → `Enter Customer Details` → `Submit Order Inquiry` → `Inquiry Confirmation State`.

---

## 5. Navigation & State Logic
- **HUD Behavior:** Pushed to perimeter with quiet, single-line grotesque typography. Transparent over 3D; subtle translucent background scrim appears upon scrolling in Editorial Index.
- **State Store (Zustand):**
  - `activeMode`: `'spatial' | 'editorial'`
  - `activeSection`: `'entrance' | 'gallery' | 'textiles' | 'story'`
  - `focusedGarmentId`: `string | null`
  - `pdpOpen`: `boolean`
  - `bagOpen`: `boolean`
  - `audioMuted`: `boolean` (strictly initialized as `true`, zero autoplay)
  - `cart`: `Array<{ garmentId, size, quantity, unitPrice }>`
- **Non-Destructive Navigation:** Navigation controls (such as the MITTIKĀ wordmark and Wayfinder links) move the camera or route between sections without discarding shopping bag contents, selected product variants, or other meaningful user state.
- **Overlay & Return Rules:** All drawers and modals feature an explicit `×` close button, respond to the `Escape` key, and close upon backdrop click, returning the user to their exact previous location.

---

## 6. Spatial Interaction Principles
- **Controlled Camera Transitions:** Camera movement between architectural vistas is smoothly interpolated (GSAP Bézier curves) between predefined points.
- **Garment-Focused Framing:** Tapping or clicking an exhibit plinth glides the camera into an intimate, stable 3/4 framing while the PDP drawer slides open.
- **Minimal Optional Parallax:** Restrained cursor/gyro parallax to create atmospheric depth without inducing disorientation or motion sickness.
- **Wayfinding & Orientation:** Clicking the `MITTIKĀ` wordmark or `Gallery` in the HUD acts as a safe navigational return to the primary central vista, strictly preserving cart and selection state.
- **Zero Complex Physics:** No collision meshes, physics engines, or first-person WASD controls. Visual elegance, smooth usability, and performance discipline take priority. Detailed rendering architecture and performance optimization techniques are deferred to Stage 13.

---

## 7. Editorial Experience Principles
- **Layout:** Generous, responsive 2-to-3 column editorial lookbook using `#FAFAFA` paper background and `#2C241E` warm black typography.
- **Provisional Filters:** Text pills based strictly on verified materials (e.g. `All`, `Indigo Handloom`, `Matka Silk`, `Ivory & Linen`). Unverified categories are prohibited.
- **Sorting:** Explicitly omitted from MVP. The collection is curated and does not warrant price or date sorting.
- **Card Interaction:** High-resolution product plate with garment name, verified fabric specs, and price. Hover reveals an alternate view; click opens the PDP drawer.

---

## 8. Product Discovery and PDP Logic
- **Contextual Architecture:** PDP is a slide-out drawer (desktop) or bottom sheet (mobile), preserving background spatial or grid context.
- **Verified Product Data:** Sizes, prices, variants, and availability must be derived from verified product metadata. No hardcoded or assumed size systems (e.g. no assumed XS–XL).
- **Multi-Angle Imagery:** Front view, back view, silhouette, and weave macro derived from verified visual assets.
- **Material Notes:** Factual descriptions of fabric character, weight, drape, and texture. No fabricated artisan or provenance claims.
- **Add-to-Bag Feedback:** Button state transitions to "Added to Bag" for 1200ms; HUD bag counter pulses subtly.
- **Availability Enforcement:** Out-of-stock sizes or garments render with clear disabled states and prevent addition to bag.

---

## 9. Shopping Bag & MVP Checkout Inquiry Workflow
- **Item Management:** View line items with thumbnail, garment title, selected variant, unit price, quantity stepper `[- 1 +]`, and direct `Remove` link.
- **Subtotal:** Dynamically computed from verified unit price × quantity.
- **Empty State:** Minimal copy: *"Your shopping bag is currently empty"* with a direct CTA: *"Explore the Collection"*.
- **Inquiry-Based MVP Checkout Workflow:**
  1. `Shopping Bag Drawer`: Review items and click "Proceed to Checkout".
  2. `Order Review Step`: Itemized summary of selected garments, variants, and quantities.
  3. `Customer Details Step`: Clean form collecting Full Name, Email, Phone (optional), and Delivery Region.
  4. `Order Inquiry Submission`: Submits inquiry payload to state store / webhook placeholder.
  5. `Confirmation State`: Displays inquiry reference and guidance, with clear return-to-shop action.
- **Exclusion:** Zero premature payment gateways, tax calculation engines, or shipping rate calculators.

---

## 10. Mobile Experience Principles
- **No Direct Desktop Shrinking:** Mobile adapts the experience to touch ergonomics rather than shrinking desktop 3D.
- **Simplified Spatial Carousel:** Horizontal swipe between exhibit plinths with smooth camera transitions; single tap to inspect.
- **Direct Editorial Access:** 1-tap toggle to Editorial Index is permanently present in the mobile HUD.
- **Touch Targets:** All interactive touch targets (buttons, variant swatches, close triggers) maintain a minimum of 44×44px.
- **Mobile Rendering Discipline:** Mobile spatial rendering prioritizes lightweight assets and responsive ergonomics, with direct access to Editorial Mode. Comprehensive mobile performance profiling and adaptive rendering benchmarks are deferred to Stage 13.

---

## 11. Failure & Recovery Behavior
- **WebGL Compatibility Failure:** Automated feature detection on mount. If WebGL2 is unsupported or context cannot be created, the application gracefully falls back to the Editorial Index with a discreet notice: *"Viewing in high-fidelity Editorial Mode"*. (Dynamic runtime FPS monitoring and adaptive fallback behavior are deferred to Stage 13 — Performance).
- **Missing Asset Fallback:** Neutral linen tone placeholder (`#E3DDD5`) with clean typography.
- **Navigation Orientation (Non-Destructive):** Clicking the central `MITTIKĀ` wordmark navigates smoothly back to the safe central gallery vista without clearing shopping bag contents or selected variants.
- **Empty Bag Handling:** Checkout button is disabled when cart is empty.

---

## 12. Approved Scope and Exclusions

### In Scope (MVP):
- Persistent minimal HUD with mode switcher, wayfinder, sound toggle, and bag trigger.
- Architectural Entrance with optional ambient audio (muted by default, zero autoplay).
- Central Fashion Gallery with controlled camera navigation and interactive pedestals.
- Editorial Index with verified material filters.
- Contextual Product Detail Drawer (PDP) with verified multi-angle imagery and variant selection.
- Textile Pavilion dedicated to craft and material storytelling (Jamdani, Kantha, Yarn Dyeing).
- Editorial Brand Story page/overlay.
- Functional Shopping Bag with line item controls and real-time subtotal.
- Multi-step Order Inquiry checkout workflow.
- Responsive mobile adaptation (horizontal spatial carousel + direct editorial feed).

### Explicit Exclusions (Out of Scope for MVP):
- Real payment gateway integrations (Stripe, Razorpay, etc.).
- Complex 6DOF / WASD first-person camera movement.
- Heavy 3D CAD modeling pipelines (Blender as mandatory dependency).
- Fabricated artisan names, loom coordinates, or unsubstantiated sustainability claims.
- Speculative product categories (no Wool Tweed, Accessories, etc., unless verified).
- Sorting controls in Editorial Index.
- User account creation, order history dashboards, or complex inventory databases.

---

## 13. Verified Assets and Dependencies

### Verified Visual & Brand Assets:
- **Brand & Typography:** `LOGO FOR WEB.svg`, monochrome logo variants, `Recoleta` display font (`.otf`), brand color tokens.
- **Hero Garments & Views:**
  - *Indigo & Navy Series:* Handloom Mandarin-Collar Shirt (Front & Back), Navy Woven Shirt with Rust Collar, Navy Indigo Slub Suit, Navy Textured Suit Back View, Textured Navy Suit Jacket Detail.
  - *Crimson & Matka Silk Series:* Burgundy Tailored Suit, Red Matka Silk Suit, Crimson Textured Tailored Suit Back View, Crimson Slubbed Silk Texture.
  - *Ivory Series:* Textured Ivory Kurta Editorial Portrait.
- **Textile & Craft Imagery:** Delicate Jamdani Floral Weave Macro, Embroidered Kantha Floral Textile, Jamdani Weaver at Loom, Traditional Yarn Dyeing in Rustic Workspace, Rich Red Draped Fabric Texture.
- **Spatial Motion References:** Entrance door opening video, gallery traversal videos, textile weave macro motion videos.

### Technical Dependencies (Approved Core Stack):
- React 19 / TypeScript / Vite
- Three.js / React Three Fiber / Drei
- Tailwind CSS v4
- GSAP + ScrollTrigger
- Zustand (Global State Management)

---

## 14. Unresolved Decisions & Baseline Assumptions

1. **Exact Product Catalogue Count:** Currently assumed as 5 core garments based on verified multi-angle assets (Indigo Mandarin Shirt, Navy Slub Suit, Red Matka Silk Suit, Burgundy Tailored Suit, Ivory Kurta). *To be finalized in Stage 02.*
2. **Pricing & Available Sizes:** Baseline placeholders will be used until exact commercial data is provided by the Creative Director.
3. **Audio Asset:** Muted by default. Sourcing or synthesizing an ambient room-tone loop (natural courtyard resonance, rustling silk) will occur during Stage 05.

---

## 15. Technical & Experience Constraints for Future Stages
- **Performance Discipline:** High visual quality, smooth responsiveness, and technical discipline are required across all stages. Measurable performance budgets, optimization techniques (texture compression, asset chunking), rendering architecture decisions, and device-specific benchmarks are formally assigned to **Stage 13 — Performance**.
- **Accessibility:** WCAG 2.2 Level AA compliance (minimum 4.5:1 text contrast on Paper and Navy backgrounds, full keyboard focus rings, semantic HTML).
- **Preserve 15-Stage Roadmap:** Subsequent stages must strictly follow the approved sequence (Stage 02: Screen & Interaction Inventory → Stage 03: UI/UX Design → Stage 04: Project Setup, etc.).
