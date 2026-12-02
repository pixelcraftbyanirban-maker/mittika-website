# MITTIKĀ — ACT 05: THE COLLECTION
## SPATIAL CURATORIAL RUNWAY, SPECIMEN BROADSIDE & INQUIRY FOLIO BLUEPRINT

**Document Version:** 1.1 (Stage 5.0.1 Content-Integrity & Source Alignment Revision)  
**Status:** Draft Experience Blueprint — Pending Brand Approval & Content Confirmation  
**Stage:** Stage 5.0.1 — Act 05 Integrity Correction & Pre-Implementation Planning  
**Project:** Mittka — Editorial Fashion Website  
**Working Directory:** `D:\Portfolio projects\Mittika\WEBSITE`  
**Git Branch:** `cinematic-redesign` (Baseline Commit: `ba02af8`)  
**Preview Route:** `http://localhost:3000/?cinematic` (Direct Anchor: `http://localhost:3000/?cinematic#act-05`)  
**Author:** Senior Digital Experience Designer & Frontend Interaction Architect  
**Date:** 2026-12-01  

---

## 1. Purpose and Narrative Payoff

### 1.1 Completing the Narrative Journey
Act 05 (**The Collection**) serves as the narrative and functional destination of the Mittka cinematic digital experience. 

The preceding acts establish a linear sequence of material, physical, and formal transformations:
- **Act 01 (The Entry):** Spatial threshold, architectural quietude, and initial arrival.
- **Act 02 (The Thread):** Raw tensile physics of cotton and silk filaments, fiber twist, and natural dye immersion.
- **Act 03 (The Textile):** The loom-woven architectural plane, suspended fabric, and interplay of light and gravity.
- **Act 04 (The Garment):** Transition of two-dimensional cloth into three-dimensional volume, tailoring craft, and living human presence.

Act 05 resolves this progression by gathering individual garments into a **cohesive collection**. Where Act 04 focuses deeply on a solitary garment plinth, Act 05 presents the collection as an ensemble in spatial and curatorial dialogue.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               MITTIKĀ 5-ACT CINEMATIC ARC                              │
├─────────────┬─────────────┬──────────────┬──────────────┬──────────────────────────────┤
│   ACT 01    │   ACT 02    │    ACT 03    │    ACT 04    │            ACT 05            │
│  THE ENTRY  │ THE THREAD  │ THE TEXTILE  │ THE GARMENT  │        THE COLLECTION        │
│  Threshold  │ Raw Skein & │ Pit-Loom &   │ Silhouette & │   Spatial Runway, Curatorial │
│  & Arrival  │ Dye Vats    │ Woven Plane  │ Living Body  │   Broadside & Inquiry Folio  │
└─────────────┴─────────────┴──────────────┴──────────────┴──────────────────────────────┘
                                                                        ▲
                                                                   YOU ARE HERE
```

### 1.2 Transition from Storytelling to Collection Discovery
In Act 05, the visitor transitions from a spectator of craft storytelling into an **active collector and inquirer**:
- **Bespoke Inquiry Orientation:** In alignment with Mittka's slow handloom philosophy, the interface avoids aggressive commercial tropes (e.g., promotional badges, strikethrough prices, urgency countdowns).
- **Working Data Baseline:** The current repository represents garments in a pre-launch state (`price: null`, `formattedPrice: "Price awaiting confirmation"`, `status: "DETAILS AWAITING MITTKA CONFIRMATION"`). Act 05 channels visitor interest into a curated **Inquiry Folio dialogue** via the existing `useBag()` context (`mittika_folio_v1`).
- **Autonomous Direct Access:** Visitors arriving directly via deep link (`/?cinematic#act-05`) or top-level navigation must encounter an immediate, fully functional collection experience without being forced to scrub through or complete Acts 01–04.

---

## 2. Visitor Journey and Dual Navigation Architecture

### 2.1 Entry into Act 05
Act 04 concludes with Phase 4 (*Beyond the Singular Form*), where `gallery-corridor-traversal.mp4` executes a camera pull-back down the travertine colonnade away from the solitary plinth. The exit callout announces:
```
APPROACHING ACT 05 · THE COLLECTION ↓
"A synthesis of Bengal handloom and tailored structural silhouettes."
```

