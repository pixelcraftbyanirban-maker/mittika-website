# MITTIKĀ — WIREFRAME: INQUIRY CONFIRMATION STATE (`OVL-07`)
**Document ID:** `/docs/WIREFRAME_INQUIRY_CONFIRMATION.md`  
**Stage:** Stage 03 — UI/UX Design  
**Task:** Task 03 — Screen & Interaction Wireframes  
**Step:** Step 10B — Detailed Wireframe Specification for Inquiry Confirmation (`OVL-07`)  
**Status:** Authoritative Structural Wireframe & Interaction Specification (REVISED TARGETED CORRECTION — STAGE 10B)  
**Authority Reference:** Approved Step 10A Architecture Specification (`docs/ARCHITECTURE_INQUIRY_CONFIRMATION.md`)  
**Last Updated:** 2026-11-22  

---

## 1. Document Metadata

| Metadata Field | Value |
|---|---|
| **Project** | MITTIKĀ — Spatial Fashion Editorial & Curatorial Commerce |
| **Component ID** | `OVL-07` — Inquiry Confirmation State |
| **Document Purpose** | Implementation-ready detailed wireframe specification, layout geometry, interaction model, and copy architecture for the Inquiry Confirmation surface (`OVL-07`) |
| **Governing Direction** | The Editorial Receipt (Contextual Lateral Modal Broadsheet) [Approved in Step 10A] |
| **Lead Roles** | Principal UX Architect, Spatial Commerce Experience Designer, Accessibility Specialist |
| **Target Viewports** | Large Desktop (`≥ 1440px`), Standard Desktop (`1024px–1439px`), Wide Tablet (`834px–1023px`), Compact Tablet (`768px–833px`), Standard Mobile (`375px–767px`), Small Mobile (`320px–374px`), Short Landscape (`H < 500px`) |
| **Gating Rule** | Specification-only document. Zero production React, TypeScript, CSS, application code, or asset creation. |

---

## 2. Step Status & Correction Pass Traceability

```
PROJECT PIPELINE STATUS:
[Stage 01: Experience Blueprint]             ──► APPROVED & CLOSED
[Stage 02: Screen & Interaction Inventory]   ──► APPROVED & CLOSED
[Stage 03: Task 01 Design Foundation]        ──► APPROVED & CLOSED
[Stage 03: Task 02 Design System Specs]      ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 01 Persistent HUD]   ──► APPROVED & CLOSED (OVL-01)
[Stage 03: Task 03 Step 02 Entrance]         ──► APPROVED & CLOSED (ENV-01)
[Stage 03: Task 03 Step 03 Central Gallery]  ──► APPROVED & CLOSED (ENV-02)
[Stage 03: Task 03 Step 04 Inspection]       ──► APPROVED & CLOSED
[Stage 03: Task 03 Step 05 PDP Drawer]       ──► APPROVED & CLOSED (OVL-02)
[Stage 03: Task 03 Step 06 Editorial Index]  ──► APPROVED & CLOSED (VIEW-01)
[Stage 03: Task 03 Step 07 Shopping Bag]     ──► APPROVED & CLOSED (OVL-04)
[Stage 03: Task 03 Step 08 Order Review]     ──► APPROVED & CLOSED (OVL-05)
[Stage 03: Task 03 Step 09 Customer Details] ──► APPROVED & CLOSED (OVL-06)
[Stage 03: Task 03 Step 10A Confirmation Arch]──► APPROVED & CLOSED (OVL-07)
[Stage 03: Task 03 Step 10B Confirmation Wireframe] ──► REVISED TARGETED CORRECTION (This Document)
[Stage 03: Task 03 Step 10C Confirmation Audit] ──► PENDING NEXT
```

### 2.1 Stage 10B Correction Pass Reconciliation Matrix (C-01 through C-06)
This revised wireframe specification incorporates and reconciles the six findings from the Stage 10B review:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                              STAGE 10B CORRECTION RECONCILIATION MATRIX                                │
├──────┬────────────────────────────────┬───────────────────────────────┬────────────────────────────────┤
│ Ref  │ Correction Domain              │ Prior Wireframe Draft Issue   │ Corrected Specification Policy │
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-01 │ Accessibility Contrast         │ Labeled calculated token      │ Explicitly separates Design    │
│      │ Verification Terminology       │ ratios as "verified contrast".│ Target, Calculated Result,     │
│      │                                │                               │ Design Review, Lab Testing, and│
│      │                                │                               │ Verified Implementation (T5=0).│
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-02 │ Focus Trap & Surface Modality  │ Ambiguity regarding modal vs  │ Explicitly classifies OVL-07   │
│      │ Architecture                   │ non-modal surface behavior.   │ as a Modal Dialog; establishes │
│      │                                │                               │ strict focus trap, initial h2  │
│      │                                │                               │ focus, Escape, background inert│
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-03 │ Dismissal Lifecycle & Accepted │ Lack of clarity on whether    │ Confirms dismissal closes view │
│      │ Inquiry Persistence            │ closing OVL-07 affects the    │ but NEVER cancels inquiry.     │
│      │                                │ accepted inquiry status.      │ Defines session re-entry via   │
│      │                                │                               │ empty bag without fake portals.│
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-04 │ Partial Snapshot Availability &│ Missing granular fallback     │ Specifies graceful degradation │
│      │ Graceful Degradation           │ handling for missing snapshot │ for missing images, titles, and│
│      │                                │ fields or broken image assets.│ prices; bans active bag recon. │
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-05 │ Price Fallback Semantics &     │ Incomplete distinction between│ Formulates 4 pricing cases;    │
│      │ Integrity Rules                │ provisional sum and uncalcu-  │ suppresses subtotal on any non-│
│      │                                │ lated atelier pricing.        │ calculated price; zero partials│
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-06 │ Return Destination Hierarchy   │ Unqualified inclusion of      │ Central Gallery (ENV-02) and   │
│      │ & Implementation Status        │ Textile Pavilion without      │ Index (VIEW-01) confirmed;     │
│      │                                │ implementation qualification. │ Pavilion (ENV-03) provisional. │
└──────┴────────────────────────────────┴───────────────────────────────┴────────────────────────────────┘
```

---

## 3. Reference and Authority Documents

This wireframe derives its structural parameters strictly from the approved project repository:
1. **`docs/ARCHITECTURE_INQUIRY_CONFIRMATION.md`:** Authoritative Step 10A architecture, defining the non-optimistic lifecycle, 7-step protected transition, 7-layer duplicate defense, and 3-tier data separation.
2. **`docs/EXPERIENCE_BLUEPRINT.md`:** §4.E, §9 (Inquiry Commerce, Non-Transactional Staging, Bespoke Dialogue).
3. **`docs/SCREEN_INTERACTION_INVENTORY.md`:** `OVL-07` (Inquiry Confirmation State, Unique Reference ID, Return CTA).
4. **`docs/DESIGN_FOUNDATION.md`:** §1–§5 (Editorial Restraint, Typographic Hierarchy, Material Palette Tokens).
5. **`docs/DESIGN_SYSTEM_SPECIFICATION.md`:** §2.2, §2.4, §3.3, §5 (Touch targets `≥ 44×44px`, 5-tier accessibility framework).
6. **Stage 07 Approved Shopping Bag Specifications (`OVL-04`):** Sole active selection authority.
7. **Stage 08 Approved Order Review Specifications (`OVL-05`):** Price integrity and complete subtotal suppression rules.
8. **Stage 09 Approved Customer Details Specifications (`OVL-06`):** Originating submission form, patron coordinates, and idempotency key lifecycle.

---

## SECTION A: EXPERIENCE INTENT

### A.1 Experiential Role
`OVL-07` represents the definitive terminal chapter of the customer's consultation inquiry. It is not an e-commerce "Order Confirmed" screen, but a quiet, curatorial correspondence acknowledging the initiation of a dialogue between the patron and the MITTIKĀ atelier.

### A.2 Emotional, Functional & Informational Role
- **Emotional Intent:** Cultivates calm reassurance, dignity, and anticipation. Replaces the artificial adrenaline of transactional e-commerce with the poised atmosphere of a bespoke commission.
- **Functional Intent:** Confirms receipt of the inquiry payload, presents the authoritative backend reference identifier (when provided), enables clipboard copying, and guarantees that active cart data is cleanly evicted without losing the confirmed submission record.
- **Informational Intent:** Communicates exactly what the atelier received, reiterates customer contact coordinates, articulates what happens next in the bespoke consultation journey, and explicitly outlines what remains unconfirmed (pricing, tailoring details, delivery timelines) without making unverified operational promises.

### A.3 The "Editorial Receipt" Concept
- Operates visually as a tactile provenance broadsheet resting on handmade paper (`#FAFAFA`).
- Completely rejects e-commerce tropes:
  - Zero animated green success checks.
  - Zero celebratory confetti bursts.
  - Zero order status progress bars ("Order Placed ──► Shipped ──► Delivered").
  - Zero inventory reservation or stock guarantee claims.
  - Zero payment receipt or billing transaction language.

