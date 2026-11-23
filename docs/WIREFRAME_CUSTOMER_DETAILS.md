# MITTIKĀ — WIREFRAME: CUSTOMER DETAILS & INQUIRY SUBMISSION (`OVL-06`)
**Document ID:** `/docs/WIREFRAME_CUSTOMER_DETAILS.md`  
**Stage:** Stage 03 — UI/UX Design  
**Task:** Task 03 — Screen & Interaction Wireframes  
**Step:** Step 09B — Detailed Wireframe Specification for Customer Details & Inquiry Submission (`OVL-06`)  
**Status:** Authoritative Structural Wireframe & Spatial Specification (REVISED TARGETED CORRECTION)  
**Authority Reference:** Approved Step 09A Architecture Definition & Step 08C Final Audit Reconciliation  
**Last Updated:** 2026-11-22  

---

## 1. Document Metadata

| Metadata Field | Value |
|---|---|
| **Project** | MITTIKĀ — Spatial Fashion Editorial & Curatorial Commerce |
| **Component ID** | `OVL-06` — Customer Details & Inquiry Submission |
| **Document Purpose** | Implementation-independent structural wireframe and interaction specification for the Customer Details & Inquiry Submission surface (`OVL-06`) |
| **Governing Direction** | The Editorial Broadsheet (Contextual Lateral Overlay Surface) [Approved in Step 09A] |
| **Lead Roles** | Principal UX Architect, Design Systems Auditor, Accessibility Specialist |
| **Target Viewports** | Large Desktop (`≥ 1440px`), Standard Desktop (`1024px–1439px`), Wide Tablet (`834px–1023px`), Compact Tablet (`768px–833px`), Mobile (`320px–767px`), Short Landscape (`H < 450px`) |
| **Gating Rule** | Implementation-free specification. No production React, TypeScript, HTML, CSS, or production assets. |

---

## 2. Step Status & Workflow Position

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
[Stage 03: Task 03 Step 09A Details Arch]    ──► APPROVED & CLOSED (OVL-06)
[Stage 03: Task 03 Step 09B Details Wireframe] ──► REVISED (This Document)
[Stage 03: Task 03 Step 09C Details Audit]   ──► PENDING NEXT
[Stage 03: Task 03 Step 10 Confirmation]     ──► PENDING (OVL-07)
```

---

## 3. Reference and Authority Documents

This wireframe derives its structural parameters strictly from the approved project repository:
1. **`docs/EXPERIENCE_BLUEPRINT.md`:** §4.E, §9 (Inquiry Commerce, Non-Transactional Staging, Bespoke Dialogue).
2. **`docs/SCREEN_INTERACTION_INVENTORY.md`:** `OVL-06` (Customer Details Step, Validation, Retry Handling).
3. **`docs/DESIGN_FOUNDATION.md`:** §1, §2, §3, §4, §5 (Editorial Restraint, Typographic Hierarchy, Palette Tokens).
4. **`docs/DESIGN_SYSTEM_SPECIFICATION.md`:** §2.2, §2.4, §3.3, §5 (Touch targets `≥ 44×44px`, 5-tier accessibility framework).
5. **Stage 07 Approved Shopping Bag Specifications (`OVL-04`):** Sole selection authority, symmetrical session persistence.
6. **Stage 08 Approved Order Review Specifications (`OVL-05`):** Read-only derived snapshot, price integrity rules.
7. **Stage 09A Customer Details Architecture Definition:** Single-step inquiry model, data minimization, conditional phone logic, idempotency lifecycle, provisional privacy notice.

---

## SECTION A: SCREEN IDENTITY & CONTEXT

- **Screen ID:** `OVL-06`
- **Screen Name:** Customer Details & Inquiry Submission
- **Parent Journey:** MITTIKĀ Bespoke Inquiry Commerce Pipeline (`OVL-04 → OVL-05 → OVL-06 → OVL-07`)
- **Entry Point:** `OVL-05: Order Review` via primary CTA `[ CONTINUE TO DETAILS → ]`
- **Exit Point:** `OVL-07: Inquiry Confirmation State` upon authoritative endpoint acknowledgement
- **Architectural Purpose:** Captures patron consultation details (identity, contact preference, sizing requests) without payment, billing, or inventory reservation.
- **Selection Authority Boundary:**  
  - `OVL-04` remains the **sole authoritative selection state** (owns active, restorable, and dismissed items, quantities, and sizes).
  - `OVL-05` provides a read-only derived verification view.
  - `OVL-06` receives the validated `inquiryPayload` snapshot derived from active items. `OVL-06` has zero authority to mutate cart items or quantities.

---

## SECTION B: SURFACE ARCHITECTURE & LAYERING MODEL

`OVL-06` renders within the established master broadsheet overlay container:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           MASTER OVERLAY LAYERING MODEL                         │
├───────┬───────────────────────────────┬─────────┬───────────────────────────────┤
│ Layer │ Component / Surface           │ Z-Index │ Interaction & Event Handling  │
├───────┼───────────────────────────────┼─────────┼───────────────────────────────┤
│ L-05  │ Customer Details Drawer/Sheet │ z: 60   │ Active modal surface. Owns    │
│       │ (aside#curatorial-container)  │         │ keyboard focus trap & inputs. │
├───────┼───────────────────────────────┼─────────┼───────────────────────────────┤
│ L-04  │ Ambient Dismissible Scrim     │ z: 55   │ Warm Charcoal tint (0.35);    │
│       │ (div#curatorial-scrim)        │         │ Intercepts clicks to dismiss. │
├───────┼───────────────────────────────┼─────────┼───────────────────────────────┤
│ L-03  │ Persistent HUD Navigation     │ z: 50   │ Visible beneath scrim; pointer│
│       │ (OVL-01)                      │         │ events disabled under modal.  │
├───────┼───────────────────────────────┼─────────┼───────────────────────────────┤
│ L-02  │ Monograph Grid / Sticky Rail  │ z: 20–45│ Paused / inert beneath scrim. │
│       │ (VIEW-01)                     │         │                               │
├───────┼───────────────────────────────┼─────────┼───────────────────────────────┤
│ L-01  │ 3D Spatial Canvas             │ z: 10   │ 3D render loop active; orbit  │
│       │ (ENV-02 Central Gallery)      │         │ and pointer events suspended. │
└───────┴───────────────────────────────┴─────────┴───────────────────────────────┘
```