As the visitor scrolls across the Act 04 boundary into Act 05:
1. **Visual Continuity:** The earthen palette (`#181716` canvas dark, `#D8CBB5` travertine, `#D4AF37` ochre) continues without jarring flashes or unstyled white frames.
2. **Spatial Expansion:** Ambient or scrubbed motion via `gallery-exploration-vista.mp4` reveals multiple plinths distributed across the gallery hall.
3. **Curatorial Orientation:** A clean broadsheet title and curatorial thesis establish the collection context before releasing into individual exhibits.

### 2.2 Collection Exploration, Detail Inspection, and Inquiry Folio
The visitor journey within Act 05 progresses through four distinct interaction touchpoints:
```
[Spatial Arrival Promenade] ──> [Category Filtering & Plaque Browsing]
                                           │
                                           ▼
[Inquiry Folio Review & Submission] <── [Garment Detail Inspection & Size Selection]
```
1. **Promenade:** Visitor absorbs the overall architectural scope of the collection.
2. **Browsing:** Visitor filters by garment category (`ALL`, `COATS`, `TUNICS`, `TROUSERS`) and reviews individual exhibit plaques.
3. **Inspection:** Clicking an exhibit card opens detailed views (`ProductDetailDrawer`), where unconfirmed working specifications and unverified size options can be inspected.
4. **Acquisition Inquiry:** Adding an exhibit to the folio updates `mittika_folio_v1` in `localStorage` and provides immediate access to the `ShoppingBagDrawer` for inquiry submission.

### 2.3 Navigation Continuity and Replay Controls
Act 05 provides explicit bidirectional navigation:
- **Return to Act 04:** `↑ Revisit Act 04 · The Garment` smoothly returns to the singular garment study.
- **Replay Entire Journey:** `↑ Return to Act 01 · Origin` returns to the initial entrance threshold.
- **Cross-Act Textile Reference:** Garment cards reference their corresponding textile specimen from Act 03 based on current draft linkages (e.g., linking Exhibit 01 to Specimen 01 via `#act-03`). Note: These relationships represent current draft code mappings and await brand verification.
- **Mobile Touch Flow:** Scrolling flows naturally without nested scroll-traps or horizontal swipe conflicts.

---

## 3. Experience Concept: Spatial Arrival Promenade → Curatorial Specimen Broadside

### 3.1 Architectural Concept Evaluation

| Concept Direction | Description & Strengths | Identified Weaknesses & Codebase Conflicts | Recommendation |
|---|---|---|---|
| **Option A: Pinned Horizontal Catwalk** | Pinned viewport translating vertical scroll into horizontal translation along a continuous runway. Strong visual drama on wide desktop monitors. | 1. **Scroll Hijacking:** Severe mouse-wheel disruption when translating vertical scroll to horizontal X.<br>2. **Mobile Failure:** Awkward on touchscreens; high risk of gesture conflicts.<br>3. **Aspect Cropping:** Fixed-height cards force vertical coats and trousers to be aggressively cropped.<br>4. **A11y Barriers:** Keyboard and screen-reader navigation across pinned horizontal containers creates focus traps. | **REJECTED AS PRIMARY** |
| **Option B: Conventional E-Commerce Grid** | Standard 3-column or 4-column product grid with compact cards. Immediate product scanning. | 1. **Atmospheric Collapse:** Abruptly destroys the spatial, museum-grade atmosphere established across Acts 01–04.<br>2. **Commercial Contradiction:** Feels like a transactional retail catalog despite all items having unconfirmed pricing. | **REJECTED AS PRIMARY** |
| **Option C: Restrained Curatorial Hybrid (Two Phases)** | **Phase 1:** Pinned spatial horizon establishing the gallery vista.<br>**Phase 2:** Unpinned, rhythmic editorial broadside stream with generous negative space. | Requires disciplined scroll-trigger boundary management between pinned intro and unpinned grid. | **RECOMMENDED & SELECTED** |

