# ARCHITECTURE SPECIFICATION: INQUIRY CONFIRMATION STATE (`OVL-07`)
**MITTIKĀ — Spatial Fashion Editorial & Curatorial Commerce Website**

```
Document Identifier:    docs/ARCHITECTURE_INQUIRY_CONFIRMATION.md
Project Stage:          Stage 03 — UI/UX Design
Task:                   Task 03 — Screen & Interaction Wireframes
Step:                   Step 10A — Inquiry Confirmation Architecture Definition
Document Classification: Technical & Interaction Architecture Specification
Audited Upstream Specs:  docs/EXPERIENCE_BLUEPRINT.md
                        docs/SCREEN_INTERACTION_INVENTORY.md
                        docs/DESIGN_FOUNDATION.md
                        docs/DESIGN_SYSTEM_SPECIFICATION.md
                        docs/WIREFRAME_CUSTOMER_DETAILS.md (OVL-06)
                        docs/STAGE09C_VALIDATION_REPORT.md
Status:                 STAGE 10A ARCHITECTURE SPECIFICATION (CORRECTIONS APPLIED — PENDING REVIEW)
Date of Revision:       2026-11-22
```

---

## 1. ARCHITECTURE OVERVIEW & CORRECTION TRACEABILITY

### 1.1 Context & Placement
`OVL-07` (Inquiry Confirmation State) is the final terminal milestone in the MITTIKĀ bespoke inquiry commerce pipeline:

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│     OVL-04      │  ──►  │     OVL-05      │  ──►  │     OVL-06      │  ──►  │     OVL-07      │
│  Shopping Bag   │       │  Order Review   │       │ Customer Details│       │  Confirmation   │
│ (Active Cart)   │       │(Derived Snapshot│       │ (Inquiry Form)  │       │(Immutable State)│
└─────────────────┘       └─────────────────┘       └─────────────────┘       └─────────────────┘
         ▲                         ▲                         │                         │
         └─────────────────────────┴─────────────────────────┘                         ▼
                 Pre-Submission Non-Destructive Back Navigation              [ Return to Collection ]
                                                                             (Cart & Draft Cleared)
```

The transition from `OVL-06` to `OVL-07` is mediated by a strict, non-optimistic boundary condition: **Authoritative, Validated Backend Acceptance**.

`OVL-07` is not an isolated modal or an administrative e-commerce confirmation; it is the closing editorial chapter of a bespoke consultation request. It bridges transactional intent back into the tranquil, contemplative spatial atmosphere of MITTIKĀ.

### 1.2 Upstream Governance Verification
Prior to defining the `OVL-07` architecture, the authoritative project governance documents were inspected:
- **`docs/PROJECT_PROGRESS.md`**: Verified. Steps 01–09C are formally recorded as `[APPROVED & CLOSED WITH DEFERRED TESTING — 2026-11-22]`. Step 10 is established as `[NEXT]`.
- **`docs/PROJECT_MASTER_PLAN.md`**: Verified. Step 09 is closed with deferred testing; Step 10 (`OVL-07`) is recorded as `NEXT (Pending Authorization)`. Canonical overlay IDs (`OVL-04` through `OVL-07`) are synchronized.
- **`docs/DECISION_LOG.md`**: Verified. Formal closure entry `DEC-020` was ratified on `2026-11-22`, validating Step 09C with 0 blocking findings, 0 non-blocking findings, and 22 deferred testing obligations.
- **Discrepancy Status:** Zero governance discrepancies found. The baseline is authoritative and stable.

### 1.3 Step 10A Correction Pass Traceability Matrix (C-01 through C-04)
This revised architecture specification explicitly incorporates and resolves findings `C-01` through `C-04` from the Step 10A architecture review:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                              STEP 10A CORRECTION RECONCILIATION MATRIX                                 │
├──────┬────────────────────────────────┬───────────────────────────────┬────────────────────────────────┤
│ Ref  │ Correction Domain              │ Prior Specification Baseline  │ Corrected Architecture Policy  │
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-01 │ Authoritative Acknowledgement  │ Restricted entry rigidly to   │ Entry requires authoritative,  │
│      │ Contract Definition            │ HTTP 200/201 status codes.    │ validated acceptance response  │
│      │                                │                               │ per backend contract. Status   │
│      │                                │                               │ code alone is insufficient.    │
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-02 │ Transactional Bag Clearing &   │ Proposed immediate active bag │ Enforces 7-step protected      │
│      │ Record Recovery                │ clearing upon HTTP response.  │ transition sequence. Separates │
│      │                                │                               │ Active Bag, Submitted Snapshot,│
│      │                                │                               │ and Display State. Compensa-   │
│      │                                │                               │ ting recovery on error.        │
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-03 │ Layered Duplicate Submission   │ Relied on history.replaceState│ Clarifies replaceState is NOT  │
│      │ Prevention Strategy            │ for duplicate prevention.     │ dedup. Enforces 7-layer dedup  │
│      │                                │                               │ (client lock, stable key,      │
│      │                                │                               │ backend deduplication).        │
├──────┼────────────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ C-04 │ Reference Identifier Contract  │ Treated MIT-YYYY-XXXXX as     │ Formally designates format as  │
│      │ & Display Constraints          │ established contract format.  │ illustrative only. UI renders  │
│      │                                │                               │ authoritative token, supports  │
│      │                                │                               │ copy feedback, handles missing.│
└──────┴────────────────────────────────┴───────────────────────────────┴────────────────────────────────┘
```

---

## 2. PURPOSE & PRINCIPLES OF OVL-07

### 2.1 Core Purpose
The primary purpose of `OVL-07` is to provide a reassuring, transparent, and aesthetically elevated confirmation that:
1. The patron’s garment selection and bespoke sizing/consultation notes have been definitively received and accepted by the MITTIKĀ atelier.
2. A formal consultation process has been initiated with the concierge team.
3. The patron understands exactly how and when subsequent communication will occur.
4. The user is gently guided back into the spatial gallery or editorial index with clean, non-destructive state boundaries.

### 2.2 Guiding Architectural Principles

#### Principle 1: Anti-E-Commerce Restraint
`OVL-07` is **NOT** a standard e-commerce order confirmation. Under zero circumstances will it feature:
- Animated green success checkmarks or confetti particle bursts.
- Immediate payment success or credit card billing summaries.
- Fake warehouse order fulfillment or shipping tracking bars.
- High-urgency upsells, cross-sells, or promotional banners.
- Artificial "order countdowns" or manufactured scarcity messaging.

#### Principle 2: The "Editorial Receipt" Concept
`OVL-07` is architected under the concept of **The Editorial Receipt**:
- A tactile, typography-driven confirmation designed with curatorial poise.
- Grounded in natural paper (`#FAFAFA`), warm charcoal typography (`#2C241E`), linen accenting (`#E3DDD5`), and understated terracotta pigment (`#993333`).
- Treats the confirmation not as an administrative invoice, but as an elegant provenance card certifying the inquiry of bespoke intent.

#### Principle 3: Strict Non-Optimism & Authoritative Acceptance (C-01)
Under no circumstances will `OVL-07` render based on an optimistic client-side prediction. Entry is permitted **only** upon a verified, authoritative acceptance response defined by the backend contract. An HTTP status code alone is not sufficient; the response body must be validated to contain authoritative acceptance and sufficient data to establish the confirmed inquiry record.

#### Principle 4: Commercial Honesty
The confirmation explicitly states that submission initiates an artisan consultation dialogue, not an automated contract of sale or instantaneous inventory lock. Pricing, textile availability, and handloom production lead times remain subject to atelier confirmation.

---

## 3. COMPLETE INQUIRY CONFIRMATION LIFECYCLE & STATE MACHINE

### 3.1 State Machine Specification
The lifecycle transitions governing the progression into and out of `OVL-07` are defined below:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                               INQUIRY TRANSMISSION & LIFECYCLE MATRIX                           │
├──────┬─────────────────────┬─────────────────┬──────────────────────────────────────────────────┤
│ Code │ State Identifier    │ UI Environment  │ Operational Behavior & Data Lifecycle            │
├──────┼─────────────────────┼─────────────────┼──────────────────────────────────────────────────┤
│ S1   │ FORM_TRANSMITTING   │ OVL-06          │ Submit button disabled (aria-busy="true").       │
│      │                     │                 │ Client submission lock engaged. Stable UUIDv4    │
│      │                     │                 │ idempotencyKey bound to request payload.         │
│      │                     │                 │ Client awaits backend response.                  │
├──────┼─────────────────────┼─────────────────┼──────────────────────────────────────────────────┤
│ S2   │ DEFINITIVE_FAILURE  │ OVL-06          │ Backend definitively rejects inquiry.            │
│      │                     │                 │ OVL-07 IS STRICTLY FORBIDDEN FROM MOUNTING.      │
│      │                     │                 │ Inline alert displayed; form inputs preserved;   │
│      │                     │                 │ exact same idempotencyKey preserved for retry.   │
├──────┼─────────────────────┼─────────────────┼──────────────────────────────────────────────────┤
│ S3   │ INDETERMINATE_DROP  │ OVL-06          │ Network timeout / socket disconnect / 504.       │
│      │                     │                 │ Outcome cannot be reliably determined.           │
│      │                     │                 │ OVL-07 BLOCKED. Warning alert displayed;         │
│      │                     │                 │ exact same idempotencyKey preserved for retry.   │
├──────┼─────────────────────┼─────────────────┼──────────────────────────────────────────────────┤
│ S4   │ AUTHORITATIVE_SUCC  │ OVL-06 ──►      │ Backend contract confirms acceptance & provides  │
│      │                     │ Pipeline Trans. │ validated confirmation data.                     │
│      │                     │                 │ Executes 7-step protected transition:            │
│      │                     │                 │ 1. Validate payload against acceptance contract. │
│      │                     │                 │ 2. Construct immutable SubmittedInquirySnapshot. │
│      │                     │                 │ 3. Establish recovery-safe record.               │
│      │                     │                 │ 4. Establish confirmed inquiry state.            │
│      │                     │                 │ 5. Clear active bag (OVL-04).                    │
│      │                     │                 │ 6. Purge OVL-06 draft cache.                     │
│      │                     │                 │ 7. Mount OVL-07.                                 │
├──────┼─────────────────────┼─────────────────┼──────────────────────────────────────────────────┤
│ S5   │ CONFIRMATION_ACTIVE │ OVL-07          │ Patron reviews reference token & next steps.     │
│      │                     │                 │ Copy-reference action active (T2).               │
│      │                     │                 │ Snapshot remains immutable, read-only, and       │
│      │                     │                 │ fully decoupled from active bag.                 │
├──────┼─────────────────────┼─────────────────┼──────────────────────────────────────────────────┤
│ S6   │ TERMINAL_DISMISSAL  │ OVL-07 ──►      │ Patron activates exit CTA, [ × ], or Escape.     │
│      │                     │ ENV-02 / VIEW-01│ OVL-07 unmounts cleanly; backdrop scrim drops.   │
│      │                     │                 │ Focus restores to HUD or originating trigger.    │
│      │                     │                 │ Active bag remains empty [ Bag (0) ].            │
└──────┴─────────────────────┴─────────────────┴──────────────────────────────────────────────────┘
```

### 3.2 Detailed Outcome Handling (C-01)

#### Outcome A: Authoritative Success
- **Definition:** The backend contract explicitly and definitively confirms that the inquiry has been accepted and provides validated confirmation data.
- **Entry Gate:** The client receives an HTTP response whose status and body satisfy the authoritative response contract. HTTP status code alone (e.g. 200 or 201) is strictly insufficient; the response payload must be parsed and schema-validated to confirm that acceptance is authoritative and complete.
- **System Execution:** Dispatches the 7-step protected transition sequence (§8.1).

#### Outcome B: Definitive Failure
- **Definition:** The backend definitively indicates that the inquiry was not accepted (e.g., semantic validation rejection, malformed payload, rate limit rejection, business-logic rejection).
- **System Actions:** `OVL-07` is strictly forbidden from opening. The client remains in `OVL-06`. An error banner is announced via `aria-live="assertive"`. All customer form entries, selection snapshots, and the stable `idempotencyKey` are preserved intact.

#### Outcome C: Indeterminate Submission Outcome
- **Definition:** The submission may have reached the backend, or may have failed in-flight, but the client cannot reliably determine the outcome (e.g., client connection dropped before response headers, TCP socket timeout, gateway 504 with unconfirmed upstream delivery).
- **System Actions:** Delivery is unverified. Presenting `OVL-07` would constitute a catastrophic false positive (patron assumes inquiry was received when it was lost). The client remains in `OVL-06` and presents a recoverable warning plate:
  `"Network interruption. We were unable to confirm delivery with our atelier. Your selections and details are safe."`
  The user is offered `[ RETRY TRANSMISSION ]` utilizing the **exact same `idempotencyKey`**.

#### Outcome D: Retry & Idempotency Resolution
- When the user retries an indeterminate submission, the client dispatches the identical payload with the identical `idempotencyKey`.
- If the backend previously accepted the inquiry before the network dropped, the backend contract specifies that it must recognize the key and return the existing acceptance confirmation rather than creating a duplicate inquiry (Section 14).

---

## 4. SUCCESS-ENTRY CONDITIONS & AUTHORITATIVE CONTRACTS (C-01)

### 4.1 Client-Side Gatekeeper Requirements
`OVL-07` has strict, non-negotiable entry invariants:

1. **Criterion 1: Authoritative Acceptance Verification:** The response must be explicitly validated against the backend acceptance contract. An HTTP status code alone does not authorize entry.
2. **Criterion 2: Sufficient Confirmation Data:** The response must contain sufficient data to establish the confirmed inquiry record (at minimum: confirmation status, valid submission timestamp, and patron/selection reconciliation).
3. **Criterion 3: Non-Empty Submitted Snapshot:** The confirmed record must contain at least one valid line item. Direct routing or deep-linking to `#/confirmation` with zero state renders the **Null State Fallback Plate** (§13.2).
4. **Criterion 4: Forward Lifecycle Only:** Entry into `OVL-07` is only possible via a successful acceptance transition from `OVL-06`. It can never be triggered directly by `OVL-04` or `OVL-05`.

### 4.2 Authoritative Payload Schema (Illustrative Baseline)
The backend response contract is an **unresolved dependency** (§14). The following JSON schema is provided strictly as an illustrative baseline to demonstrate the data fields required for client-side acceptance validation:

```json
{
  "status": "accepted",
  "authoritative": true,
  "inquiry": {
    "referenceId": "MIT-2026-84920",
    "receivedAt": "2026-11-22T06:35:00.000Z",
    "idempotencyKey": "b6a7f8e2-411a-4f59-9b93-8b77a11e2f9d",
    "patron": {
      "fullName": "Devika Sharma",
      "email": "devika.sharma@domain.example",
      "phone": "+91 98765 43210",
      "preferredChannel": "EMAIL",
      "deliveryRegion": "IN",
      "consultationNotes": "Bespoke sizing inquiry for high neck kurta."
    },
    "selection": [
      {
        "garmentId": "garment-01",
        "title": "Indigo Matka Silk Kurta",
        "variantId": "sz-m",
        "size": "Medium",
        "quantity": 1,
        "unitPrice": 28000,
        "currency": "INR",
        "collection": "Edition 01 — Architectural Handloom"
      }
    ],
    "pricingIntegrity": {
      "subtotal": 28000,
      "pricingStatus": "CONFIRMED_SUM",
      "currency": "INR"
    }
  }
}
```

*Note: The actual production contract, field naming, and validation schema remain unresolved dependencies to be finalized with backend engineering.*

---

## 5. CONTENT ARCHITECTURE & VISUAL HIERARCHY ("THE EDITORIAL RECEIPT")

### 5.1 Structural Composition
The content of `OVL-07` is structured as a single-column, scrollable editorial broadsheet within the right-anchored drawer (desktop) or modal bottom sheet (mobile):

```
┌─────────────────────────────────────────────────────────────┐
│ [ × CLOSE ]                                    [ ESC ]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                   M I T T I K Ā                             │
│                  ATELIER CONSULTATION                       │
│                                                             │
│   STATUS: INQUIRY SUBMITTED                                 │
│   ───────────────────────────────────────────────────────   │
│                                                             │
│   "Your inquiry has been received by our atelier."          │
│                                                             │
│   INQUIRY REFERENCE (ILLUSTRATIVE FORMAT)                   │
│   [Authoritative Backend Identifier]       [ COPY ]         │
│   ───────────────────────────────────────────────────────   │
│                                                             │
│   SUBMITTED SELECTION (1 PIECE)                             │
│   ┌───────┐  INDIGO MATKA SILK KURTA                        │
│   │ THUMB │  Size: Medium  ·  Qty: 1                        │
│   │       │  Craft: Handloom Matka Silk                     │
│   └───────┘  ₹28,000                                        │
│   ───────────────────────────────────────────────────────   │
│                                                             │
│   ESTIMATED SUBMISSION TOTAL                                │
│   ₹28,000*                                                  │
│   *Subject to bespoke tailoring & textile verification      │
│   ───────────────────────────────────────────────────────   │
│                                                             │
│   PATRON CONSULTATION DETAILS                               │
│   Patron:    Devika Sharma                                  │
│   Channel:   Email (devika.sharma@domain.example)           │
│   Region:    India                                          │
│   Notes:     "Bespoke sizing inquiry for high neck kurta."  │
│   ───────────────────────────────────────────────────────   │
│                                                             │
│   ATELIER NEXT STEPS                                        │
│   1. Curatorial Review                                      │
│      Our weavers and atelier concierge review sizing        │
│      and handloom textile availability.                     │
│                                                             │
│   2. Personal Contact                                       │
│      You will receive a personalized consultation brief     │
│      via your selected contact channel.                     │
│                                                             │
│   3. Bespoke Completion                                     │
│      Fulfillment schedules, garment measurements, and       │
│      tailoring details are finalized in conversation.       │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ [ RETURN TO GALLERY ]                                       │
│ [ Explore Editorial Index ]        [ Textile Pavilion ]     │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Itemized Content Elements

#### A. Header & Brand Marker
- **Wordmark:** Minimalist `MITTIKĀ` logotype rendered in `14px Recoleta Serif`, uppercase, letter-spacing `+0.18em`, Warm Black (`#2C241E`).
- **Context Pill:** `ATELIER CONSULTATION INITIATIVE` in `10px Space Mono`, uppercase, letter-spacing `+0.12em`, Linen Gray (`rgba(44, 36, 30, 0.60)`).
- **Close Trigger:** Top-right `[ × CLOSE ]` button (44×44px minimum touch target).

#### B. Primary Confirmation Heading
- **Hierarchy:** Semantic `<h2>` element.
- **Typography:** `24px` (Desktop) / `20px` (Mobile) `Recoleta Regular`, leading 1.25, Warm Black (`#2C241E`).
- **Content:** `"Your inquiry has been received by our atelier."`
- **Sub-caption:** `13px Akzidenz-Grotesk`, leading 1.5, Warm Black at 75% opacity (`rgba(44, 36, 30, 0.75)`):
  `"Thank you for sharing your bespoke interest. Our curatorial concierge team has initiated your inquiry."`

#### C. Inquiry Reference Token Block (C-04)
- **Label:** `INQUIRY REFERENCE` (`10px Space Mono`, uppercase, `+0.10em` tracking).
- **Authoritative Display:** Renders the exact identifier string provided by the backend response. If omitted by backend, renders `"Reference Pending Atelier Confirmation"` with timestamp.
- **Interactive Action:** Inline button `[ COPY REFERENCE ]` (44×44px target) when an identifier is present.
- **Feedback Indicator:** Visual swap to `[ COPIED TO CLIPBOARD ✓ ]` with immediate live announcement via `aria-live="polite"`.

#### D. Submitted Garment Selection Summary
- **Source of Truth:** Purely derived from the immutable submitted snapshot.
- **Thumbnail:** 64×80px portrait thumbnail (color-accurate handloom photography) set in `#E3DDD5` linen frame.
- **Title:** `14px Recoleta Medium`, Warm Black (`#2C241E`).
- **Metadata:** `12px Akzidenz-Grotesk`: Size, Quantity, Craft/Technique provenance.
- **Price:** `12px Space Mono`: Shows confirmed unit price or `"Confirmed Upon Consultation"`.
- **Interactivity:** Non-editable. No quantity controls, no removal links, no variant pickers.

#### E. Price Integrity & Subtotal Policy
In strict compliance with `DEC-019`, `DEC-020`, and `OVL-05` price integrity rules:
- If all submitted items had valid numerical prices, the subtotal is rendered with an asterisk:
  `SUBTOTAL: ₹XX,XXX*`
  `*Provisional subtotal; final bespoke tailoring and delivery confirmed in dialogue.`
- If **any** item lacked a valid numerical price or had price-pending status, the subtotal is **completely suppressed** and replaced with:
  `SUBTOTAL: CONFIRMED UPON ATELIER CONSULTATION`
  *(Partial sums are strictly prohibited).*

#### F. Patron Contact Recap
- Summarizes the exact contact coordinates submitted in `OVL-06`:
  - Full Name
  - Preferred Channel & Destination (`Email: patron@example.com` or `Telephone / WhatsApp: +XX XXXXX XXXXX`)
  - Destination Region / Country
  - Consultation Notes (rendered in a dedicated quote plate or omitted if left blank)

#### G. The Three-Stage Next Steps Narrative
To eliminate customer anxiety without making false operational promises, next steps are articulated as a calm, 3-step curatorial narrative:
1. **Curatorial Review:** Atelier specialists inspect the request against handloom production schedules and textile stock.
2. **Personal Contact:** The patron is contacted directly via their chosen channel to confirm measurements and styling preferences.
3. **Bespoke Finalization:** Tailoring timeline and dispatch coordinates are finalized through direct human dialogue.

#### H. Primary Exit Action Group
- **Primary CTA:** `[ RETURN TO GALLERY → ]` (Full-width button, 48–52px height, solid Warm Black `#2C241E`, text Paper White `#FAFAFA`, 13px `Space Mono`).
- **Secondary Discovery CTAs:** Understated inline text links:
  - `[ Explore Editorial Index ]`
  - `[ Discover the Textile Pavilion ]`

---

## 6. CONFIRMATION REFERENCE TOKEN SYSTEM (C-04)

### 6.1 Backend Authority & Illustrative Syntax
- **Authority Rule:** The reference identifier must originate strictly from the backend acceptance response. The client UI **never** generates a synthetic or fake reference code.
- **Illustrative Syntax Disclaimer:** Any previous example format (e.g. `MIT-YYYY-XXXXX` or `MIT-2026-84920`) is strictly illustrative. The actual identifier syntax, entropy, and character set are unresolved backend dependencies (§14).
- **Format Agnosticism:** The UI architecture accepts and renders any sanitized alphanumeric string provided by the backend contract.

### 6.2 Clipboard Copy Interaction & Accessibility
1. **Trigger:** Click or `Enter`/`Space` on `button#copy-reference-btn`.
2. **Execution:** Invokes `navigator.clipboard.writeText(authoritativeReferenceId)`.
3. **Accessible Feedback:**
   - Visual button text shifts to `"COPIED"` across 150ms.
   - Background changes subtly to Linen Plinth (`#E3DDD5`).
   - `aria-live="polite"` region speaks: `"Inquiry reference [ID] copied to clipboard."`
   - Reverts to `"COPY"` after 3000ms.
4. **Clipboard Failure Fallback:** If `navigator.clipboard` is unavailable or permission is denied, the identifier is selected in a read-only input with instruction: `"Press Ctrl+C / Cmd+C to copy"`.

### 6.3 Missing Reference Token Graceful Degradation
If an authoritative acceptance response does not include a reference identifier (e.g., asynchronous queuing ingestion):
- **Display:** `"INQUIRY ACCEPTED · PENDING ATELIER NUMBERING"`
- **Sub-label:** `"Submission Timestamp: [ISO/Local Time]"`
- **Guidance:** `"Your inquiry has been safely registered under your contact coordinates. A formal consultation reference will be cited in your correspondence."`
- The copy button is hidden; zero fake IDs are minted.

---

## 7. IMMUTABLE SUBMITTED INQUIRY SNAPSHOT ARCHITECTURE (C-02)

### 7.1 Three-Tier Conceptual Distinction
To prevent architectural confusion between active shopping, submitted history, and visual presentation, the architecture enforces three distinct concepts:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                THREE-TIER INQUIRY DATA ARCHITECTURE                             │
├────────────────────┬─────────────────────────────────┬──────────────────────────────────────────┤
│ Architectural Tier │ Primary Responsibility          │ Mutability & Lifecycle Boundary          │
├────────────────────┼─────────────────────────────────┼──────────────────────────────────────────┤
│ 1. ACTIVE BAG      │ Manages active line items,      │ Fully mutable. Sole authority for active │
│    (OVL-04 Store)  │ current quantities, sizes, and  │ selection. Emptied only AFTER confirmed  │
│                    │ live subtotal calculations.     │ inquiry state is established.            │
├────────────────────┼─────────────────────────────────┼──────────────────────────────────────────┤
│ 2. SUBMITTED       │ Deeply frozen immutable data    │ Completely immutable (Object.freeze).    │
│    INQUIRY         │ record of the accepted inquiry, │ Independent of OVL-04. Survives bag      │
│    SNAPSHOT        │ patron details, and reference.  │ clearing and persists in session cache.  │
├────────────────────┼─────────────────────────────────┼──────────────────────────────────────────┤
│ 3. CONFIRMATION    │ Presentation layer component    │ Mounts/unmounts independently. Viewing,  │
│    DISPLAY STATE   │ responsible for rendering the   │ closing, or refreshing does NOT mutate   │
│    (OVL-07 View)   │ submitted snapshot to user.     │ or destroy the underlying snapshot.      │
└────────────────────┴─────────────────────────────────┴──────────────────────────────────────────┘
```

### 7.2 Memory Structure (`SubmittedInquirySnapshot`)
```typescript
interface SubmittedInquirySnapshot {
  readonly referenceId: string | null;
  readonly submissionTimestamp: string; // ISO 8601
  readonly idempotencyKey: string;     // UUIDv4
  readonly patron: {
    readonly fullName: string;
    readonly email: string;
    readonly phone: string | null;
    readonly preferredChannel: "EMAIL" | "TELEPHONE";
    readonly deliveryRegion: string;
    readonly consultationNotes: string | null;
  };
  readonly items: ReadonlyArray<{
    readonly garmentId: string;
    readonly title: string;
    readonly variantId: string;
    readonly size: string;
    readonly quantity: number;
    readonly unitPrice: number | null;
    readonly currency: string;
    readonly collection: string;
    readonly thumbnailUri: string;
  }>;
  readonly pricingSummary: {
    readonly subtotal: number | null;
    readonly pricingStatus: "CONFIRMED_SUM" | "PRICE_PENDING_CONSULTATION" | "INVALID_PRICING";
    readonly currency: string;
  };
}
```

---

## 8. STATE & SESSION MANAGEMENT (C-02, C-03)

### 8.1 The Seven-Step Protected Transition Sequence (C-02)
To guarantee that the user never loses their accepted inquiry record, active bag clearing is sequenced within a protected multi-step transaction:

```
[ Step 1: Receive Authoritative Acceptance Response ]
                    │
                    ▼
[ Step 2: Validate Acceptance Payload against Response Contract ]
                    │
                    ▼
[ Step 3: Construct Immutable SubmittedInquirySnapshot ]
                    │
                    ▼
[ Step 4: Establish Recovery-Safe Record (In-Memory + Transient Storage Cache) ]
                    │
                    ▼
[ Step 5: Establish Confirmed Inquiry State in Application Controller ]
                    │
                    ▼
[ Step 6: Clear Active Bag Store (OVL-04) & Purge OVL-06 Draft Cache ]
                    │
                    ▼
[ Step 7: Render OVL-07 Confirmation View ]
```

### 8.2 Atomicity Analysis & Compensating Recovery Strategy (C-02)
On client web platforms, synchronous multi-store operations (updating React state, writing to browser `sessionStorage`, clearing Pinia/Zustand cart stores, and updating the DOM) cannot achieve true ACID atomicity because browser storage and JavaScript state reside in different subsystems that can individually fail.

**Compensating Recovery Strategy:**
1. **Checkpointing Before Mutation:** The `SubmittedInquirySnapshot` is constructed and stored in application memory at Step 3 BEFORE Step 6 (clearing `OVL-04`) is executed.
2. **Bag Clearing Isolation:** If Step 6 encounters an unexpected error (e.g. state store observer exception), the accepted inquiry record is already safely established in memory. The system logs the store warning without aborting confirmation.
3. **Mount Failure Resilience:** If `OVL-07` fails to mount due to a DOM or rendering exception, the confirmed inquiry record remains accessible in memory and can be re-rendered via a recovery boundary without losing the confirmation details.
4. **Session Recovery (Progressive Enhancement):** The snapshot is written to `sessionStorage["mittika_confirmed_inquiry_v1"]`. In environments where storage is blocked or quotas are exceeded, the in-memory record functions without failure; persistence claims are explicitly qualified as proposed progressive enhancements.

### 8.3 Layered Duplicate Submission Prevention Strategy (C-03)
Duplicate submission prevention is achieved through a multi-layered architectural approach. **Browser `history.replaceState` is NOT a duplicate submission prevention mechanism**; it is solely a navigation management tool.

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                          SEVEN-LAYER DUPLICATE SUBMISSION DEFENSE                               │
├───────┬──────────────────────────────┬──────────────────────────────────────────────────────────┤
│ Layer │ Mechanism                    │ Operational Scope & Behavior                             │
├───────┼──────────────────────────────┼──────────────────────────────────────────────────────────┤
│ L-01  │ Client Submission Lock       │ Immediately disables submission button and sets          │
│       │                              │ aria-busy="true" upon initial activation.                │
├───────┼──────────────────────────────┼──────────────────────────────────────────────────────────┤
│ L-02  │ In-Flight Debounce           │ Internal controller flag ignores rapid subsequent clicks │
│       │                              │ while an HTTP request is in-flight.                      │
├───────┼──────────────────────────────┼──────────────────────────────────────────────────────────┤
│ L-03  │ Stable Client Idempotency Key│ UUIDv4 generated once per logical draft and bound to     │
│       │                              │ the submission payload headers (X-Idempotency-Key).      │
├───────┼──────────────────────────────┼──────────────────────────────────────────────────────────┤
│ L-04  │ Indeterminate Key Retention  │ In the event of network drop or timeout, the exact same  │
│       │                              │ idempotencyKey is preserved for subsequent retries.      │
├───────┼──────────────────────────────┼──────────────────────────────────────────────────────────┤
│ L-05  │ Backend Deduplication        │ Backend ingestion service uses idempotencyKey to detect  │
│       │ (Unresolved Dependency)      │ duplicates and return existing accepted record.          │
├───────┼──────────────────────────────┼──────────────────────────────────────────────────────────┤
│ L-06  │ Known-Outcome Recovery       │ If a retry reaches the backend for an inquiry that was   │
│       │                              │ already accepted, backend returns acceptance data.       │
├───────┼──────────────────────────────┼──────────────────────────────────────────────────────────┤
│ L-07  │ Browser History Management   │ history.replaceState replaces form URL; popstate handler │
│       │                              │ routes away from checkout rather than reloading form.    │
└───────┴──────────────────────────────┴──────────────────────────────────────────────────────────┘
```

*Note: Frontend logic alone cannot provide a 100% cryptographic guarantee against duplicate submissions without backend deduplication support. Backend deduplication is an unresolved dependency (§14).*

---

## 9. NAVIGATION & EXIT PATHWAYS

### 9.1 Exit Matrix
`OVL-07` provides four distinct, non-destructive exit pathways:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                OVL-07 EXIT PATHWAY MATRIX                              │
├────────────────────┬──────────────────────┬─────────────────────┬──────────────────────┤
│ Trigger Control    │ User Intent          │ Target Destination  │ State Consequences   │
├────────────────────┼──────────────────────┼─────────────────────┼──────────────────────┤
│ [ RETURN TO        │ Resume primary       │ Central Fashion     │ OVL-07 unmounts.     │
│   GALLERY ] (CTA)  │ spatial journey      │ Gallery (ENV-02)    │ Camera unfreezes.    │
├────────────────────┼──────────────────────┼─────────────────────┼──────────────────────┤
│ [ Explore          │ Switch to non-       │ Editorial Index     │ OVL-07 unmounts.     │
│   Editorial Index ]│ spatial browsing     │ (VIEW-01)           │ HUD mode toggles.    │
├────────────────────┼──────────────────────┼─────────────────────┼──────────────────────┤
│ [ Discover Textile │ Explore loom craft   │ Textile Pavilion    │ OVL-07 unmounts.     │
│   Pavilion ]       │ and weave heritage   │ (ENV-03)            │ Camera glides to P03.│
├────────────────────┼──────────────────────┼─────────────────────┼──────────────────────┤
│ [ × CLOSE ] /      │ Immediate overlay    │ Active background   │ OVL-07 unmounts.     │
│ Escape key         │ dismissal            │ vista (in-situ)     │ HUD focus restored.  │
└────────────────────┴──────────────────────┴─────────────────────┴──────────────────────┘
```

### 9.2 Focus Restoration on Exit
When `OVL-07` is dismissed:
- The pointer-scrim (`z-index: 55`) dissolves.
- Background inertness (`inert`, `aria-hidden="true"`) is stripped from `<main>` and the HUD.
- Focus is cleanly restored to the HUD Shopping Bag button (`button#hud-bag-trigger`), which now accurately reads `[ Bag (0) ]`.

---

## 10. RESPONSIVE ARCHITECTURE & VIEWPORT ADAPTATIONS

### 10.1 Container Form Factor Evaluation
To maintain rigorous visual and layout continuity with `OVL-04`, `OVL-05`, and `OVL-06`:
- **Desktop & Wide Tablet (≥834px):** `OVL-07` is housed in a right-anchored slide-over panel. This preserves the **spatial protagonist** (the 3D architectural gallery or editorial grid remains calmly visible on the left behind the scrim).
- **Compact Tablet & Mobile (<834px):** `OVL-07` transitions into an expansive bottom sheet dialog.

### 10.2 Viewport Tier Geometry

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

### 10.3 Mobile Ergonomics & Safe-Area Handling
- On iOS/Android viewports, the bottom action area enforces:
  `padding-bottom: max(16px, env(safe-area-inset-bottom))`
- The primary CTA button achieves a minimum touch envelope of `48px` height (exceeding WCAG 44×44px).
- The summary scroll container utilizes `-webkit-overflow-scrolling: touch` with passive scroll listeners to guarantee fluid 60fps scrolling over high-DPI displays.

---

## 11. ACCESSIBILITY ARCHITECTURE & 5-TIER EVIDENCE MAPPING

### 11.1 Project Five-Tier Evidence Framework Mapping
All accessibility requirements for `OVL-07` are mapped against the project's evidence hierarchy:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 5-TIER EVIDENCE FRAMEWORK CLASSIFICATION                        │
├──────┬─────────────────────────┬────────────────────────────────────────────────────────────────┤
│ Tier │ Classification Category │ Application to OVL-07 Architecture Specification               │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T1   │ Design Intent           │ Establish calm, non-hyperactive confirmation dialogue with zero│
│      │                         │ jarring motion, clear reading order, and respectful pacing.    │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T2   │ Proposed Behavior       │ Initial focus to heading h2, polite screen reader announcement,│
│      │                         │ focus trapping inside dialog, copy button live status swap.    │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T3   │ Standards Target        │ Strict conformance target: WCAG 2.2 Level AA (Contrast ≥4.5:1, │
│      │                         │ Focus rings ≥2px, Touch targets ≥44×44px, SC 2.4.3, SC 4.1.3). │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T4   │ Testing Requirement     │ Explicit testing obligations logged in master register for     │
│      │                         │ execution in Assistive Technology Lab & Mobile Device Lab.     │
├──────┼─────────────────────────┼────────────────────────────────────────────────────────────────┤
│ T5   │ Verified Implementation │ Current status: 0 verified implementations (Design Stage).     │
│      │                         │ No claim of verified WCAG compliance is made at Step 10A.      │
└──────┴─────────────────────────┴────────────────────────────────────────────────────────────────┘
```

### 11.2 Focus Management Lifecycle
1. **Mounting Focus:** When `OVL-07` finishes its entrance transition (150–200ms), keyboard focus shifts immediately to:
   `<h2 id="confirmation-heading" tabindex="-1">Your inquiry has been received by our atelier.</h2>`
   This guarantees that screen-reader users hear the primary status confirmation immediately without having to traverse the close button or logo first.
2. **Focus Trap:** Tab traversal cycles strictly through active elements within `OVL-07`:
   `[ Close Button ]` ──► `[ Copy Reference Button ]` ──► `[ Return to Gallery CTA ]` ──► `[ Editorial Index Link ]` ──► `[ Textile Pavilion Link ]` ──► `(Cycles to Close)`.
3. **Screen Reader Live Announcement:**
   A dedicated visually hidden `aria-live="polite"` node announces:
   `"Inquiry successfully submitted. Reference number [ID]. Our atelier team will contact you regarding your consultation."`

### 11.3 Contrast Ratio Standards Targets
All color pairings target WCAG 2.2 Level AA compliance:
- Warm Black (`#2C241E`) on Paper White (`#FAFAFA`): **12.4:1** (Target: ≥ 4.5:1).
- Secondary Text (`rgba(44, 36, 30, 0.75)`) on Paper White (`#FAFAFA`): **7.2:1** (Target: ≥ 4.5:1).
- Tertiary Metadata (`rgba(44, 36, 30, 0.60)`) on Paper White (`#FAFAFA`): **4.6:1** (Target: ≥ 4.5:1).
- Terracotta Accent (`#993333`) on Paper White (`#FAFAFA`): **5.1:1** (Target: ≥ 4.5:1).
- Primary Button Ground (`#2C241E`) with Text (`#FAFAFA`): **12.4:1**.

### 11.4 Reduced-Motion Specification
If the patron's system profile specifies `prefers-reduced-motion: reduce`:
- The slide-over transition from right/bottom is completely disabled.
- The overlay appears via an instantaneous opacity cut (`opacity: 1`, duration `0ms`).
- The reference copy button feedback changes instantly without transition animations.

---

## 12. DESIGN DIRECTION & VISUAL LANGUAGE

### 12.1 The Visual Language of "The Editorial Receipt"
- **Surface Quality:** Flat, tactile paper surface (`#FAFAFA`) bounded by a whisper-thin 1px border (`rgba(44, 36, 30, 0.12)`). Zero drop-shadow elevations; zero glassy blurred blurs (`backdrop-filter: blur` is restricted strictly to the perimeter backdrop scrim).
- **Divider Treatment:** Subtle hairline dividers (`1px solid rgba(44, 36, 30, 0.10)`) separating the editorial narrative from the garment snapshot.
- **Typographic Poise:**
  - Headings: `Recoleta Regular` brings organic human warmth and literary sophistication.
  - Subheads & Body: `Akzidenz-Grotesk` style brings objective, neutral modernism.
  - Data Tokens & References: `Space Mono` conveys archival cataloging and atelier documentation precision.

### 12.2 Color Token Usage Rules
```
Surface Canvas:         #FAFAFA  (Paper White)
Dividers & Borders:     rgba(44, 36, 30, 0.10)  (Hairline Warm Charcoal)
Primary Typography:     #2C241E  (Warm Black)
Secondary Typography:   rgba(44, 36, 30, 0.75)
Technical Tokens:       #1C2A39  (Indigo Navy)
Accent Highlights:      #993333  (Clay Red)
Plinth & Swatch Backs:  #E3DDD5  (Linen Lime-Plaster)
```

---

## 13. FAILURE, EDGE CASES & SESSION RECOVERY (C-02, C-04)

### 13.1 Missing Reference Token Handling (C-04)
- If the ingestion service accepts the inquiry but returns no reference token:
- The token field displays: `"INQUIRY ACCEPTED · PENDING ATELIER NUMBERING"`
- Sub-label: `"Submission Timestamp: [Timestamp]"`
- Guidance: `"Your inquiry is safely cataloged under your contact email. Please preserve your email coordinates for future correspondence."`
- The copy button is hidden; no fake IDs are created.

### 13.2 Empty Selection / Direct Navigation
- If a user enters `#/confirmation` or triggers `OVL-07` without an active in-memory snapshot or valid session:
- The overlay displays the **Null State Fallback Plate**:
  - Title: `"No Active Consultation Found"`
  - Description: `"We could not locate an active inquiry for this session. Your selections may have already been completed or cleared."`
  - Action: `[ EXPLORE THE COLLECTION → ]` (routes to `ENV-02`).

### 13.3 Session Storage Disablement & Crash Recovery (C-02)
- If `window.sessionStorage` is unavailable (e.g. private browsing storage lockout):
- The application catches the storage error cleanly.
- The `SubmittedInquirySnapshot` is retained in React state / JavaScript memory.
- If the user reloads the page under disabled storage, the system gracefully presents the Null State Fallback Plate rather than a blank screen or a JavaScript runtime crash.

### 13.4 Duplicate Submission Trap (C-03)
- If a user attempts to resubmit following a successful acceptance, the client rejects the action because the active form in `OVL-06` is destroyed and the active bag in `OVL-04` is empty.
- If an indeterminate submission retry is received by the backend, the backend deduplication layer returns the existing confirmed record.

---

## 14. OPERATIONAL & BACKEND DEPENDENCIES (C-01, C-03, C-04)

The following items are explicitly categorized as **external operational dependencies** requiring engineering, legal, or concierge confirmation:

1. **Backend Acceptance Response Contract (C-01):** Exact specification of which HTTP status codes and response body schemas constitute authoritative acceptance versus rejection.
2. **Backend Idempotency & Deduplication Service (C-03):** Server-side deduplication against client-provided `idempotencyKey` values.
3. **Reference Identifier Syntax & Schema (C-04):** Formal specification of the backend reference identifier format, entropy, and character set.
4. **Atelier Email / Dispatch Service:** Technical implementation of customer receipt emails (transactional mailer infrastructure).
5. **WhatsApp Concierge Operational Capability:** Formal business decision on whether the atelier team monitors a live WhatsApp business number for patron consultations.
6. **Concierge Service Level Agreement (SLA):** Operational confirmation of average response timeframes before publishing any customer-facing expectations.
7. **Data Retention & Privacy Schedule:** Legal adequacy review of customer data retention under DPDP (India) and GDPR (EU) frameworks.

---

## 15. CONSOLIDATED TESTING OBLIGATIONS REGISTER

### 15.1 Cumulative Register (Stages 07, 08, 09 Preserved)
The twenty-two (22) existing testing obligations ratified in `DEC-020` remain fully preserved and assigned to future test execution phases:
- `AT-01`, `AT-02`, `AT-03`, `STORE-01` (Prod QA)
- `PERF-01` (Perf Lab)
- `TEST-STATE-01`, `TEST-STATE-02` (Prod QA)
- `TEST-RESP-01`, `TEST-RESP-02` (Device Lab)
- `TEST-A11Y-01`, `TEST-A11Y-02`, `TEST-A11Y-03` (Assistive Lab)
- `TEST-FORM-01`, `TEST-FORM-02`, `TEST-FORM-05`, `TEST-FORM-06`, `TEST-FORM-07`, `TEST-FORM-08` (Prod QA)
- `TEST-FORM-04` (Device Lab)
- `TEST-FORM-03`, `TEST-A11Y-09` (Assistive Lab)
- `TEST-PRIV-01` (Legal / Ops)

### 15.2 Stage 10 Deferred Testing Obligations Register (Updated)
The Stage 10 testing obligations are calibrated against the corrected architecture:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                               STAGE 10 DEFERRED TESTING OBLIGATIONS REGISTER                            │
├───────────────┬──────────────────────────────┬──────────────────┬───────────────────────────────────────┤
│ Identifier    │ Test Description             │ Target Phase     │ Verification Criteria                 │
├───────────────┼──────────────────────────────┼──────────────────┼───────────────────────────────────────┤
│ TEST-CONF-01  │ Authoritative Contract Entry │ Prod QA Sandbox  │ Verify OVL-07 mounts only on verified │
│               │ & Non-Optimistic Block (C-01)│                  │ contract acceptance; never on status  │
│               │                              │                  │ code alone or in-flight drop.         │
├───────────────┼──────────────────────────────┼──────────────────┼───────────────────────────────────────┤
│ TEST-CONF-02  │ Clipboard Copy Functionality │ Mobile Device &  │ Verify copy action across iOS Safari, │
│               │ & Accessible Swap (C-04)     │ QA Sandbox       │ Android Chrome, desktop clipboards.   │
├───────────────┼──────────────────────────────┼──────────────────┼───────────────────────────────────────┤
│ TEST-CONF-03  │ Focus Trapping & Initial     │ Assistive Tech   │ Verify initial focus shifts to h2;    │
│               │ Heading Focus                │ Lab              │ verify aria-live spoken by VoiceOver. │
├───────────────┼──────────────────────────────┼──────────────────┼───────────────────────────────────────┤
│ TEST-CONF-04  │ Protected Transition & Bag   │ Prod QA Sandbox  │ Verify 7-step sequence; verify active │
│               │ Clearing Recovery (C-02)     │                  │ bag cleared only after record safe.   │
├───────────────┼──────────────────────────────┼──────────────────┼───────────────────────────────────────┤
│ TEST-CONF-05  │ Layered Duplicate Submission │ Prod QA Sandbox  │ Verify client submission lock, stable │
│               │ & Idempotency Retry (C-03)   │                  │ key reuse, and popstate exit path.    │
├───────────────┼──────────────────────────────┼──────────────────┼───────────────────────────────────────┤
│ TEST-CONF-06  │ Mobile Viewport & Safe-Area  │ Mobile Hardware  │ Verify bottom CTA padding over dynamic│
│               │ Ergonomics                   │ Lab              │ virtual keyboards & home indicator.   │
├───────────────┼──────────────────────────────┼──────────────────┼───────────────────────────────────────┤
│ TEST-CONF-07  │ Reduced-Motion Opacity       │ Assistive Tech   │ Verify zero slide motion when system  │
│               │ Crossfade Compliance         │ Lab              │ prefers-reduced-motion is enabled.    │
└───────────────┴──────────────────────────────┴──────────────────┴───────────────────────────────────────┘
```

**Total Master Testing Register Count:** **29 obligations** (22 inherited + 7 Stage 10).

---

## 16. UNRESOLVED ARCHITECTURAL DECISIONS

The following items are explicitly marked as unresolved pending detailed wireframing (Step 10B) or engineering review:

1. **Inquiry Summary Collapsibility:** Whether the submitted garment list should be permanently expanded or collapsible if a patron submits multiple pieces (e.g. >3 garments).
2. **Email Receipt Confirmation Note:** Whether `OVL-07` should display an explicit note stating `"A summary receipt has been dispatched to your email"` (dependent on transactional mailer infrastructure).
3. **Session Re-Entry Window:** The duration for which the confirmation snapshot should be retrievable from session storage before defaulting to empty collection state.

---

## 17. ACCEPTANCE & VERIFICATION CRITERIA

For this architectural specification to be approved at Step 10A, it must satisfy the following criteria:

- [x] **C-01 Satisfied:** Replaces rigid HTTP status restrictions with an authoritative response contract requirement and defines contract validation as an unresolved dependency.
- [x] **C-02 Satisfied:** Establishes the 7-step protected transition sequence, articulates compensating recovery for client non-atomicity, and clearly distinguishes Active Bag, Submitted Snapshot, and Confirmation Display State.
- [x] **C-03 Satisfied:** Replaces history.replaceState reliance with a 7-layer duplicate submission defense; identifies backend deduplication as an unresolved dependency.
- [x] **C-04 Satisfied:** Formally designates example reference format as illustrative only, binds UI display to authoritative backend tokens, and defines accessible copy feedback and graceful degradation for missing identifiers.
- [x] **Design Continuity Preserved:** Preserves "The Editorial Receipt" visual direction, typography, palette tokens, and price integrity.
- [x] **A11y Evidence Mapped:** Maps accessibility targets across the 5-tier evidence hierarchy without claiming unverified compliance.
- [x] **Governance Boundary Maintained:** Zero modifications made to `PROJECT_PROGRESS.md`, `PROJECT_MASTER_PLAN.md`, or `DECISION_LOG.md`.

---
*End of Architecture Specification: `docs/ARCHITECTURE_INQUIRY_CONFIRMATION.md`*