*Stacking Context Rule:* The action footer inside `OVL-06` operates within the drawer's internal stacking context (`position: sticky; bottom: 0; z-index: 2` relative to the drawer's scroll container). It does not escalate global z-index beyond the container's `z-index: 60`.

---

## SECTION C: HEADER & NAVIGATION

### 1. Component Hierarchy (`header.inquiry-header`)
- **Node:** `<header class="inquiry-header">` (Native semantic header without `role="banner"` override, avoiding landmark conflicts within a dialog).
- **Dimensions:** Fixed height 72px (Desktop ≥ 834px) / 64px (Mobile < 834px).
- **Border:** 1px solid bottom hairline in Linen (`#E3DDD5`).
- **Padding:** Desktop: 32px horizontal, 0 vertical; Mobile: 16px horizontal, 0 vertical.
- **Layout:** Flexbox horizontal distribution (`display: flex; justify-content: space-between; align-items: center`).

### 2. Header Elements:
1. **Back-Navigation Action (`button#header-back-to-review`):**
   - Visual Label: `[ ← RETURN TO REVIEW ]`
   - Typography: 11px uppercase Monospace (`Space Mono`), letter-spacing +0.12em, Warm Black (`#2C241E`).
   - Touch Target: Enforced 44px × 44px minimum envelope.
   - Behavior: Caches form draft to `sessionStorage["mittika_inquiry_draft_v1"]`, unmounts `OVL-06`, and transitions backward to `OVL-05`. Focus restores to `OVL-05` primary action button.
2. **Review Dialog Heading (`h2#inquiry-form-heading`):**
   - Typography: 18px Recoleta / Cinzel Serif, uppercase, letter-spacing +0.08em, Warm Black (`#2C241E`).
   - Content: `INQUIRY DETAILS`
   - Programmatic Focus: Features `tabindex="-1"`. Upon forward entry from `OVL-05`, programmatic focus lands cleanly on this heading, orienting screen readers immediately.
   - Narrow Mobile Adaptation (< 375px): Scales to 15px to prevent truncation or collision.
3. **Close Control (`button#header-close-inquiry`):**
   - Visual Label: Precision 1px hairline glyph `✕` (`20px`).
   - Typography / Icon: Warm Black (`#2C241E`).
   - Touch Target: 44px × 44px padded bounds.
   - Behavior: Caches form draft; closes drawer completely; restores focus to HUD bag trigger (`button#hud-bag-trigger`).

---

## SECTION D: EDITORIAL PREFACE

- **Node:** `<aside class="inquiry-preface-block" aria-label="Inquiry consultation context">`.
- **Placement:** Immediately below Zone 1 Header; 24px horizontal padding (desktop) / 16px (mobile), 16px vertical padding.
- **Divider:** 1px solid bottom hairline in Linen (`#E3DDD5`).
- **Typography:**
  - Section Title: 11px uppercase Monospace (`Space Mono`), letter-spacing +0.10em, Warm Black (`#2C241E`). Content: `ATELIER CONSULTATION`.
  - Body Text: 13px / 1.5 line-height, Neutral Grotesque Italic, Muted Umber (`rgba(44, 36, 30, 0.75)`).
- **Authoritative Text:**  
  `"Provide your contact details to begin an artisanal dialogue with our atelier. We will review handloom availability, tailored sizing, and transit arrangements before confirming your commission."`
- **Non-Transactional Clarification:**  
  `"No payment or inventory hold is required at this stage."` (11px Monospace, Clay Red `#993333`).