### 3.2 Transition from Act 04 into Act 05
1. **Act 04 Exit State:** Act 04 unpins following the corridor pull-back (`gallery-corridor-traversal.mp4`).
2. **Phase 1: Spatial Arrival Promenade (Pinned Horizon):**
   - Background motion anchor: `gallery-exploration-vista.mp4` (or static poster `wide-gallery.png` on low-power devices).
   - Broadside typography:
     - Header Tag: `ACT 05 · THE COLLECTION`
     - Headline: `THE COMPLETE BODY OF WORK`
     - Subtitle: `Garments in architectural dialogue.`
     - Curatorial Statement: *"From the single thread of Phulia to the volume of the tailored coat, the collection stands as a unified exploration of handloom cloth and structural silhouette."*
3. **Phase 2: Curatorial Specimen Broadside (Unpinned Editorial Flow):**
   - The container cleanly unpins into natural document flow.
   - Alternating, spacious 2-column layout on desktop (1-column on mobile) with generous 48px–96px gutters.
   - Pinned/sticky category filter bar (`ALL`, `COATS`, `TUNICS`, `TROUSERS`).

---

## 4. Collection Interactions & Inquiry Folio Integration

### 4.1 Working Catalog Exhibits (Repository Current State)
The repository defines 5 working catalog entries in `src/data/catalog.ts`. All product titles, specifications, and categories reflect **current draft data awaiting official brand confirmation**:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        WORKING CATALOG ENTRIES (src/data/catalog.ts)                   │
├────────────┬──────────────────────────────────────┬──────────┬──────────────┬──────────┤
│ Exhibit ID │ Draft Title & Silhouette             │ Category │ Linked Cloth │ Weight   │
├────────────┼──────────────────────────────────────┼──────────┼──────────────┼──────────┤
│ exhibit-01 │ Architectural Indigo Tailored Coat   │ COATS    │ specimen-01  │ 380 GSM* │
│ exhibit-02 │ Matka Silk Structured Tunic          │ TUNICS   │ specimen-03  │ 260 GSM* │
│ exhibit-03 │ Loom-Twill Sculpted Trouser & Vest   │ TROUSERS │ specimen-04  │ 410 GSM* │
│ exhibit-04 │ Handloom Indigo Mandarin Shirt       │ TUNICS   │ specimen-02  │ 180 GSM* │
│ exhibit-05 │ Navy Tweed Kimono Overcoat           │ COATS    │ specimen-01  │ 440 GSM* │
└────────────┴──────────────────────────────────────┴──────────┴──────────────┴──────────┘
*Note: All specifications, weights, and fiber claims represent unconfirmed working data.
```

### 4.2 Image Mapping Audit & Unresolved Matches
An empirical inspection of images mapped in `src/data/catalog.ts` against the garment definitions reveals significant unresolved mismatches. Stage 5.1 must acknowledge these discrepancies and **must not present these images as verified multi-angle representations**:

1. **Exhibit 01 (`exhibit-01`): Architectural Indigo Tailored Coat (COATS)**
   - *Primary (`indigo-slub-suit.png`):* Depicts a relaxed tailored suit/jacket, not an architectural mandarin coat. **Status: Unresolved working placeholder.**
   - *Detail (`navy-suit-detail.png`):* Depicts a notched suiting lapel and horn button fastening. **Status: Working placeholder.**
   - *Model (`earthy-editorial-portrait.png`):* Depicts a male model wearing `mandarin-collar-shirt.png` (the shirt from Exhibit 04!), NOT this tailored coat. **Status: Unresolved mismatch.** Must NOT be presented as this coat's confirmed model view.
2. **Exhibit 02 (`exhibit-02`): Matka Silk Structured Tunic (TUNICS)**
   - *Primary (`red-matka-silk-suit.png`):* Depicts a 3-piece tailored suit (jacket, vest, trousers), directly conflicting with the "Box Tunic" title and category. **Status: Unresolved silhouette conflict.**
   - *Detail (`crimson-silk-texture.png`):* Macro silk texture. **Status: Unconfirmed working placeholder.**
   - *Model (`textured-ivory-kurta.png`):* Model wearing an ivory kurta, directly clashing with a red/crimson madder tunic. **Status: Unresolved color and garment mismatch.** Must NOT be presented as Exhibit 02's model view.
3. **Exhibit 03 (`exhibit-03`): Loom-Twill Sculpted Trouser & Vest (TROUSERS)**
   - *Primary (`burgundy-tailored-suit.png`):* Depicts a full tailored suit in burgundy, NOT charcoal trousers and vest. **Status: Unresolved garment and color conflict.**
   - *Detail (`red-draped-fabric.png`):* Macro red textile drape from Act 03, NOT a trouser detail or iron-gall twill. **Status: Unresolved material mismatch.**
   - *Model:* None defined in `catalog.ts`.
4. **Exhibit 04 (`exhibit-04`): Handloom Indigo Mandarin Shirt (TUNICS)**
   - *Primary (`mandarin-collar-shirt.png`):* Depicts the handloom indigo shirt with upright collar. Supported as the working garment plate (featured in Act 04).
   - *Detail:* None defined in `catalog.ts`.
   - *Model (`indigo-woven-dress.png`):* Depicts a female model in an A-line indigo dress, NOT the mandarin shirt. **Status: Unresolved model mismatch.** Must NOT be presented as Exhibit 04's model view. *(Note: `earthy-editorial-portrait.png` actually depicts the mandarin shirt, but is mapped to Exhibit 01 in `catalog.ts`).*
5. **Exhibit 05 (`exhibit-05`): Navy Tweed Kimono Overcoat (COATS)**
   - *Primary (`navy-tweed-suit.png`):* Depicts a standard tailored suit, NOT an unlined kimono overcoat envelope. **Status: Unresolved silhouette conflict.**
   - *Detail (`navy-suit-detail.png`):* Reused suiting lapel macro from Exhibit 01. **Status: Working duplicate placeholder.**
   - *Model:* None defined in `catalog.ts`.

#### Stage 5.1 UI Presentation Directive for Media:
Because these mappings are working placeholders, the card UI in Stage 5.1 must:
- Badge images with `Working catalog image (unconfirmed)` matching `ProductDetailDrawer.tsx` (`<Badge variant="brand">Working catalog image</Badge>`).
- Either suppress mismatched model/detail tabs or clearly label them as unassociated working views.
- Never claim that multi-angle tabs represent confirmed multi-perspective captures of that specific garment.

### 4.3 Specimen Card Anatomy & Interaction States
Each exhibit card in Act 05 is structured as an editorial plaque:

```
┌─────────────────────────────────────────────────────────────────────────┐
│ [EXHIBIT 01 / 05]                     [ACC-2026-0108] · [CAT: COATS]    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│                    WORKING GARMENT VISUAL PLATE                         │
│                    (/assets/garments/indigo-slub-suit.png)              │
│                    [BADGE: WORKING CATALOG IMAGE]                       │
│                                                                         │
│  [● Primary View]   [○ Detail (Working)]   [○ Model (Unresolved)]       │
├─────────────────────────────────────────────────────────────────────────┤
│ ARCHITECTURAL INDIGO TAILORED COAT (DRAFT TITLE)                        │
│ Sculptural Mandarin Coat · Details awaiting Mittka confirmation         │
│                                                                         │
│ CRAFT TELEMETRY (AWAITING CONFIRMATION):                                │
│ • Cloth: Handspun Cotton · Indigo Immersion (Unconfirmed)               │
│ • Weave: Pit-Loom Heavy Twill (Unconfirmed)                             │
│ • Region: Nadia District Cluster (Unconfirmed)                          │
│ • Material Reference: [EXAMINE SPECIMEN 01 TEXTILE IN ACT 03 ↑]         │
│                                                                         │
│ SIZE SELECTION (UNCONFIRMED):                                           │
│ [ 38 ]   [ 40 ]   [ 42 ]   [ 44 (Custom Queue) ]                        │
│                                                                         │
│ COMMERCIAL STATUS:                                                      │
│ Price awaiting confirmation · Details awaiting Mittka confirmation      │
│                                                                         │
│ ACTIONS:                                                                │
│ [ INSPECT GARMENT DETAILS → ]       [ + ADD TO INQUIRY FOLIO ]          │
└─────────────────────────────────────────────────────────────────────────┘
```

1. **Size Selection:** Explicitly labeled as `SIZE OPTION (UNCONFIRMED):` following `ProductDetailDrawer.tsx`. Provides selectable size pills without claiming confirmed sizing availability.
2. **Textile Linkage:** Links to `#act-03` to inspect the corresponding textile specimen based on current draft IDs.
3. **Folio Addition:** Triggers `useBag().addItem(garment, selectedSize)`, updating the local bag state and providing brief tactile feedback.
4. **Inspection:** Opens `ProductDetailDrawer.tsx` for full drawer view.