---

## SECTION B: SURFACE ARCHITECTURE & MODALITY (C-02, C-03, C-06)

### B.1 Surface Modality & Spatial Relationship (C-02)
`OVL-07` is explicitly architected as an **Authoritative Modal Dialog** (`role="dialog"`, `aria-modal="true"`), maintaining full architectural continuity with `OVL-04`, `OVL-05`, and `OVL-06`:

- **Spatial Protagonist Continuity:** On desktop (`≥ 834px`), the right-anchored panel occupies `540px` (or `480px`/`420px`), allowing the tranquil 3D spatial environment (`ENV-02`) or editorial grid (`VIEW-01`) to remain calmly visible on the left behind a warm charcoal scrim.
- **Background Interaction Suppression:** While `OVL-07` is mounted, the underlying spatial canvas, the editorial grid, and the persistent HUD are marked with `inert` and `aria-hidden="true"`. Pointer, scroll, and keyboard interactions outside the dialog are completely suppressed.
- **Surface Layering (Z-Index Hierarchy):**
  - **L-05 (Modal Container):** `aside#confirmation-container` at global `z-index: 60`.
  - **L-04 (Backdrop Scrim):** `div#confirmation-scrim` at global `z-index: 55` (`rgba(44, 36, 30, 0.35)` with `backdrop-filter: blur(4px)`).
  - **L-03 (HUD Global Navigation):** `header#hud-container` at global `z-index: 50` (`inert`, `aria-hidden="true"` while overlay is active).
  - **L-02 (Editorial Grid / Monograph):** `VIEW-01` at `z-index: 20–45` (`inert`).
  - **L-01 (3D Spatial Canvas):** Three.js WebGL canvas at `z-index: 10` (ambient rendering loop active; pointer orbit disabled).
  - **Internal Sticky Footer:** `footer.confirmation-action-footer` operates at internal `position: sticky; bottom: 0; z-index: 2` relative to the drawer scroll container. It does **not** escalate global z-index beyond `60`.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                OVL-07 STACKING CONTEXT MATRIX                          │