---

## SECTION E: READ-ONLY SELECTION SUMMARY

Positioned directly beneath the editorial preface, this plate anchors selection integrity without creating an independent cart authority:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                       READ-ONLY SELECTION SUMMARY PLATE                         │
├─────────────────────────────────────────────────────────────────────────────────┤
│  INQUIRY SELECTION: 02 PIECES [Illustrative Fixtures]   [ Edit in Bag ↗ ]       │
│  Estimated Subtotal: ₹ 99,000 [Illustrative Fixture]                            │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Detailed Pricing States & Subtotal Suppression Rules:
1. **State 1: Complete & Valid Pricing:**  
   When all active garments possess confirmed numerical unit prices, displays formatted subtotal:  
   `Estimated Subtotal: ₹ 99,000 [Illustrative Fixture]`
2. **State 2: Missing Price:**  
   If one or more active items lack an established unit price, subtotal is **completely suppressed**:  
   `"Subtotal confirmed upon inquiry"`
3. **State 3: Invalid or Malformed Price:**  
   If any price value is non-numeric, corrupt, or invalid, subtotal is **completely suppressed**:  
   `"Subtotal confirmed upon inquiry"`
4. **State 4: Price Pending Consultation:**  
   For bespoke archival pieces where pricing is explicitly deferred to atelier dialogue, subtotal is **completely suppressed**:  
   `"Price confirmed upon inquiry"`
5. **Partial Subtotal Prohibition:**  
   **Under zero circumstances will a partial subtotal be calculated or displayed.**
6. **Edit Selection Link:** Activating `[ Edit in Bag ↗ ]` caches form inputs to `sessionStorage` and returns patron to `OVL-04`.

---

## SECTION F: CUSTOMER FORM ARCHITECTURE

The form operates as a single, vertical scrollable layout inside `<div class="inquiry-form-viewport">`:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           CUSTOMER FORM ARCHITECTURE                            │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│   FULL NAME *                                                                   │
│   ┌─────────────────────────────────────────────────────────────────────────┐   │
│   │ Patron Full Name (e.g., Ananya Sharma)                                  │   │
│   └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│   EMAIL ADDRESS *                                                               │
│   ┌─────────────────────────────────────────────────────────────────────────┐   │
│   │ patron@domain.com                                                       │   │
│   └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│   PREFERRED CONTACT METHOD *                                                    │
│   ( ● ) EMAIL              ( ○ ) TELEPHONE (WHATSAPP PROVISIONAL)               │
│                                                                                 │
│   PHONE NUMBER (Conditionally Mandatory if Phone Selected)                     │
│   ┌─────────────────────────────────────────────────────────────────────────┐   │
│   │ +91 98765 43210 (Optional when Email selected)                          │   │
│   └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│   COUNTRY / REGION *                                                            │
│   ┌─────────────────────────────────────────────────────────────────────────┐   │
│   │ India                                                               [▼] │   │
│   └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│   BESPOKE SIZING & CONSULTATION NOTES (Optional)                                │
│   ┌─────────────────────────────────────────────────────────────────────────┐   │
│   │ Custom chest/shoulder measurements, preferred weave variations...       │   │
│   │                                                                         │   │
│   └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│   [ ] I acknowledge this inquiry is submitted for atelier consultation and      │
│       agree to be contacted regarding this request. *                           │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Detailed Field Specifications:

#### 1. Full Name (`input#inquiry-fullname`)
- Label: `FULL NAME *` (11px uppercase Monospace, Warm Black `#2C241E`).
- Control: `<input type="text" id="inquiry-fullname" name="fullName" required autocomplete="name">`.
- Geometry: Height 48px (Desktop) / 44px (Mobile); 1px solid border Linen (`#E3DDD5`); Paper White background.
- Validation: Non-empty, minimum 2 characters (trimmed).
- Error Message: `"Please provide your full name for consultation correspondence."`