### 4.4 Category Filtering
- Filter options: `ALL [05]`, `COATS [02]`, `TUNICS [02]`, `TROUSERS [01]`.
- Modifies visible array without DOM re-mounting or layout jumps.
- Clean typographic styling matching the brand tokens (`canvas-charcoal`, `bone-white`, `thread-ochre`).

### 4.5 Inquiry Folio Action Bar
- Docked/floating action bar at screen bottom:
  ```
  [ INQUIRY FOLIO (02) · STATUS: DETAILS AWAITING CONFIRMATION · REVIEW FOLIO → ]
  ```
- Clicking opens `ShoppingBagDrawer.tsx` directly.
- The interface maintains the terminology *"Inquiry Folio"* rather than *"Shopping Cart"*, preserving slow bespoke craft positioning.

---

## 5. State Architecture and Navigation Contracts

### 5.1 Component Hierarchy & Boundaries
```
src/views/cinematic/
├── Act05CollectionScene.tsx          <-- Master controller for Act 05
├── CollectionSpecimenCard.tsx        <-- Individual exhibit card
└── CollectionFolioBar.tsx            <-- Floating / docked inquiry folio telemetry
```

### 5.2 Minimum Required State
Stage 5.1 requires minimal React state without introducing external state management libraries:
```typescript
interface Act05State {
  selectedCategory: 'ALL' | 'COATS' | 'TUNICS' | 'TROUSERS';
  activeExhibitId: string | null;
  cardImageKeys: Record<string, 'primary' | 'detail' | 'model'>;
  cardSelectedSizes: Record<string, string>; // exhibitId -> selected unconfirmed size
}
```