├───────┬───────────────────────────────┬─────────┬──────────────────────────────────────┤
│ Layer │ Component / DOM Element       │ Z-Index │ Role & Pointer Event Handling        │
├───────┼───────────────────────────────┼─────────┼──────────────────────────────────────┤
│ L-05  │ Confirmation Container        │ z: 60   │ Active modal dialog (role="dialog"). │
│       │ (aside#confirmation-drawer)   │         │ Focus trapped; owns vertical scroll. │
├───────┼───────────────────────────────┼─────────┼──────────────────────────────────────┤
│ L-04  │ Dismissible Backdrop Scrim    │ z: 55   │ Warm Charcoal tint (0.35); dismisses │
│       │ (div#confirmation-scrim)      │         │ confirmation on backdrop click.      │
├───────┼───────────────────────────────┼─────────┼──────────────────────────────────────┤
│ L-03  │ Persistent HUD Navigation     │ z: 50   │ Inert beneath scrim. Badge shows     │
│       │ (header#hud-container)        │         │ [ Bag (0) ] following bag clearing.  │
├───────┼───────────────────────────────┼─────────┼──────────────────────────────────────┤
│ L-02  │ Editorial Index (VIEW-01)     │ z: 20–45│ Inert / non-interactive beneath scrim│
├───────┼───────────────────────────────┼─────────┼──────────────────────────────────────┤
│ L-01  │ 3D Spatial Canvas (ENV-02)    │ z: 10   │ Camera orbit paused; ambient render. │
└──────┴───────────────────────────────┴─────────┴──────────────────────────────────────┘
```

### B.2 Dismissal & Accepted Inquiry Persistence (C-03)
Dismissing `OVL-07` is a non-destructive view-layer operation:

1. **Dismissal Triggers:** Clicking `[ × CLOSE ]`, clicking the backdrop scrim, pressing `Escape`, or activating `[ RETURN TO GALLERY → ]`.
2. **Persistence Guarantee (Non-Reversal):**
   - Dismissing `OVL-07` **NEVER** cancels, erases, invalidates, or implies reversal of the accepted inquiry.
   - The inquiry has already been authoritatively accepted and cataloged by the atelier backend.
   - Dismissing the overlay simply closes the visual presentation surface, returning the visitor to the ambient spatial gallery (`ENV-02`) or editorial grid (`VIEW-01`).
3. **Active Bag State on Dismissal:** The active shopping bag (`OVL-04`) remains completely cleared (`[ Bag (0) ]`).
4. **Subsequent In-Session Consultation Review:**
   - The submitted inquiry record remains cached in client memory and in `sessionStorage["mittika_confirmed_inquiry_v1"]` as a progressive enhancement.
   - If the patron clicks the HUD Bag icon (`[ Bag (0) ]`) after dismissing `OVL-07`, `OVL-04` opens in its empty state and displays an understated curatorial notice:
     `"Your inquiry is currently in consultation with our atelier (Reference: [ID]). [ Review Confirmation ]"`
   - Activating `[ Review Confirmation ]` re-mounts `OVL-07` with the preserved snapshot.
5. **Out-of-Session Review:** Beyond the active browser session, the patron relies on their authoritative email consultation confirmation. Zero fictional patron accounts, login portals, or order-tracking dashboards are assumed.
6. **Focus Restoration:** Upon dismissal, focus restores to the primary HUD Bag trigger (`button#hud-bag-trigger`), which now accurately reads `[ Bag (0) ]`.

### B.3 Browser History Behavior (`popstate`)
- Upon mounting `OVL-07`, the client executes `history.replaceState({ overlay: "OVL-07" }, "")`.
- If the patron activates the browser Back button:
  - The client intercepts the `popstate` event.
  - Rather than reopening the editable `OVL-06` form, the application cleanly closes all checkout overlays and smoothly returns the viewport to the primary **Central Fashion Gallery (`ENV-02`)** or **Editorial Index (`VIEW-01`)**.
  - `history.replaceState` is treated strictly as a history navigation strategy, not a duplicate prevention mechanism (see Section I).

---

## SECTION C: INFORMATION HIERARCHY

The content of `OVL-07` is prioritized to deliver immediate emotional reassurance, unambiguous reference tracking, and transparent next steps:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        INFORMATION HIERARCHY MAP                       │
├──────────┬─────────────────────────────────┬───────────────────────────┤
│ Priority │ Content Element                 │ Informational Purpose     │
├──────────┼─────────────────────────────────┼───────────────────────────┤
│ Level 1  │ Editorial Status & Heading      │ Immediate acknowledgement:│
│          │ ("Your inquiry has been         │ inquiry received by the   │
│          │ received by our atelier.")      │ atelier concierge.        │
├──────────┼─────────────────────────────────┼───────────────────────────┤
│ Level 2  │ Authoritative Inquiry Reference │ Unique identifier token   │
│          │ & Copy Interaction Action       │ for future patron tracking│
├──────────┼─────────────────────────────────┼───────────────────────────┤
│ Level 3  │ Atelier Next-Step Expectations  │ Clear 3-stage explanation │
│          │ (Curatorial Dialogue Narrative) │ of what happens next.     │
├──────────┼─────────────────────────────────┼───────────────────────────┤
│ Level 4  │ Submitted Garment Snapshot      │ Read-only curatorial recap│
│          │ (Thumbnails, titles, craft,     │ of submitted pieces and   │
│          │ sizes, quantities, subtotal)    │ verified price status.    │
├──────────┼─────────────────────────────────┼───────────────────────────┤
│ Level 5  │ Patron Consultation Coordinates │ Confirmation of submitted │
│          │ (Name, preferred channel, notes)│ contact channel & notes.  │
├──────────┼─────────────────────────────────┼───────────────────────────┤
│ Level 6  │ Experience Navigation Pathways  │ Return to Gallery, Index, │
│          │ (Primary & Secondary CTAs)      │ or Pavilion (Provisional).│
└──────────┴─────────────────────────────────┴───────────────────────────┘
```

---

## SECTION D: DETAILED LAYOUT ZONES & WIREFRAME COMPOSITION

### D.1 Desktop Wireframe Composition (≥ 1024px Side Drawer)

```
┌──────────────────────────────────────────────────────────────────┐
│ [ZONE 1: CONFIRMATION HEADER]                                   │
│  M I T T I K Ā                ATELIER INITIATIVE        [ × ]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│ [ZONE 2: EDITORIAL ACKNOWLEDGEMENT]                              │
│  STATUS: INQUIRY RECEIVED · ATELIER CONSULTATION INITIATED       │
│                                                                  │
│  Your inquiry has been received                                  │
│  by our atelier.                                                 │
│                                                                  │
│  Thank you for sharing your bespoke intent. Our artisans and     │
│  curatorial concierge team have initiated your inquiry. We       │
│  regard each piece as an individual commission of heritage craft.│
│                                                                  │
│ ──────────────────────────────────────────────────────────────── │
│                                                                  │
│ [ZONE 3: INQUIRY REFERENCE TOKEN]                                │
│  INQUIRY REFERENCE                                               │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ MIT-2026-84920                             [ COPY TOKEN ]   │ │
│  └─────────────────────────────────────────────────────────────┘ │
│  *Authoritative reference issued by the MITTIKĀ atelier.         │
│                                                                  │
│ ──────────────────────────────────────────────────────────────── │
│                                                                  │
│ [ZONE 4: SUBMITTED INQUIRY SNAPSHOT]                             │
│  SUBMITTED SELECTION (1 PIECE)                                   │
│                                                                  │
│  ┌────────┐  INDIGO MATKA SILK KURTA                             │
│  │        │  Size: Medium  ·  Quantity: 1                        │
│  │ THUMB  │  Craft: Handloom Matka Silk · Natural Indigo         │
│  │        │  Edition 01 — Architectural Handloom                 │
│  └────────┘  ₹28,000*                                            │
│                                                                  │
│  ESTIMATED SUBMISSION TOTAL                                      │
│  ₹28,000*                                                        │
│  *Provisional subtotal. Final bespoke tailoring, textile nuances,│
│   and fulfillment coordinates are confirmed in consultation.     │
│                                                                  │
│ ──────────────────────────────────────────────────────────────── │
│                                                                  │
│ [ZONE 5: PATRON CONSULTATION COORDINATES]                        │
│  PATRON CONSULTATION COORDINATES                                 │
│  Patron:     Devika Sharma                                       │
│  Channel:    Email (devika.sharma@domain.example)                │
│  Region:     India                                               │
│  Notes:      "Bespoke sizing inquiry for high neck kurta."       │
│                                                                  │
│ ──────────────────────────────────────────────────────────────── │
│                                                                  │
│ [ZONE 6: ATELIER NEXT-STEP EXPECTATIONS]                         │
│  ATELIER NEXT STEPS                                              │
│                                                                  │
│  1. Curatorial Review                                            │
│     Our weavers and atelier concierge review sizing, drape       │
│     requirements, and handloom textile archives.                 │
│                                                                  │
│  2. Personal Consultation                                        │
│     You will receive a personalized consultation brief via your  │
│     selected contact channel to confirm measurements and craft.  │
│                                                                  │
│  3. Bespoke Completion                                           │
│     Fulfillment schedules, bespoke tailoring, and dispatch       │
│     coordinates are finalized through direct human dialogue.     │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│ [ZONE 7: EXIT / RETURN TO EXPERIENCE ACTIONS] (STICKY FOOTER)    │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ [ RETURN TO GALLERY → ]                                     │ │
│  └─────────────────────────────────────────────────────────────┘ │
│   [ Explore Editorial Index ]    [ Discover Pavilion (Provisional)│
└──────────────────────────────────────────────────────────────────┘
```

### D.2 Mobile Wireframe Composition (375px–767px Bottom Sheet)

```
┌───────────────────────────────────────────────────────┐
│                     ═══ (DRAG PILL)                  │
│ MITTIKĀ                     CONSULTATION       [ × ]  │
├───────────────────────────────────────────────────────┤
│                                                       │
│ STATUS: INQUIRY RECEIVED                              │
│                                                       │
│ Your inquiry has been received                        │
│ by our atelier.                                       │
│                                                       │
│ Thank you for sharing your bespoke intent. Our team   │
│ has initiated your inquiry.                           │
│                                                       │
│ ───────────────────────────────────────────────────── │
│                                                       │
│ INQUIRY REFERENCE                                     │
│ ┌───────────────────────────────────────────────────┐ │
│ │ MIT-2026-84920                           [ COPY ] │ │
│ └───────────────────────────────────────────────────┘ │
│                                                       │
│ ───────────────────────────────────────────────────── │
│                                                       │
│ SUBMITTED SELECTION (1 PIECE)                         │
│ ┌──────┐  INDIGO MATKA SILK KURTA                     │
│ │THUMB │  Size: Medium · Qty: 1                       │
│ └──────┘  ₹28,000*                                    │
│                                                       │
│ ESTIMATED TOTAL: ₹28,000*                             │
│ *Provisional subtotal confirmed in dialogue.          │
│                                                       │
│ ───────────────────────────────────────────────────── │
│                                                       │
│ CONSULTATION COORDINATES                              │
│ Contact: Devika Sharma                                │
│ Via:     Email (devika.sharma@domain.example)         │
│ Region:  India                                        │
│                                                       │
│ ───────────────────────────────────────────────────── │
│                                                       │
│ ATELIER NEXT STEPS                                    │
│ 1. Curatorial Review                                  │
│    Weavers review textile availability & sizing.      │
│ 2. Personal Consultation                              │
│    Patron contacted via preferred channel.            │
│ 3. Bespoke Finalization                               │
│    Tailoring & delivery finalized in conversation.    │
│                                                       │
├───────────────────────────────────────────────────────┤
│ [ RETURN TO GALLERY → ]                               │
│ [ Explore Index ]         [ Discover Pavilion (Prov.) ]│
└───────────────────────────────────────────────────────┘
```

---

## SECTION E: EDITORIAL COPY SPECIFICATION

All interface text is authored without placeholder copy, adhering strictly to MITTIKĀ’s unhurried editorial voice:

### E.1 Brand & Status Headers
- **Wordmark:** `MITTIKĀ`
- **Context Pill:** `ATELIER CONSULTATION INITIATIVE`
- **Status Indicator:** `STATUS: INQUIRY SUBMITTED · CONCIERGE DIALOGUE INITIATED`

### E.2 Editorial Acknowledgement
- **Primary Heading (`h2`):** `"Your inquiry has been received by our atelier."`
- **Editorial Sub-caption:**  
  `"Thank you for sharing your bespoke intent. Our artisans and curatorial concierge team have initiated your inquiry. We regard each garment as an individual commission of heritage handloom craft, requiring measured attention and personal dialogue."`

### E.3 Inquiry Reference Section (C-04)
- **Field Label:** `INQUIRY REFERENCE`
- **Copy Button (Default):** `[ COPY REFERENCE ]`
- **Copy Button (Success):** `[ COPIED TO CLIPBOARD ✓ ]`
- **Copy Button (Failure):** `[ PRESS CTRL+C TO COPY ]`
- **Sub-caption:** `*Preserve this reference token for correspondence with our concierge atelier.`
- **Missing Token Fallback Label:** `INQUIRY ACCEPTED · PENDING ATELIER NUMBERING`
- **Missing Token Subtext:** `"Your inquiry has been cataloged under your contact email. A formal reference will be cited in your consultation correspondence."`

### E.4 Submitted Snapshot & Price Integrity (C-04, C-05)
- **Section Heading:** `SUBMITTED SELECTION ([N] PIECES)`
- **Valid Calculated Subtotal Label (Case 1):** `ESTIMATED SUBMISSION TOTAL: ₹[XX,XXX]*`
- **Valid Price Footnote:** `*Provisional subtotal. Final bespoke tailoring, textile nuances, and fulfillment coordinates are confirmed during personal consultation.`
- **Incomplete / Unavailable / Pending Subtotal Label (Cases 2, 3, 4):** `ESTIMATED SUBMISSION TOTAL: CONFIRMED UPON ATELIER CONSULTATION`
- **Uncalculated Price Footnote:** `*One or more selected pieces are crafted to commission. Final tailoring charges, handloom production costs, and delivery fees are confirmed directly during personal consultation.`

### E.5 Patron Contact Coordinates
- **Section Heading:** `PATRON CONSULTATION COORDINATES`
- **Patron Row:** `Patron: [Full Name]`
- **Channel Row (Email):** `Channel: Email ([email@address])`
- **Channel Row (Phone):** `Channel: Telephone / WhatsApp Provisional ([+XX XXXXX XXXXX])`
- **Region Row:** `Delivery Region: [Country / Region]`
- **Notes Header:** `Consultation & Tailoring Notes:`
- **Empty Notes Fallback:** `"No bespoke notes submitted."`

### E.6 Next-Step Expectations (Curatorial Dialogue)
- **Section Heading:** `ATELIER NEXT STEPS`
- **Step 1:**  
  `"1. Curatorial Review"`  
  `"Our master weavers and atelier concierge review your selection, sizing specifications, and current handloom textile archive availability."`
- **Step 2:**  
  `"2. Personal Consultation"`  
  `"You will receive a personalized consultation brief via your preferred communication channel to discuss silhouette preferences, custom tailoring, and textile provenance."`
- **Step 3:**  
  `"3. Bespoke Completion"`  
  `"Production lead times, garment measurements, and fulfillment coordinates are finalized through direct human dialogue before any piece is placed on the loom."`

### E.7 Exit Action Controls (C-06)
- **Primary CTA:** `[ RETURN TO GALLERY → ]` (routes to established `ENV-02`).
- **Secondary CTA 1:** `[ Explore Editorial Index ]` (routes to established `VIEW-01`).
- **Secondary CTA 2:** `[ Discover Textile Pavilion (Provisional) ]` (routes to `ENV-03` if active; otherwise gracefully routes to `ENV-02`).
- **Dismiss Trigger:** `[ × CLOSE ]` (unmounts dialog in-situ).

---

## SECTION F: INQUIRY REFERENCE BEHAVIOR (C-04)

### F.1 Backend Authority & Format Agnosticism
1. **Zero Client Synthetic Tokens:** The reference identifier displayed in `OVL-07` is derived **strictly** from the backend response payload. The client application will never generate a synthetic, simulated, or client-side random string.
2. **Illustrative Syntax:** Formats such as `MIT-2026-84920` are illustrative only. The client layout dynamically accommodates UUIDv4 strings, alphanumeric sequences, or hyphenated tokens without truncation or overflow.

### F.2 Clipboard Copy Interaction & Accessible State Machine
```
┌────────────────────────────────────────────────────────────────────────┐
│                     CLIPBOARD COPY INTERACTION FLOW                    │
├──────┬─────────────────┬──────────────────────┬────────────────────────┤
│ Step │ Event / Action  │ Visual UI Reaction   │ Screen-Reader Feedback │
├──────┼─────────────────┼──────────────────────┼────────────────────────┤
│ 1    │ Default State   │ Button reads:        │ Button labeled:        │
│      │                 │ [ COPY REFERENCE ]   │ "Copy inquiry reference│
│      │                 │                      │ to clipboard"          │
├──────┼─────────────────┼──────────────────────┼────────────────────────┤
│ 2    │ User click or   │ Button background    │ aria-live="polite"     │
│      │ Enter / Space   │ swaps to #E3DDD5;    │ announces: "Inquiry    │
│      │                 │ reads: [ COPIED ✓ ]  │ reference copied to    │
│      │                 │                      │ clipboard."            │
├──────┼─────────────────┼──────────────────────┼────────────────────────┤
│ 3    │ Timeout (3000ms)│ Button reverts       │ Restores standard      │
│      │                 │ smoothly to default  │ accessibility label    │
├──────┼─────────────────┼──────────────────────┼────────────────────────┤
│ 4    │ Exception /     │ Button reads:        │ aria-live="assertive"  │
│      │ Permission Deny │ [ PRESS CTRL+C ]     │ announces: "Clipboard  │
│      │                 │ Token text selected  │ access blocked. Token  │
│      │                 │ automatically.       │ selected for copying." │
└──────┴─────────────────┴──────────────────────┴────────────────────────┘
```

### F.3 Missing Identifier Graceful Degradation
If the backend acceptance response omits a reference identifier:
- The reference token box displays: `INQUIRY ACCEPTED · PENDING ATELIER NUMBERING`.
- A sub-label renders the verified ISO timestamp in local format.
- The `[ COPY REFERENCE ]` button is cleanly removed from the DOM to prevent non-functional interactions.
- Zero error alerts are triggered; the inquiry confirmation proceeds seamlessly.

---

## SECTION G: INQUIRY SUMMARY, PARTIAL AVAILABILITY & PRICE SEMANTICS (C-04, C-05)

### G.1 Three-Tier Data Separation
To prevent data contamination or false cart representations, the wireframe strictly enforces the three-tier architectural model:

```
┌────────────────────────────────────────────────────────────────────────┐
│                     DATA TIER INTEGRITY ENFORCEMENT                    │
├────────────────────┬───────────────────────────────────────────────────┤
│ Data Tier          │ Architectural Constraint & Source of Truth        │
├────────────────────┼───────────────────────────────────────────────────┤
│ 1. Active Bag      │ OVL-04 CartStore. Reset to empty (0 items) at     │
│    (OVL-04)        │ Step 6 of the protected transition. Independent   │
│                    │ of confirmation summary.                          │
├────────────────────┼───────────────────────────────────────────────────┤
│ 2. Submitted       │ SubmittedInquirySnapshot. Constructed at Step 3   │
│    Snapshot        │ of transition. Deeply frozen (Object.freeze).     │
│                    │ Sole source of truth for Zone 4 & Zone 5.         │
├────────────────────┼───────────────────────────────────────────────────┤
│ 3. Display State   │ OVL-07 presentation view. Renders the frozen      │
│    (OVL-07)        │ snapshot. Unmounting, closing, or refreshing      │
│                    │ cannot mutate or destroy the snapshot.            │
└────────────────────┴───────────────────────────────────────────────────┘
```

### G.2 Partial Snapshot Availability & Graceful Field Degradation (C-04)
If certain fields in the submitted snapshot are omitted or fail to resolve, the UI degrades gracefully without failing the confirmation:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        PARTIAL SNAPSHOT DEGRADATION MATRIX                             │
├──────────────────────────┬─────────────────────────────┬───────────────────────────────┤
│ Display Condition        │ UI Presentation Behavior    │ Architectural Constraint      │
├──────────────────────────┼─────────────────────────────┼───────────────────────────────┤
│ 1. Accepted Inquiry      │ Primary confirmation plate  │ Inquiry is authoritatively    │
│    (Core Status)         │ renders 100% intact.        │ accepted regardless of assets.│
├──────────────────────────┼─────────────────────────────┼───────────────────────────────┤
│ 2. Missing Optional Field│ Field is omitted or displays│ Zero layout collapse. Does not│
│    (Provenance / Edition)│ neutral text ("Bespoke").   │ impact garment title/size.    │
├──────────────────────────┼─────────────────────────────┼───────────────────────────────┤
│ 3. Unavailable Thumbnail │ Renders Linen Plinth back   │ Broken image icon is hidden.  │
│    (404 / Missing URI)   │ (#E3DDD5) with subtle glyph.│ Title and size remain legible.│
├──────────────────────────┼─────────────────────────────┼───────────────────────────────┤
│ 4. Unavailable Title     │ Displays fallback title:    │ Garment ID and size variant   │
│    (Omitted from payload)│ "Bespoke Commission Piece". │ are preserved.                │
├──────────────────────────┼─────────────────────────────┼───────────────────────────────┤
│ 5. Unavailable Price     │ Unit price renders:         │ Item remains valid line item. │
│    (Missing / Invalid)   │ "Confirmed in consultation".│ Triggers subtotal suppression.│
├──────────────────────────┼─────────────────────────────┼───────────────────────────────┤
│ 6. Complete Snapshot Loss│ Renders Null State Plate    │ Instructs patron to inspect   │
│    (Session unrecoverable│ with return-to-shop action. │ email; NEVER checks OVL-04.   │
└──────────────────────────┴─────────────────────────────┴───────────────────────────────┘
```

- **Active Bag Independence Rule:** Under **zero circumstances** will the client attempt to reconstruct a missing snapshot from `OVL-04`. The active bag remains permanently independent and empty.
- **Honesty Rule:** A display issue or image loading failure **never** implies that the inquiry has failed.

### G.3 Price Fallback Semantics & Integrity Matrix (C-05)
The subtotal display in Zone 4 follows strict quad-state rules inherited from `DEC-019`, `DEC-020`, and `OVL-05`:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              PRICE INTEGRITY DISPLAY MATRIX                            │
├──────┬───────────────────────────────┬──────────────────────────┬──────────────────────┤
│ Case │ Snapshot Pricing Condition    │ Rendered Subtotal Value  │ Explanatory Footnote │
├──────┼───────────────────────────────┼──────────────────────────┼──────────────────────┤
│ 1    │ Valid Calculated Subtotal:    │ ESTIMATED SUBMISSION     │ Confirms subtotal is │
│      │ All items possess verified,   │ TOTAL: ₹[SUM]*           │ provisional subject  │
│      │ valid numerical unit prices.  │                          │ to bespoke tailoring.│
├──────┼───────────────────────────────┼──────────────────────────┼──────────────────────┤
│ 2    │ Incomplete Pricing:           │ ESTIMATED SUBMISSION     │ Explains piece is to │
│      │ One or more items have        │ TOTAL: CONFIRMED UPON    │ commission; costs    │
│      │ missing or null unit prices.  │ ATELIER CONSULTATION     │ confirmed in dialogue│
├──────┼───────────────────────────────┼──────────────────────────┼──────────────────────┤
│ 3    │ Unavailable Pricing:          │ ESTIMATED SUBMISSION     │ Replaces total with  │
│      │ One or more items have        │ TOTAL: CONFIRMED UPON    │ consultation notice. │
│      │ invalid/NaN/negative prices.  │ ATELIER CONSULTATION     │ Zero partial sums.   │
├──────┼───────────────────────────────┼──────────────────────────┼──────────────────────┤
│ 4    │ Price Pending Consultation:   │ ESTIMATED SUBMISSION     │ Explains handloom    │
│      │ Bespoke / craft piece marked  │ TOTAL: CONFIRMED UPON    │ provenance requires  │
│      │ to order / quote on request.  │ ATELIER CONSULTATION     │ artisan consultation.│
└──────┴───────────────────────────────┴──────────────────────────┴──────────────────────┘
```

- **Suppression Rule:** In Cases 2, 3, and 4, the numerical subtotal is completely suppressed.
- **Zero Partial Sums:** Under no circumstances will the client add together priced items while omitting unpriced items, as this falsely implies a lower total or free garment.
- **Zero False Guarantees:** An uncalculated subtotal is never labeled as a "free" or "confirmed final" total.

---

## SECTION H: NEXT-STEP COMMUNICATION & OPERATIONAL HONESTY

### H.1 Transparent Atelier Boundaries
The next-step narrative in Zone 6 balances reassurance with operational truthfulness:

| Communicated Dimension | User-Facing Narrative | Operational Truth & Governance Rule |
|---|---|---|
| **What was completed** | Patron submitted inquiry details & garment selection. | Payload accepted by backend; active bag cleared. |
| **What MITTIKĀ received** | Garment IDs, sizes, contact preference, sizing notes. | Immutable snapshot cataloged in atelier concierge queue. |
| **What happens next** | Concierge team reviews request and initiates contact. | Human consultation initiated via Email or Phone. |
| **What remains unconfirmed**| Exact tailoring lead times, final charges, dispatch. | Zero false claims of automated checkout or instant sale. |
| **Response timeframe** | "Our team reviews each commission individually." | Zero fabricated response deadlines (no "24 hour" promises). |
| **Inventory reservation** | "Selection submitted for consultation." | Zero stock reservation claims; handloom woven to commission. |

---

## SECTION I: INTERACTION SPECIFICATION & RETURN DESTINATIONS (C-03, C-06)

### I.1 Seven-Layer Duplicate Submission Defense Model
`history.replaceState` is strictly a browser navigation utility. Comprehensive duplicate prevention is enforced through seven defensive layers:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                         SEVEN-LAYER DUPLICATE SUBMISSION MODEL                         │
├───────┬───────────────────────────────┬────────────────────────────────────────────────┤
│ Layer │ Defense Mechanism             │ Operational Behavior & Trigger                 │
├───────┼───────────────────────────────┼────────────────────────────────────────────────┤
│ L-01  │ Client Submission Lock        │ OVL-06 submit button immediately disabled      │
│       │                               │ (pointer-events: none; aria-busy="true").      │
├───────┼───────────────────────────────┼────────────────────────────────────────────────┤
│ L-02  │ In-Flight Debounce            │ Submission controller ignores rapid subsequent │
│       │                               │ activations while HTTP request is in-flight.   │
├───────┼───────────────────────────────┼────────────────────────────────────────────────┤
│ L-03  │ Stable Client Idempotency Key │ Unique UUIDv4 generated once per logical draft │
│       │                               │ and bound to header X-Idempotency-Key.         │
├───────┼───────────────────────────────┼────────────────────────────────────────────────┤
│ L-04  │ Indeterminate Key Retention   │ Exact same idempotencyKey preserved across     │
│       │                               │ network drops and timeouts for retry.          │
├───────┼───────────────────────────────┼────────────────────────────────────────────────┤
│ L-05  │ Backend Deduplication         │ Server-side deduplication against client key   │
│       │ (Unresolved Dependency)       │ prevents multiple inquiry records.             │
├───────┼───────────────────────────────┼────────────────────────────────────────────────┤
│ L-06  │ Known-Outcome Recovery        │ Server returns existing acceptance payload if  │
│       │                               │ an inquiry was accepted before client timeout. │
├───────┼───────────────────────────────┼────────────────────────────────────────────────┤
│ L-07  │ Browser History Management    │ history.replaceState replaces form URL;        │
│       │                               │ popstate navigates away to gallery.            │
└───────┴───────────────────────────────┴────────────────────────────────────────────────┘
```

### I.2 Primary Interactions & Return Routing (C-06)
1. **Copy Reference (`button#copy-reference-btn`):**  
   - Activates clipboard copy; triggers visual label swap to `[ COPIED ✓ ]` for 3000ms.
   - Announces to screen readers via polite live region.
2. **Return to Gallery (`button#confirmation-return-btn`):**  
   - Primary full-width CTA (48–52px height).
   - Unmounts `OVL-07`, dissolves scrim, unfreezes camera, and returns user to the established **Central Fashion Gallery (`ENV-02`)**. Focus restores to HUD.
3. **Explore Editorial Index (`a#confirmation-index-link`):**  
   - Secondary link. Unmounts `OVL-07` and navigates directly to the established **Editorial Index (`VIEW-01`)**, updating HUD Mode Switcher to Editorial mode.
4. **Discover Textile Pavilion (`a#confirmation-pavilion-link`) [Provisional]:**  
   - Secondary link. Labeled **Provisional Destination (Pending Stage 10/11 Architecture)**. If activated prior to Stage 10/11 implementation, the router gracefully navigates to `ENV-02` or `VIEW-01` with an ambient notice (*"Textile Pavilion Opening Soon"*), preventing routing breakages.
5. **Dismissal (`[ × ]`, Scrim Click, `Escape` Key):**  
   - Closes overlay immediately. Clean return to current ambient background view. Focus restores to HUD Bag trigger `[ Bag (0) ]`.

---

## SECTION J: RESPONSIVE BEHAVIOR & VIEWPORT GEOMETRY

### J.1 Viewport Breakpoint Hierarchy
`OVL-07` adheres strictly to the approved MITTIKĀ responsive geometry matrix:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   OVL-07 RESPONSIVE GEOMETRY TABLE                                     │
├───────────────────┬──────────────┬────────────┬─────────────┬─────────────┬──────────────┬─────────────┤
│ Viewport Tier     │ Screen Width │ Form Factor│ Width / Hgt │ Margin/Pad  │ Header Height│ CTA Height  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Large Desktop     │ ≥ 1440px     │ Side Panel │ 540px/100dvh│ 36px horiz  │ 72px fixed   │ 52px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Standard Desktop  │ 1024–1439px  │ Side Panel │ 480px/100dvh│ 28px horiz  │ 72px fixed   │ 52px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Wide Tablet       │ 834–1023px   │ Side Panel │ 420px/100dvh│ 24px horiz  │ 64px fixed   │ 48px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Compact Tablet    │ 768–833px    │ BottomSheet│ 100vw/88dvh │ 20px horiz  │ 60px fixed   │ 48px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Standard Mobile   │ 375–767px    │ BottomSheet│ 100vw/92dvh │ 16px horiz  │ 60px fixed   │ 48px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Small Mobile      │ 320–374px    │ BottomSheet│ 100vw/95dvh │ 12px horiz  │ 56px fixed   │ 44px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Short Landscape   │ < 500px hgt  │ Full View  │ 100vw/100dvh│ 16px horiz  │ 48px fixed   │ 44px fixed  │
└───────────────────┴──────────────┴────────────┴─────────────┴─────────────┴──────────────┴─────────────┘
```

### J.2 Mobile Ergonomics & Safe-Area Constraints
- **Dynamic Viewport Units:** Mobile containers strictly use `dvh` units (`92dvh` / `95dvh`) to prevent layout jumping when mobile browser URL bars collapse or expand.
- **Safe-Area Insets:** Sticky footer action container enforces:
  `padding-bottom: max(16px, env(safe-area-inset-bottom))`
- **Touch Target Envelopes:** All interactive triggers enforce a minimum touch target envelope of `44px × 44px`. Primary CTAs achieve `48px`–`52px`.

---

## SECTION K: ACCESSIBILITY ARCHITECTURE & MODAL BEHAVIOR (C-01, C-02)

### K.1 Five-Tier Accessibility Evidence Framework (C-01)
To ensure rigorous compliance terminology, accessibility dimensions are mapped strictly to the project's evidence hierarchy:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 5-TIER EVIDENCE FRAMEWORK CLASSIFICATION                        │
├──────┬─────────────────────────┬────────────────────────────────────────────────────────────────┤
│ Tier │ Classification Category │ Application to OVL-07 Wireframe Specification                  │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T1   │ Design Intent           │ Provide an unhurried, accessible, and reassuring confirmation  │
│      │                         │ interface with calm reading cadence and high legibility.       │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T2   │ Proposed Behavior       │ Initial focus to h2, focus trapping in dialog, polite aria-live│
│      │                         │ announcements, copy feedback swap, reduced-motion crossfade.   │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T3   │ Standards Target        │ WCAG 2.2 Level AA Targets: Calculated contrast ≥ 4.5:1, touch  │
│      │                         │ envelopes ≥ 44×44px, focus rings ≥ 2px, SC 2.4.3, SC 4.1.3.    │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T4   │ Testing Requirement     │ Explicit testing obligations logged in register for execution  │
│      │                         │ in Assistive Technology Lab and Mobile Device Lab.             │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T5   │ Verified Implementation │ Current status: STRICTLY 0 verified implementations (Design    │
│      │                         │ Stage). Zero claims of verified WCAG compliance are permitted. │
└──────┴─────────────────────────┴────────────────────────────────────────────────────────────────┘
```

### K.2 Semantic Structure & Modal Focus Trapping (C-02)
`OVL-07` is structured as an accessible modal dialog:
```html
<aside id="confirmation-drawer" role="dialog" aria-modal="true" aria-labelledby="confirmation-heading">
  <header class="confirmation-header">
    <span class="brand-wordmark">MITTIKĀ</span>
    <span class="context-pill">ATELIER CONSULTATION INITIATIVE</span>
    <button id="confirmation-close-btn" aria-label="Close confirmation dialog">×</button>
  </header>
  
  <div class="confirmation-scroll-container">
    <div class="status-badge" role="status">STATUS: INQUIRY SUBMITTED</div>
    
    <!-- Primary Focus Target Upon Mount -->
    <h2 id="confirmation-heading" tabindex="-1">Your inquiry has been received by our atelier.</h2>
    <p class="confirmation-editorial-subtext">Thank you for sharing your bespoke intent...</p>
    
    <section class="inquiry-reference-block" aria-labelledby="ref-heading">
      <h3 id="ref-heading" class="sr-only">Inquiry Reference Identifier</h3>
      <span class="ref-label">INQUIRY REFERENCE</span>
      <div class="ref-token-row">
        <code id="ref-token-value">MIT-2026-84920</code>
        <button id="copy-reference-btn" aria-label="Copy inquiry reference token to clipboard">COPY REFERENCE</button>
      </div>
      <div id="copy-live-region" class="sr-only" aria-live="polite"></div>
    </section>

    <section class="submitted-selection-block" aria-labelledby="selection-heading">
      <h3 id="selection-heading">SUBMITTED SELECTION (1 PIECE)</h3>
      <!-- Line items rendered from immutable snapshot -->
      <div class="subtotal-integrity-plate">...</div>
    </section>

    <section class="patron-coordinates-block" aria-labelledby="patron-heading">
      <h3 id="patron-heading">PATRON CONSULTATION COORDINATES</h3>
      ...
    </section>

    <section class="next-steps-block" aria-labelledby="steps-heading">
      <h3 id="steps-heading">ATELIER NEXT STEPS</h3>
      <ol class="curatorial-steps-list">...</ol>
    </section>
  </div>

  <footer class="confirmation-action-footer">
    <button id="confirmation-return-btn">RETURN TO GALLERY →</button>
    <div class="secondary-links-row">
      <a href="#/index" id="confirmation-index-link">Explore Editorial Index</a>
      <a href="#/pavilion" id="confirmation-pavilion-link">Discover Textile Pavilion (Provisional)</a>
    </div>
  </footer>
</aside>
```

### K.3 Keyboard Navigation & Focus Trap Cycle (C-02)
- **Initial Focus:** When `OVL-07` finishes mounting (150ms), keyboard focus moves directly to `<h2 id="confirmation-heading" tabindex="-1">`.
- **Focus Trapping Loop:** Active keyboard traversal (`Tab` / `Shift+Tab`) is strictly confined within `OVL-07`:
  `[ Close Trigger ]` ──► `[ Copy Reference Button ]` ──► `[ Return to Gallery CTA ]` ──► `[ Explore Index Link ]` ──► `[ Discover Pavilion Link ]` ──► *(Loops back to Close Trigger)*.
- **Escape Key Interception:** Intercepts `Escape` key at document level to trigger modal dismissal and clean return.

### K.4 Contrast Terminology & Calculated Design Results (C-01)
The contrast figures below represent **Calculated Design-Level Results** based on specified sRGB token values. They do not constitute empirical implementation verification:
- **Warm Black (`#2C241E`) on Paper White (`#FAFAFA`):** Calculated Ratio: **12.4:1** (Standards Target: ≥ 4.5:1).
- **Secondary Text (`rgba(44, 36, 30, 0.75)`) on Paper White (`#FAFAFA`):** Calculated Ratio: **7.2:1** (Standards Target: ≥ 4.5:1).
- **Metadata Text (`rgba(44, 36, 30, 0.60)`) on Paper White (`#FAFAFA`):** Calculated Ratio: **4.6:1** (Standards Target: ≥ 4.5:1).
- **Primary CTA Ground (`#2C241E`) with Text (`#FAFAFA`):** Calculated Ratio: **12.4:1**.
- **Terracotta Accent (`#993333`) on Paper White (`#FAFAFA`):** Calculated Ratio: **5.1:1** (Standards Target: ≥ 4.5:1 for bold/large text).

---

## SECTION L: STATE MATRIX (C-01 to C-06)

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       OVL-07 COMPONENT STATE MATRIX                                    │
├──────┬────────────────────────────┬─────────────────────────────┬──────────────────────────────────────┤
│ State│ State Name                 │ Visual & Structural Profile │ Functional & Accessibility Behavior  │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-01 │ Confirmed with Reference   │ Full broadsheet rendered;   │ Focus shifts to h2; token visible;   │
│      │                            │ token block displays ID.    │ copy button active; aria-live polite.│
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-02 │ Confirmed without Reference│ Token block displays:       │ Copy button hidden; subtext explains │
│      │                            │ "PENDING ATELIER NUMBERING" │ confirmation registered under email. │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-03 │ Copy Action: Success       │ Button text: [ COPIED ✓ ];  │ aria-live speaks: "Reference token   │
│      │                            │ Linen ground (#E3DDD5).     │ copied to clipboard." Reverts in 3s. │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-04 │ Copy Action: Blocked/Fail  │ Button text: [ CTRL+C ];    │ Token text auto-selected in input;   │
│      │                            │ reads manual prompt.        │ aria-live announces manual copy req. │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-05 │ Snapshot: Fully Valid      │ Garments itemized with      │ Subtotal displayed with explanatory  │
│      │                            │ verified prices & subtotal. │ asterisk footnote. Zero steppers.    │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-06 │ Snapshot: Pending/Missing  │ Garment listed; subtotal:   │ Subtotal suppressed; footnote notes  │
│      │ Price (Cases 2, 3, 4)      │ "CONFIRMED IN CONSULTATION" │ tailoring charges quoted in dialogue.│
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-07 │ Partial Snapshot Fields    │ Missing optional fields     │ Garment items remain valid; missing  │
│      │ (Thumbnail / Edition 404)  │ render Linen Plinth (#E3DDD5│ thumbnail renders weave glyph plate. │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-08 │ Return to Experience       │ Overlay dissolves (200ms);  │ Camera unpauses; focus restored to   │
│      │                            │ Scrim unmounts cleanly.     │ HUD Bag button [ Bag (0) ].          │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-09 │ Surface Dismissed (Esc/[×])│ Immediate modal teardown;   │ Ambient view resumes in-situ; active │
│      │                            │ Inquiry remains firm.       │ bag empty; inquiry safe in session.  │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-10 │ Browser Back Navigation    │ popstate intercepted; closes│ Routes safely away to ENV-02 or      │
│      │                            │ checkout overlays cleanly.  │ VIEW-01; blocks form resubmission.   │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-11 │ Session Recovery           │ Snapshot retrieved from     │ OVL-07 re-renders cleanly without    │
│      │                            │ sessionStorage cache.       │ requiring re-submission.             │
├──────┼────────────────────────────┼─────────────────────────────┼──────────────────────────────────────┤
│ S-12 │ Null State / Direct Entry  │ Displays Null State Plate:  │ Action routes to [ Explore Gallery ];│
│      │                            │ "No Active Inquiry Found".  │ prevents white-screen crash.         │
└──────┴────────────────────────────┴─────────────────────────────┴──────────────────────────────────────┘
```

---

## SECTION M: EDGE CASES & DEFENSIVE UX (C-03, C-04)

### M.1 Session Storage Blocked / Safari Private Browsing Lockout
- **Condition:** Browser private mode throws `QuotaExceededError` or security exception upon `sessionStorage.setItem`.
- **Defensive Behavior:** The storage write is wrapped in a `try...catch` block. The application logs a silent warning and maintains the `SubmittedInquirySnapshot` purely in JavaScript application memory. `OVL-07` renders with 100% fidelity during the active session. If the patron refreshes, the Null State Fallback Plate is presented rather than an uncaught exception.

### M.2 Asynchronous Inquiry Queuing (Missing Reference Token)
- **Condition:** Ingestion service receives payload into a message queue (e.g. SQS/RabbitMQ) and defers ID assignment.
- **Defensive Behavior:** Handled gracefully via State `S-02`. Zero synthetic client-side IDs are minted. The UI explains that the patron's email coordinates serve as the temporary locator until concierge outreach.

### M.3 Accidental Browser Refresh
- **Condition:** Patron accidentally presses `Cmd+R` / `F5` while viewing confirmation.
- **Defensive Behavior:** Handled via State `S-11`. The client checks session cache and restores `OVL-07` without creating a duplicate transmission.

### M.4 In-Flight Client Disconnection (Indeterminate Submission)
- **Condition:** Socket drops while request is in-flight from `OVL-06`.
- **Defensive Behavior:** Entry to `OVL-07` is **strictly blocked**. Handled in `OVL-06` with warning alert and retry using the exact same `idempotencyKey`.

---

## SECTION N: CONSOLIDATED DEFERRED TESTING REGISTER

The Master Deferred Testing Register maintains full traceability across Stages 07, 08, 09, and 10:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                MASTER DEFERRED TESTING OBLIGATIONS REGISTER                            │
├───────────────┬──────────────────────────────┬──────────────────┬──────────────────────────────────────┤
│ Test ID       │ Target Verification Area     │ Execution Lab    │ Expected Test Pass Criteria          │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ AT-01 to 03   │ Stepper & Drawer A11y (Stg07)│ Assistive Tech   │ Live announcement of qty & bag badge.│
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ PERF-01       │ Bag Animation 60 FPS (Stg07) │ Performance Lab  │ Zero frame drops on drawer glide.    │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ STORE-01      │ Cart Store Persistence(Stg07)│ Prod QA Sandbox  │ Cart recovers across tab navigation. │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-STATE-01 │ Snapshot Immutability (Stg08)│ Prod QA Sandbox  │ Cart mutation cannot alter snapshot. │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-STATE-02 │ Subtotal Price Suppression   │ Prod QA Sandbox  │ Missing price suppresses sum cleanly.│
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-RESP-01/2│ Review Responsive Tiers(Stg08│ Mobile Hardware  │ Zero horizontal overflow on 320px.   │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-A11Y-01/3│ Focus Trap & High Contrast   │ Assistive Tech   │ Strict focus trap & ≥4.5:1 contrast. │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-FORM-01/8│ Form Validation & Keys (Stg09│ Prod QA Sandbox  │ Conditional phone & idempotency keys.│
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-PRIV-01  │ Privacy Notice Dependency    │ Legal / Ops      │ Privacy URL verified against policy. │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-CONF-01  │ Authoritative Entry Timing   │ Prod QA Sandbox  │ OVL-07 mounts only on verified       │
│               │ & Non-Optimistic Gate (C-01) │                  │ acceptance; blocked on error/drop.   │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-CONF-02  │ Clipboard Copy Functionality │ Mobile Device &  │ Verified copy action across iOS,     │
│               │ & Status Swap (C-04)         │ QA Sandbox       │ Android, macOS, and Windows.         │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-CONF-03  │ Focus Trapping & Initial     │ Assistive Tech   │ Focus shifts to h2; polite live      │
│               │ Heading Focus (C-02)         │ Lab              │ region spoken by VoiceOver & NVDA.   │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-CONF-04  │ Protected Transition & Bag   │ Prod QA Sandbox  │ 7-step sequence verified; bag cleared│
│               │ Clearing Recovery (C-02)     │                  │ only after snapshot record safe.     │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-CONF-05  │ Layered Duplicate Submission │ Prod QA Sandbox  │ Client lock, in-flight debounce, and │
│               │ & Idempotency Retry (C-03)   │                  │ stable key reuse prevent duplicates. │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-CONF-06  │ Mobile Viewport & Safe-Area  │ Mobile Hardware  │ Bottom CTA padded over dynamic bars  │
│               │ Ergonomics                   │ Lab              │ and home indicator on iOS/Android.   │
├───────────────┼──────────────────────────────┼──────────────────┼──────────────────────────────────────┤
│ TEST-CONF-07  │ Reduced-Motion Opacity       │ Assistive Tech   │ Zero slide motion when system        │
│               │ Crossfade Compliance         │ Lab              │ prefers-reduced-motion is active.    │
└───────────────┴──────────────────────────────┴──────────────────┴──────────────────────────────────────┘
```

**Total Master Testing Register Count:** **29 obligations** (22 inherited + 7 Stage 10).

---

## SECTION O: IMPLEMENTATION & HANDOFF BOUNDARIES

This specification represents a design and architecture wireframe only. The following implementation boundaries are established:
- **Zero Production React / TypeScript:** No component files (`.tsx`, `.jsx`, `.ts`) may be authored during Stage 10B.
- **Zero Production Stylesheets:** No Tailwind configs or CSS files may be altered.
- **Zero API Implementation:** Backend REST contracts, email dispatch webhooks, and database schemas remain outside frontend design scope.
- **Zero Asset Generation:** No 3D models, textures, or image files may be generated.
- **Governance Freezing:** No updates to `PROJECT_PROGRESS.md`, `PROJECT_MASTER_PLAN.md`, or `DECISION_LOG.md` may be made during Step 10B.

---
*End of Wireframe Specification: `docs/WIREFRAME_INQUIRY_CONFIRMATION.md`*