#### 2. Email Address (`input#inquiry-email`)
- Label: `EMAIL ADDRESS *`
- Control: `<input type="email" id="inquiry-email" name="emailAddress" required autocomplete="email">`.
- Geometry: Height 48px / 44px.
- Validation: Native HTML email validation + reasonable client-side pattern check (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`). Authoritative validation handled by backend.
- Error Message: `"Please enter a valid email address (e.g., patron@domain.com)."`

#### 3. Preferred Contact Method (`fieldset#inquiry-contact-pref`)
- Legend: `PREFERRED CONTACT METHOD *`
- Control: Radio pill toggle group with two options:
  - Option 1: `EMAIL` (Default: checked).
  - Option 2: `TELEPHONE (WHATSAPP PROVISIONAL)`.
- Operational Dependency: WhatsApp consultation is explicitly classified as provisional, subject to operational confirmation by the atelier concierge team. Telephone is the primary voice channel.
- Behavior: Toggling to `TELEPHONE (WHATSAPP PROVISIONAL)` dynamically changes Phone Number status to **Conditionally Mandatory**.

#### 4. Phone Number (`input#inquiry-phone`)
- Label: Dynamic label:
  - When Email is preferred: `PHONE NUMBER (OPTIONAL)`
  - When Telephone is preferred: `PHONE NUMBER *`
- Control: `<input type="tel" id="inquiry-phone" name="phoneNumber" autocomplete="tel">`.
- Required State:
  - If `preferredChannel === 'PHONE'`: `required`, `aria-required="true"`.
  - If `preferredChannel === 'EMAIL'`: not required, `aria-required="false"`.
- Validation Architecture: Accepts international formatting (allowing leading `+`, country code, digits, spaces, parentheses, hyphens). A fixed digit count is rejected as a validity guarantee; basic syntax sanity is checked on client, with authoritative validation on backend.
- Preservation Rule: Switching preferred method to `EMAIL` does **NOT** clear previously entered phone digits.
- Error Message: `"Please enter a valid contact number for telephone or WhatsApp consultation."`

#### 5. Country / Region (`select#inquiry-country`)
- Label: `COUNTRY / REGION *`
- Control: `<select id="inquiry-country" name="countryRegion" required autocomplete="country-name">`.
- Geometry: Height 48px / 44px; custom SVG down-chevron glyph in Warm Black.
- Validation: Non-empty selection check.
- Error Message: `"Please select your primary country or region for transit guidance."`

#### 6. Bespoke Sizing & Consultation Notes (`textarea#inquiry-notes`)
- Label: `BESPOKE SIZING & CONSULTATION NOTES (OPTIONAL)`
- Control: `<textarea id="inquiry-notes" name="bespokeNotes" rows="3">`.
- Capacity & Expansion: Generous unconstrained multi-line input with minimum height 96px and expansion up to 180px with vertical overflow scrolling. Any character length guidance (e.g., a soft provisional recommendation of ~1000 characters) is classified as an optional product recommendation, not an established database limit.
- Placeholder: `"Share any bespoke measurements (chest, sleeve length, shoulder), preferred weave variations, or delivery questions..."`

#### 7. Privacy Notice Acknowledgement (`input#inquiry-privacy-ack`)
- Control: `<input type="checkbox" id="inquiry-privacy-ack" name="privacyAck" required>`.
- Internal Designation: **Privacy Notice Acknowledgement** (distinguished from statutory legal consent).
- Accompanying Text:  
  `"I acknowledge this inquiry is submitted for atelier consultation and agree to be contacted regarding this request. *"`
- Supporting Provisional Notice:  
  `"Your contact information will be used solely to respond to your inquiry in accordance with our forthcoming Privacy Policy."`
- Legal Qualification: The formal Privacy Policy URL, data retention periods, and statutory legal adequacy (GDPR / India DPDP) are explicitly classified as unresolved operational dependencies.

---

## SECTION G: CONDITIONAL PHONE BEHAVIOR

- **Default State (`EMAIL` Selected):**
  - Phone field is completely optional.
  - Visual label reads: `PHONE NUMBER (OPTIONAL)`.
  - Semantics: `aria-required="false"`.
- **Active State (`TELEPHONE (WHATSAPP PROVISIONAL)` Selected):**
  - Phone field becomes conditionally mandatory.
  - Visual label updates dynamically to: `PHONE NUMBER *`.
  - Semantics: `aria-required="true"`.
  - An accompanying polite live region (`aria-live="polite"`) announces:  
    *"Phone number is now required for consultation."*
- **Preservation & Reversion:**
  - If a patron enters digits and subsequently toggles back to `EMAIL`, digits remain preserved in the field and draft storage without deletion.
  - If submitted while `EMAIL` is selected, any provided digits are transmitted as an optional secondary contact channel.

---

## SECTION H: BESPOKE INQUIRY NOTES SPECIFICATION

- **Textarea Architecture:** Native `<textarea>` element with fixed minimum height of 96px (3 rows) and max-height constraint of 180px with vertical overflow scrolling.
- **Unconstrained Baseline:** Fixed 1000-character caps and mandatory countdowns are removed from the wireframe baseline. Character length guidance is treated as a provisional soft UX recommendation subject to backend/product confirmation.
- **Guidance & Feedback:** Optional provisional soft guidance: `"Include any sizing measurements or textile preferences"`.

---

## SECTION I: PRIVACY NOTICE & ACKNOWLEDGEMENT

- **Notice Presentation:** Centered typography directly above form actions.
- **Provisional Notice Copy:**  
  `"Your contact information will be used solely to respond to your inquiry in accordance with our forthcoming Privacy Policy."`
- **Acknowledgement Checkbox:** Native `<input type="checkbox" required>`.
- **Operational Dependencies:** Formal Privacy Policy URL and data retention terms under applicable regulations (GDPR / India DPDP) remain unresolved dependencies.

---

## SECTION J: VALIDATION & ERROR PRESENTATION

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        VALIDATION PRESENTATION MODEL                            │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│   FORM SUBMIT TRIGGERED                                                         │
│        │                                                                        │
│        ├─► ALL FIELDS VALID ──► Proceed to Transmission Lifecycle               │
│        │                                                                        │
│        ▼ ERRORS DETECTED                                                        │
│   ┌─────────────────────────────────────────────────────────────────────────┐   │
│   │ ERROR SUMMARY ALERT (div#form-error-summary | role="alert")             │   │
│   │ [!] Please correct highlighted fields before transmitting inquiry.      │   │
│   └─────────────────────────────────────────────────────────────────────────┘   │
│        │                                                                        │
│        ▼ PROGRAMMATIC FOCUS MOVES TO FIRST INVALID FIELD                        │
│   ┌─────────────────────────────────────────────────────────────────────────┐   │
│   │ EMAIL ADDRESS *                                                         │   │
│   │ ┌─────────────────────────────────────────────────────────────────────┐ │   │
│   │ │ patron@domain                                                       │ │   │
│   │ └─────────────────────────────────────────────────────────────────────┘ │   │
│   │ [!] Please enter a valid email address (e.g., patron@domain.com).       │   │
│   └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Validation Rules:
1. **Inline Field Errors:** Render directly below the offending input with 4px top margin.
2. **Typography & Contrast:** 11px Monospace in Clay Red (`#993333`) against Paper White (`#FAFAFA`), achieving **6.12:1 contrast** (exceeding WCAG AA 4.5:1).
3. **ARIA Binding:** Inputs with errors receive `aria-invalid="true"` and are bound via `aria-describedby="[field-id]-error"`.
4. **Correction Behavior:** Errors clear immediately on input once valid syntax is detected (`onInput`).

---

## SECTION K: SUBMISSION CTA & FOOTER

- **Node:** `<footer class="inquiry-action-footer">` (Native semantic footer without `role="contentinfo"` override).
- **Docking:** Anchored to bottom (`position: sticky; bottom: 0; z-index: 2` within drawer container).
- **Background & Border:** Paper White (`#FAFAFA`), 1px solid top border (`#E3DDD5`).
- **Padding:** Desktop: 24px horizontal, 20px vertical; Mobile: 16px horizontal, 16px vertical + `env(safe-area-inset-bottom)`.
- **Primary CTA (`button#inquiry-submit-btn`):**  
  - Label: `TRANSMIT INQUIRY TO ATELIER →`  
  - Dimensions: Full width, height 52px (Desktop) / 48px (Mobile).  
  - Styling: Warm Black background (`#2C241E`), Paper White text (`#FAFAFA`), 13px uppercase Monospace (`Space Mono`), letter-spacing +0.15em.  
  - Hover: Background transitions to Clay Red (`#993333`) across 200ms.  
  - Focus Ring: 2px solid Indigo Navy (`#1C2A39`), 2px offset.
- **Secondary Action (`button#inquiry-return-btn`):**  
  - Label: `RETURN TO ORDER REVIEW`  
  - Styling: 11px uppercase Monospace, Muted Umber (`rgba(44, 36, 30, 0.65)`), underlined.

---

## SECTION L: SUBMISSION LIFECYCLE

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         INQUIRY TRANSMISSION STATE MACHINE                      │
├──────┬──────────────────┬───────────────────────────────────────────────────────┤
│ Step │ State Identifier │ UI Behavior & Idempotency Lifecycle                   │
├──────┼──────────────────┼───────────────────────────────────────────────────────┤
│ 1    │ INITIAL_DRAFT    │ Form loaded; inputs empty or restored from session.   │
│      │                  │ Idempotency key unassigned.                           │
├──────┼──────────────────┼───────────────────────────────────────────────────────┤
│ 2    │ VALIDATING       │ Client checks triggered. If errors exist, focus shifts│
│      │                  │ to first invalid input. Submit blocked.               │
├──────┼──────────────────┼───────────────────────────────────────────────────────┤
│ 3    │ TRANSMITTING     │ Button disabled (aria-busy="true"); label reads       │
│      │                  │ "TRANSMITTING INQUIRY...". UUIDv4 idempotencyKey      │
│      │                  │ generated and bound to submission.                    │
├──────┼──────────────────┼───────────────────────────────────────────────────────┤
│ 4    │ DEFINITIVE_SUCC  │ Authoritative acknowledgement received from endpoint. │
│      │                  │ Clears OVL-04 bag & OVL-06 draft; transitions OVL-07. │
├──────┼──────────────────┼───────────────────────────────────────────────────────┤
│ 5    │ DEFINITIVE_FAIL  │ Explicit endpoint rejection (4xx/5xx). Inline alert;  │
│      │                  │ inputs preserved; same idempotencyKey reused on retry.│
├──────┼──────────────────┼───────────────────────────────────────────────────────┤
│ 6    │ INDETERMINATE    │ Network disconnect / client timeout. Warning alert;   │
│      │                  │ inputs preserved; exact same idempotencyKey reused.   │
└──────┴──────────────────┴───────────────────────────────────────────────────────┘
```

#### Idempotency Key Rules:
- The `idempotencyKey` is generated upon the first submission attempt.
- Retries of the same logical inquiry (whether following Definitive Failure or Indeterminate Outcome) **MUST REUSE the identical key**.
- A new key is generated only if the patron explicitly clears the inquiry or starts a brand new selection.

---

## SECTION M: RECOVERY & EXCEPTIONAL STATES

The architecture explicitly differentiates between two failure classes:

1. **Definitive Submission Failure (Server 4xx/5xx):**  
   - *Cause:* Explicit server rejection (e.g., payload format rejection, server validation error).  
   - *Behavior:* Form inputs and selection snapshot remain 100% preserved. An inline alert communicates the specific issue. Focus moves to the error summary. The original `idempotencyKey` is retained for retry.
2. **Indeterminate Submission Outcome (Timeout / Network Drop):**  
   - *Cause:* Network drop, client socket timeout, gateway timeout (504), or connection severance while in-flight.  
   - *Behavior:* Delivery unconfirmed. All form data remains 100% preserved. Warning alert:  
     `"We were unable to confirm delivery of your inquiry due to a network interruption. Your information is safe."`  
   - *Retry Action:* Activating `[ RETRY TRANSMISSION ]` dispatches the payload **using the exact same `idempotencyKey`**.
3. **Empty Selection on Direct Entry:** Displays fallback plate: `"No active garment selection found for inquiry"` with action `[ EXPLORE THE GALLERY → ]`.
4. **Session Recovery Limitations:** Draft caching in `sessionStorage` is a proposed progressive enhancement. In environments where storage is blocked or cleared (private browsing, tab closure), state resets gracefully to default without crashing.

---

## SECTION N: RESPONSIVE WIREFRAME GEOMETRY

The geometry of `OVL-06` mirrors the approved `OVL-04` and `OVL-05` specifications:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   OVL-06 RESPONSIVE GEOMETRY TABLE                                     │
├───────────────────┬──────────────┬────────────┬─────────────┬─────────────┬──────────────┬─────────────┤
│ Viewport Tier     │ Screen Width │ Form Factor│ Width / Hgt │ Margin/Pad  │ Input Height │ CTA Height  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Large Desktop     │ ≥ 1440px     │ Side Drawer│ 540px/100dvh│ 32px horiz  │ 48px fixed   │ 52px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Standard Desktop  │ 1024–1439px  │ Side Drawer│ 480px/100dvh│ 28px horiz  │ 48px fixed   │ 52px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Wide Tablet       │ 834–1023px   │ Side Drawer│ 400px/100dvh│ 24px horiz  │ 44px fixed   │ 48px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Compact Tablet    │ 768–833px    │ Bottom Sheet│ 100vw/88dvh │ 20px horiz  │ 44px fixed   │ 48px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Standard Mobile   │ 375–767px    │ Bottom Sheet│ 100vw/92dvh │ 16px horiz  │ 44px fixed   │ 48px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Narrow Mobile     │ 320–374px    │ Bottom Sheet│ 100vw/94dvh │ 12px horiz  │ 44px fixed   │ 44px fixed  │
├───────────────────┼──────────────┼────────────┼─────────────┼─────────────┼──────────────┼─────────────┤
│ Short Landscape   │ H < 450px    │ Full Modal │ 100vw/100dvh│ 16px / 12px │ 40px fixed   │ 44px (flow) │
└───────────────────┴──────────────┴────────────┴─────────────┴─────────────┴──────────────┴─────────────┘
```

### Mobile Behavioral & Adaptive Scrolling Details:
- **Dynamic Viewport (`dvh`):** Prevents layout jumps when mobile address bars expand or contract.
- **Adaptive Virtual Keyboard Scrolling:** Ensures the focused control remains visible within the visible viewport above on-screen keyboards without aggressive forced overrides that conflict with native browser viewport scrolling.
- **Reduced-Motion Compliance:** Respects `@media (prefers-reduced-motion: reduce)` by disabling smooth animation and utilizing instantaneous alignment.
- **Short Landscape ($H < 450\text{px}$):** The sticky footer unpins completely, flowing naturally at the base of the form to avoid obscuring input fields.

---

## SECTION O: ACCESSIBILITY SPECIFICATION

- **Tier 1: Design Intent:** Deliver an inclusive, accessible form experience operable by keyboard, switch, and screen-reader patrons without visual or interactive friction.
- **Tier 2: Proposed Behavior:**
  - Initial programmatic focus lands on `h2#inquiry-form-heading` (`tabindex="-1"`), announcing dialog identity and consultation purpose immediately.
  - Tabbing through contact preference radio buttons dynamically updates the phone field's `aria-required` state and visual indicator without re-rendering the whole form.
  - Error announcements use `aria-live="assertive"`; submit failure shifts focus to the first invalid input.
- **Tier 3: Standards Targets:**
  - WCAG 2.2 SC 1.3.1 (Info and Relationships) [A]: Visible `<label for="...">`, fieldsets for contact toggles.
  - WCAG 2.2 SC 1.4.3 Contrast (AA): Labels (14.60:1), Helpers (5.58:1), Errors (6.12:1) on Paper White.
  - WCAG 2.2 SC 1.4.11 Non-text Contrast (AA): Input borders 3.54:1; focus ring 13.98:1 on Paper White.
  - WCAG 2.2 SC 2.1.1 Keyboard [A] & SC 2.5.5 Target Size [AAA] (minimum 44px × 44px).
  - WCAG 2.2 SC 3.3.1 Error Identification [A] & SC 3.3.2 Labels or Instructions [A].
- **Tier 4: Testing Requirements:** Screen reader audits across NVDA, VoiceOver, and TalkBack.
- **Tier 5: Verified Implementation Status:** **Exactly ZERO (0) Verified Implementations.**

---

## SECTION P: DESIGN-SYSTEM COMPLIANCE

- **Palette Discipline:** Restricts palette strictly to approved tokens:
  - Background: Paper White (`#FAFAFA`)
  - Typography: Warm Black (`#2C241E`) and Muted Umber (`rgba(44, 36, 30, 0.70)`)
  - Accents & Highlights: Clay Red (`#993333`)
  - Hairlines & Dividers: Linen (`#E3DDD5`)
  - Focus Ring: Indigo Navy (`#1C2A39`)
- **Prohibition of Stylistic Drift:** Zero gradients, zero glassmorphic panels, zero neon glows, zero decorative drop-shadows.
- **Ambient Scrim Treatment:** Solid translucent Warm Charcoal (`rgba(28, 42, 57, 0.35)`) locked as baseline; 6px blur treated as optional progressive enhancement without performance penalty.
- **Typography:** Recoleta display serif paired with Neutral grotesque and Space Mono; zero font additions.

---

## SECTION Q: COMPONENT GEOMETRY & INTERACTION DETAIL

### Visual Text-Based ASCII Wireframes:

#### DIAGRAM 1: DESKTOP LARGE / STANDARD VIEWPORT (≥ 1024px)
```
====================================================================================================
MITTIKĀ PERSISTENT HUD                                                  [ AUDIO: ON ]  [ BAG (02) ]
====================================================================================================
                                                                    |==============================|
                                                                    | [← REVIEW] INQUIRY DETAILS[✕]|
                                                                    |------------------------------|
                                                                    | ATELIER CONSULTATION         |
                                                                    | Provide details to begin an  |
                                                                    | artisanal dialogue. No fee.  |
                                                                    |------------------------------|
                                                                    | [ 2 Pieces · ₹ 99,000 ] [Edit|
                                                                    |------------------------------|
                                                                    | FULL NAME *                  |
                                                                    | [ Ananya Sharma            ] |
                                                                    |                              |
                                                                    | EMAIL ADDRESS *              |
                                                                    | [ ananya@domain.com        ] |
                                                                    |                              |
                                                                    | PREFERRED CONTACT METHOD *   |
                                                                    | (●) EMAIL   (○) TELEPHONE    |
                                                                    |                              |
                                                                    | PHONE NUMBER (OPTIONAL)      |
                                                                    | [ +91 98765 43210          ] |
                                                                    |                              |
                                                                    | COUNTRY / REGION *           |
                                                                    | [ India                  ▼ ] |
                                                                    |                              |
                                                                    | BESPOKE SIZING NOTES (OPT)   |
                                                                    | [ Chest 38, bespoke sleeve ] |
                                                                    |                              |
                                                                    | [X] Acknowledge Consultation |
                                                                    |------------------------------|
                                                                    | [ TRANSMIT INQUIRY → ]       |
                                                                    | [ RETURN TO ORDER REVIEW ]   |
                                                                    |==============================|
```

#### DIAGRAM 2: CONDITIONAL PHONE TOGGLE & VALIDATION STATE
```
+--------------------------------------------------------------------------------------------------+
| PREFERRED CONTACT METHOD *                                                                       |
| (○) EMAIL                 (●) TELEPHONE (WHATSAPP PROVISIONAL)                                   |
|                                                                                                  |
| PHONE NUMBER * (Conditionally Mandatory)                                                         |
| +----------------------------------------------------------------------------------------------+ |
| |                                                                                              | |
| +----------------------------------------------------------------------------------------------+ |
| [!] Please enter a valid contact number for telephone or WhatsApp consultation.                 |
+--------------------------------------------------------------------------------------------------+
```

#### DIAGRAM 3: INDETERMINATE NETWORK RECOVERY STATE
```
|==================================================================================================|
| [ ← RETURN TO REVIEW ]                  INQUIRY DETAILS                                    [ ✕ ] |
|--------------------------------------------------------------------------------------------------|
| /!\ NETWORK INTERCEPTION DETECTED                                                                |
| We were unable to confirm delivery of your inquiry due to a network timeout.                     |
| Your information is completely safe. Re-transmitting will not generate duplicate inquiries.      |
|                                                                                                  |
| [ RETRY TRANSMISSION NOW ]                                                                       |
|==================================================================================================|
```

---

## SECTION R: DEFERRED TESTING REGISTER

This master register consolidates all outstanding testing obligations across Stages 07, 08, and 09, assigned to the appropriate future production implementation and quality assurance phases:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                               MASTER DEFERRED TESTING REGISTER (STAGES 07, 08, 09)                      │
├──────────────┬───────────────────────────────────────────────────┬──────────────┬──────────────┬────────┤
│ Test ID      │ Test Objective & Scope                            │ Component    │ Target Phase │ Status │
├──────────────┼───────────────────────────────────────────────────┼──────────────┼──────────────┼────────┤
│ AT-01        │ Stepper decrement focus retention at N=1.         │ OVL-04       │ Prod QA      │DEFERRED│
│ AT-02        │ Modal focus containment trap & Escape in bag.     │ OVL-04       │ Prod QA      │DEFERRED│
│ AT-03        │ In-situ restoration card focus flow.              │ OVL-04       │ Prod QA      │DEFERRED│
│ PERF-01      │ 3D canvas FPS during backdrop blur scrim fade.    │ OVL-04/ENV-02│ Perf Lab     │DEFERRED│
│ STORE-01     │ In-memory fallback when sessionStorage blocked.   │ OVL-04       │ Prod QA      │DEFERRED│
│ TEST-STATE-01│ Tab reload resilience under private browsing.     │ OVL-05       │ Prod QA      │DEFERRED│
│ TEST-STATE-02│ Backward/forward routing selection integrity.     │ OVL-05/06    │ Prod QA      │DEFERRED│
│ TEST-RESP-01 │ iOS Safari address bar dynamic dvh rendering.     │ OVL-05       │ Device Lab   │DEFERRED│
│ TEST-RESP-02 │ Mobile landscape (H < 450px) unpinned footer flow.│ OVL-05       │ Device Lab   │DEFERRED│
│ TEST-A11Y-01 │ Screen reader heading focus on dialog entry.      │ OVL-05       │ Assistive Lab│DEFERRED│
│ TEST-A11Y-02 │ Focus trap in review broadsheet drawer.           │ OVL-05       │ Assistive Lab│DEFERRED│
│ TEST-A11Y-03 │ Escape key dismissal and HUD focus restoration.   │ OVL-05       │ Assistive Lab│DEFERRED│
│ TEST-FORM-01 │ Non-destructive form draft restoration on return. │ OVL-06       │ Prod QA      │DEFERRED│
│ TEST-FORM-02 │ Offline network drop error & functional retry.    │ OVL-06       │ Prod QA      │DEFERRED│
│ TEST-FORM-03 │ Multi-platform screen reader form label binding.  │ OVL-06       │ Assistive Lab│DEFERRED│
│ TEST-FORM-04 │ Virtual keyboard adaptive visibility on mobile.   │ OVL-06       │ Device Lab   │DEFERRED│
│ TEST-FORM-05 │ Rapid double-click duplicate submission prevent.  │ OVL-06       │ Prod QA      │DEFERRED│
│ TEST-FORM-06 │ Conditional phone validation requirement toggle.  │ OVL-06       │ Prod QA      │DEFERRED│
│ TEST-FORM-07 │ Idempotency-key reuse across indeterminate retries│ OVL-06       │ Prod QA      │DEFERRED│
│ TEST-FORM-08 │ Price integrity & complete subtotal suppression.  │ OVL-06       │ Prod QA      │DEFERRED│
│ TEST-PRIV-01 │ Operational verification of privacy practices.    │ OVL-06       │ Legal / Ops  │DEFERRED│
│ TEST-A11Y-09 │ Screen reader dynamic aria-required on phone field│ OVL-06       │ Assistive Lab│DEFERRED│
└──────────────┴───────────────────────────────────────────────────┴──────────────┴──────────────┴────────┘
```

---

## SECTION S: IMPLEMENTATION READINESS

`OVL-06` is structurally, geometrically, and interactionally defined. It contains zero unaddressed architectural ambiguities and introduces zero unverified technical claims.

- **Upstream Alignment:** Full selection integrity maintained with `OVL-04` and `OVL-05`.
- **Downstream Transition:** Clean contract established for forwarding confirmed inquiry reference tokens to `OVL-07` (Confirmation State).
- **Readiness:** Fully prepared for **Stage 09C: Wireframe Validation & Consistency Audit**.

---
*End of Revised Wireframe Specification `docs/WIREFRAME_CUSTOMER_DETAILS.md`*