### 5.3 State Persistence Contract
- **Persisted via `localStorage`:** Inquiry folio items persist under `STORAGE_KEY = 'mittika_folio_v1'` via existing `BagContext`. Persists across reloads and route switches.
- **Session/Ephemeral State:** Category filter selection and active exhibit states reset when navigating away from the page, preserving clean entry states.

---

## 6. Responsive Experience Strategy

| Viewport Tier | Width Range | Layout Strategy | Card Dimensions | Interaction Equivalents |
|---|---|---|---|---|
| **Large Desktop** | `1440px+` | Asymmetric 2-column staggered broadside. 80px side margins, 64px gutters. | Max width 580px per card. Images `aspect-[3/4]`. | Direct click on perspective chips, radio group size selection, keyboard focus rings. |
| **Desktop / Laptop** | `1024px – 1439px` | Balanced 2-column grid. 48px side margins, 40px gutters. | Max width 480px per card. | Direct click, visible focus states. |
| **Tablet** | `768px – 1023px` | Single-column centered or compact 2-column. 32px margins. | Full width capped at 540px. | Touch tap for angles and sizes. Ambient low-power video playback. |
| **Compact Mobile** | `320px – 480px` | Single-column vertical stream. 16px side margins (`px-4`). | 100% viewport width minus 32px. | Touch targets $\ge 44\text{px}$. Videos replaced with static posters. Sticky folio bar at bottom. |

### 6.1 Touch & Small-Screen Rules
- **No Hover Dependencies:** All actions (view switching, size selection, folio addition, drawer launch) are fully operable via direct tap.
- **No Coordinate Tapping:** No fine-grained image hotspot tapping.
- **Zero Horizontal Overflow:** Tested strictly down to 320px (`scrollWidth === clientWidth`).

---

## 7. Motion, Media, and Fallback Strategy

### 7.1 Existing Media Suite (No Additional Assets Assumed)
Act 05 relies strictly on verified assets already present in `public/assets/`:
- **Motion Hero Anchor (Phase 1):** `public/assets/videos/gallery-exploration-vista.mp4` (4.86 MB wide crane shot of multi-plinth gallery).
- **Static Photographic Fallback:** `public/assets/architecture/wide-gallery.png` / `wide-gallery.jpg`.

