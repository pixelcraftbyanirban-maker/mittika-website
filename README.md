# MITTIKĀ — Spatial Fashion Editorial & Curatorial Commerce Platform

> **Live Implementation**: Architectural fashion editorial celebrating Bengal handloom heritage, unlined sculptural tailoring, and unhurried curatorial commerce.

---

## 1. Project Overview

**MITTIKĀ** is a digital curatorial sanctuary and spatial fashion editorial experience engineered to bridge ancestral Indian textile heritage with contemporary architectural tailoring. The platform rejects high-frequency industrial fashion paradigms in favor of an **Inquiry-Only Commerce Protocol** wherein every garment is handloomed to order through direct atelier consultation.

### Curatorial Invariants
- **100% Inquiry-Only Flow**: Zero automated payments, zero third-party payment gateways, zero false scarcity counters.
- **Quad-State Pricing Resilience**: Transparent display supporting confirmed valuations, custom queue estimates, and bespoke price-on-inquiry states.
- **Universal 0px Radius**: Strict Swiss architectural aesthetic across all surfaces, cards, drawers, buttons, and inputs.
- **Editorial Color Palette**: Paper (`#FAFAFA`), Linen (`#E3DDD5`), Warm Black (`#2C241E`), Indigo Navy (`#1C2A39`), Clay Red (`#993333`), and Ochre (`#E8A365`).
- **Typography Harmony**: Cormorant Garamond (Editorial & Monumental Display), Inter (Body & Interface), Space Mono (Technical Ledgers & Provenance).

---

## 2. Architecture & Design System Mapping

Faithfully implemented from the authoritative Figma master file:
`MITTIKĀ — Spatial Fashion Editorial UI Screens & Asset System` (Key: `IIedmd4bcqfHq21L9y09NY`).

### Component Hierarchy (`src/components/`)
- `01-actions/`:
  - `Button.tsx`: Primary, Secondary, Tertiary, and Text variants across Small, Default, and Large scales.
  - `IconButton.tsx`: Strict WCAG 2.2 AA compliant $44\times 44\text{px}$ touch envelopes.
- `02-forms/`:
  - `FormField.tsx`: Input and textarea controls with Space Mono captions and accessible error states.
  - `RadioGroup.tsx`: Contact channel selector (Email, WhatsApp Direct, Telephone Call).
  - `Checkbox.tsx`: Architectural consultation agreement checkbox.
  - `FilterTag.tsx`: Lookbook taxonomy filters.
- `03-navigation/`:
  - `PersistentHUD.tsx`: Desktop top bar with brand identity, sound toggle, direct links, Wayfinder dropdown, and inquiry folio badge.
  - `WayfinderMenu.tsx`: Architectural dropdown directory linking all 5 environments.
  - `MobileTopBar.tsx`: 56px sticky top header for mobile viewports.
  - `MobileBottomDock.tsx`: 56px sticky bottom dock with 5 direct environment triggers.
  - `Tabs.tsx`: 3-tier gallery view switcher (`❖ VISTA`, `▤ BROADSHEET`, `▦ INDEX`).
- `04-content/`:
  - `ExhibitCard.tsx`: Curatorial garment card supporting both 12-column grid and full-bleed broadsheet layouts.
  - `TextileCard.tsx`: Archival weave specimen card with accession numbers and inspect triggers.
  - `Badge.tsx`: Semantic metadata chips (Brand, Neutral, Clay Red, Ochre, Outline).
  - `Accordion.tsx`: Clean expandable dossiers for craft essays, composition, provenance, and sizing.
- `05-overlays/`:
  - `Scrim.tsx`: 40% Navy backdrop with click-outside and `Esc` dismissal.
  - `Drawer.tsx`: 520px slide-over drawer reflowing to 92dvh mobile bottom sheet.
  - `Modal.tsx`: 720px centered dialog for review and patron inquiry steps.
- `06-inquiry/`:
  - `ShoppingBagDrawer.tsx` (`OVL-04`): Folio empty states, item steppers, quad-state valuation, and advisory banners.
  - `OrderReviewModal` (`OVL-05`): Stage 2 verification of specimens, sizing, and Bengal Karigar Charter.
  - `CustomerDetailsModal` (`OVL-06`): Patron dossier form with validation, channel preference, and notes.
  - `InquiryConfirmationModal` (`OVL-07`): "The Editorial Receipt" featuring Clay Red `M` seal, generated reference token (`MITTIKA-2026-XXXXX`), and copy action.
- `07-feedback/`:
  - `FeedbackNotice.tsx`: Curatorial advisories, warnings, and transmission notes.
- `08-icons/`:
  - `Icons.tsx`: 14 clean SVG geometric icons matching the Figma icon system.

### Environments & Views (`src/views/`)
1. **Entrance Threshold (`ENV-01` & `ENV-01-MOB`)**:
   - Asymmetric raking-light hero model composition with monumental typography, curatorial monologue, and primary `[ ENTER THE GALLERY → ]` CTA.
2. **Central Fashion Gallery (`ENV-02` & `ENV-02-MOB`)**:
   - Colonnade hall with limestone plinth pedestal, in-situ inspect trigger, plinth traversal (`← PREV PLINTH` / `NEXT PLINTH →`), and view switching (`VISTA`, `BROADSHEET`, `INDEX`).
3. **Textile Pavilion (`ENV-03` & `ENV-03-MOB`)**:
   - 14m circular rotunda with interactive tactile loupe viewer ($2.0\times$ zoom toggle, optical reticle HUD) and "Tailored Manifestations in this Cloth" garment bridges.
4. **Editorial Sanctuary / Brand Story (`ENV-04` & `ENV-04-MOB`)**:
   - 5 authentic philosophical chapters (*Mitti*, *Karigar*, *Poshak*, *The Curatorial Mind*, *The Unhurried Wardrobe*), clamped left-rail TOC, pull-quotes, and archival documentation photography.
5. **Collection Lookbook (`VIEW-01` & `VIEW-01-MOB`)**:
   - 12-column Swiss editorial lookbook grid with live silhouette filtering and layout toggles.
6. **Product Detail Drawer (`OVL-02` & `OVL-02-MOB`)**:
   - Curatorial Broadsheet (Direction B), multi-angle photography selector, size proportion selector, and atelier accordions.
7. **Textile Detail Sheet (`OVL-03`)**:
   - Archival weave dossier with museum accession numbers, technical specifications, and related garments.

---

## 3. Technology Stack

- **Runtime & Build**: Node.js, Vite 5, TypeScript 5 (Strict Mode, zero `any`)
- **Frontend Framework**: React 18, React DOM
- **Styling**: Tailwind CSS 3, PostCSS, Custom Design Tokens
- **Icons**: Custom SVG component library matching Figma Asset System Page 87:3
- **State Management**: React Context (`NavigationContext`, `BagContext`, `AudioContext`) with `localStorage` persistence

---

## 4. Getting Started

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Starts Vite development server on `http://localhost:3000`.

### Production Build
```bash
npm run build
```
Executes TypeScript typecheck (`tsc`) followed by optimized Vite bundling.

### Production Preview
```bash
npm run preview
```
Serves the generated `dist/` production bundle locally.