### 7.2 Choreography & GSAP ScrollTrigger Sequence
- **Phase 1 (Arrival Promenade):** Pinned container (`150vh` travel), scrubbed camera vista, title fade, and multi-plinth depth reveal.
- **Phase 2 (Collection Broadside):** Fluid, unpinned scrolling. Cards reveal via `ScrollTrigger.batch` using GPU-accelerated transforms (`opacity` and `translateY(30px) → translateY(0px)`).

### 7.3 Reduced-Motion Compliance (`prefers-reduced-motion: reduce`)
When active:
- ScrollTrigger pinning is completely bypassed (`pin: false`, `height: auto`).
- All card opacities default to `1`; transforms default to `0`.
- Videos are suppressed and replaced by static photography (`wide-gallery.png`).
- 100% of text, telemetry, sizing options, and inquiry actions remain accessible.

### 7.4 Media Failure Policy
Every `<video>` and `<img>` element includes an inline `onError` fallback handler. If video decoding stalls or assets fail, the UI silently switches to static image fallbacks without throwing console errors or causing layout shifts.

---

## 8. Content and Asset Integrity Matrix

### 8.1 Catalog Pricing Inconsistency Callout
A critical data inconsistency exists in `src/data/catalog.ts`:
- **Null Values & Unconfirmed Strings:** `price: null`, `pricing.valuation: null`, `formattedPrice: "Price awaiting confirmation"`, `status: "DETAILS AWAITING MITTKA CONFIRMATION"`.
- **Contradictory Flag:** `pricing.state: "CONFIRMED"`.
- **Directive for Stage 5.1:** Stage 5.1 implementation must **NOT** interpret `pricing.state === 'CONFIRMED'` as a license to display "Confirmed Price" or numerical figures. The UI must strictly prioritize the `price === null` state and render `"Price awaiting confirmation"` across all cards, drawers, and folio summaries until Mittka explicitly provides confirmed valuations.

### 8.2 Content Decision & Verification Table
Every product claim in Act 05 is formally categorized below. Nothing is claimed as verified unless explicit brand evidence exists:

| Data Field | Exhibit 01 | Exhibit 02 | Exhibit 03 | Exhibit 04 | Exhibit 05 | Verification Status |
|---|---|---|---|---|---|---|
| **Title & Silhouette** | Indigo Tailored Coat | Matka Silk Tunic | Trouser & Vest | Indigo Mandarin Shirt | Navy Tweed Kimono Overcoat | **UNCONFIRMED** (Draft repository data) |
| **Category** | COATS | TUNICS | TROUSERS | TUNICS | COATS | **UNCONFIRMED** (Draft repository data) |
| **Fiber & Weave** | 380 GSM Twill | 260 GSM Matka Silk | 410 GSM Desi Twill | 180 GSM Muslin | 440 GSM Tweed Twill | **AWAITING BRAND CONFIRMATION** |
| **Dye Process** | 14-Dip Indigo | Madder & Clay | Iron Gall Tannin | Single-Vat Indigo | Indigo & Clay Wash | **AWAITING BRAND CONFIRMATION** |
| **Artisan Collectives** | Debnath Collective | Sen Atelier Guild | Mukherjee Looms | Shantipur Collective | Debnath Collective | **UNCONFIRMED PLACEHOLDER DATA** |
| **Geographic Clusters** | Phulia, Nadia | Murshidabad Valley | Bishnupur Hub | Nadia District | Phulia, Nadia | **AWAITING BRAND CONFIRMATION** |
| **Available Sizes** | 38, 40, 42 (Q: 44) | 38, 40 (Q: 42, 44) | 30, 32, 34, 36 (Q: 38) | 38, 40, 42 (Q: 44) | 40, 42 (Q: 44) | **UNCONFIRMED WORKING OPTIONS** |
| **Pricing / Valuation** | `null` | `null` | `null` | `null` | `null` | **CONFIRMED NULL / AWAITING CONFIRMATION** |
| **Primary Image Match** | Relaxed Suit (Mismatch) | Suit vs Tunic (Conflict) | Suit vs Trouser (Conflict) | Mandarin Shirt (Supported) | Suit vs Overcoat (Conflict) | **UNRESOLVED WORKING PLACEHOLDERS** |
| **Detail Image Match** | Suit lapel detail | Silk texture macro | Red fabric drape | None | Duplicate lapel detail | **UNCONFIRMED WORKING PLACEHOLDERS** |
| **Model Image Match** | Shirt Model (Mismatch) | Ivory Kurta (Mismatch) | None | Dress Model (Mismatch) | None | **UNRESOLVED MISMATCHES** |

---

## 9. Implementation Plan & Technical Boundaries (Stage 5.1 Roadmap)

### 9.1 File Responsibilities
1. `src/views/cinematic/Act05CollectionScene.tsx`:
   - Controls Phase 1 pinned vista and Phase 2 unpinned broadside.
   - Manages category filtering state and size selection map.
   - Coordinates video playback and `IntersectionObserver` pause/resume.
2. `src/views/cinematic/CollectionSpecimenCard.tsx`:
   - Renders individual garment plaque with accession details and working telemetry.
   - Hosts view switcher, unconfirmed size selector, and `+ ADD TO INQUIRY FOLIO` button.
   - Enforces badging (`Working catalog image (unconfirmed)`).
3. `src/views/cinematic/CollectionFolioBar.tsx`:
   - Floating/docked telemetry bar showing item count from `useBag()`.
   - Triggers `ShoppingBagDrawer.tsx`.
4. `src/views/cinematic/CinematicPrototype.tsx` (Modifications):
   - Replace temporary Act 05 horizon section with `<Act05CollectionScene />`.
   - Wire anchor `#act-05`.
   - Adjust global progress telemetry to span all 5 acts (0% to 100%).

### 9.2 Dependencies and Open Pre-Implementation Decisions
1. **Decision on Mismatched Model Views:** Confirm whether Exhibit 01, 02, and 04 model views should be hidden entirely in Stage 5.1 or displayed with explicit unconfirmed disclaimers.
2. **Anchor Link Drift Mitigation:** Ensure programmatic scroll to `#act-05` accounts for preceding ScrollTrigger pin spacers by calling `ScrollTrigger.refresh()`.
3. **Video Decoding Resource Contention:** Strict `IntersectionObserver` policy to suspend Act 04 video decoding when Act 05 is active.

---

## 10. Testable Acceptance Criteria & Verification Matrix

### 10.1 Design & Functional Acceptance Criteria
1. **Exhibits Displayed:** Renders all 5 working catalog entries from `src/data/catalog.ts` badged with unconfirmed working catalog notices.
2. **Category Filtering:**
   - `ALL`: Displays 5 cards.
   - `COATS`: Displays Exhibit 01 and Exhibit 05.
   - `TUNICS`: Displays Exhibit 02 and Exhibit 04.
   - `TROUSERS`: Displays Exhibit 03.
3. **Inquiry Folio Integration:**
   - Clicking `+ ADD TO INQUIRY FOLIO` invokes `useBag().addItem(garment, size)`.
   - Item appears in `ShoppingBagDrawer` with selected size.
   - Item persists in `localStorage` under `mittika_folio_v1`.
4. **Pricing Presentation Integrity:**
   - Cards, drawer, and folio bar display `"Price awaiting confirmation"`.
   - Under no circumstances does the UI render `"Price Confirmed"` or mock figures based on `pricing.state === 'CONFIRMED'`.
5. **Cross-Act Navigation:**
   - Jump link to Act 04 smoothly scrolls to `#act-04`.
   - Replay link smoothly scrolls to `#act-01`.
   - Cross-act textile links navigate to `#act-03`.
6. **Direct Deep Link:** Loading `http://localhost:3000/?cinematic#act-05` scrolls directly to Act 05 without layout breakage or stuck pins.
7. **Empty Folio State:** Folio drawer displays unpopulated message without crashing if emptied.
8. **Reduced Motion:** If `prefers-reduced-motion` is active, container pinning is disabled, cards render immediately with full opacity, and video is replaced by static photography.

### 10.2 Runtime Verification Matrix (To Be Executed in Stage 5.1)
- **Viewport QA:** 320px, 375px, 390px, 768px, 1024px, 1440px.
- **Horizontal Overflow:** `document.documentElement.scrollWidth === document.documentElement.clientWidth` across all viewports.
- **Compilation:** Clean TypeScript check (`npx tsc --noEmit`) and successful build (`npm run build`).

---

*This revised blueprint provides a strictly grounded, evidence-based architectural specification for Stage 5.1 implementation.*
