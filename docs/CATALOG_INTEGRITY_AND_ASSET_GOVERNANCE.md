# MITTIKĀ — CATALOG INTEGRITY & VISUAL ASSET GOVERNANCE

**Document Version:** 1.0  
**Status:** Formalized & Active  
**Scope:** Catalog Data Integrity, Image Association Audit & Asset Governance Protocol  
**Repository:** `D:\Portfolio projects\Mittika\WEBSITE`  
**Execution Date:** December 1, 2026  
**Auditor:** Content Integrity & Asset Architecture Team  

---

## 1. EXECUTIVE SUMMARY

An exhaustive audit of `src/data/catalog.ts`, `src/data/textiles.ts`, and the `/public/assets/` storage tree was conducted to evaluate the fidelity, coherence, and safety of the MITTIKĀ catalog.

### Key Audit Findings:
1. **Catalog Exhibit Count:** Exactly 5 catalog exhibits exist in `GARMENT_CATALOG`. All 5 IDs (`exhibit-01` through `exhibit-05`) and accession numbers are unique.
2. **Pricing State Contradiction Resolved:** All 5 exhibits previously had `price = null`, `valuation = null`, and `display = 'Price awaiting confirmation'`, while paradoxically declaring `pricing.state = 'CONFIRMED'`. This logical contradiction has been reconciled by introducing and assigning `'AWAITING_CONFIRMATION'` across all entries and type definitions.
3. **Visual Discrepancies in Working Imagery:** 4 of the 5 catalog entries exhibit noticeable discrepancies between the garment title/silhouette and the physical garments depicted in the working studio photographs.
4. **Secondary Image Clashes:** Several secondary model photographs depict garments that contradict the catalog entry (e.g., Exhibit 02 red silk suit paired with an ivory kurta model photo; Exhibit 04 shirt paired with an indigo dress model photo). These secondary images remain suppressed in the Act 05 curatorial UI to protect visitors from misleading associations.
5. **Craft Attribution Discrepancies:** Linked parent textile specimens in `src/data/textiles.ts` do not fully align in craft technique with the linked garment entries (e.g., Exhibit 03 claims to be dense twill, but its linked parent specimen is a quilted running-stitch Kantha).
6. **Rendering Safeguards Active:** The UI strictly enforces unconfirmed notices (`WORKING CATALOG IMAGE · DETAILS UNCONFIRMED` and `PRICE AWAITING CONFIRMATION`).

---

## 2. IMAGE ASSOCIATION AUDIT TABLE

Every image asset currently mapped to the catalog was inspected against its visual contents:

| Catalog ID | Garment Title | Category | Assigned Image Filename | Visible Garment in Photograph | Discrepancy Analysis | Association Confidence | Governance Status |
|---|---|---|---|---|---|---|---|
| `exhibit-01` | Architectural Indigo Tailored Coat | `COATS` | `indigo-slub-suit.png` | Dark indigo tailored suit blazer with rust-piped lapel over ivory shirt. | Title designates a "Mandarin Coat", but the photograph depicts a tailored Western suit jacket/blazer with standard notch lapels. | **Moderate** (60%) | `AWAITING_CONFIRMATION` |
| `exhibit-02` | Matka Silk Structured Tunic | `TUNICS` | `red-matka-silk-suit.png` | Crimson/red tailored 3-piece women's pantsuit (blazer, vest, trousers). | **Major Discrepancy:** The catalog title specifies an "Architectural Box Tunic", but the photograph depicts a tailored 3-piece suit with blazer and trousers. | **Low** (25%) | `DISCREPANCY_FLAGGED` |
| `exhibit-03` | Loom-Twill Sculpted Trouser & Vest | `TROUSERS` | `burgundy-tailored-suit.png` | Lower half / waist-down crop of red/burgundy tailored flared trousers with matching vest hem. | The photograph depicts high-waisted red/burgundy flared suit trousers. Matches category (`TROUSERS`), but lacks standalone product representation. | **Moderate** (55%) | `AWAITING_CONFIRMATION` |
| `exhibit-04` | Handloom Indigo Mandarin Shirt | `TUNICS` | `mandarin-collar-shirt.png` | Dark indigo woven button-up shirt with mandarin/band collar and rust cuff trims. | Photograph visually matches the title and silhouette description (mandarin collar, button-up shirt). | **High** (85%) | `AWAITING_CONFIRMATION` |
| `exhibit-05` | Navy Tweed Kimono Overcoat | `COATS` | `navy-tweed-suit.png` | Lower torso and trousers of a dark navy suit with hands in pockets. | **Major Discrepancy:** Title specifies a "Monumental Kimono Overcoat", but photograph depicts the lower trousers and hands of a navy suit. Overcoat upper silhouette is missing. | **Low** (20%) | `DISCREPANCY_FLAGGED` |

---

## 3. SECONDARY IMAGE AUDIT

Inspection of secondary asset mappings revealed critical inconsistencies:

| Catalog ID | Secondary Image Key | Filename | Depicted Subject | Inconsistency Description | Rendering Policy |
|---|---|---|---|---|---|
| `exhibit-01` | `modelImage` | `earthy-editorial-portrait.png` | Female model headshot/portrait in neutral linen. | Neutral editorial portrait; does not show the indigo coat clearly. | Suppressed in Act 05. |
| `exhibit-02` | `modelImage` | `textured-ivory-kurta.png` | Model wearing textured ivory khadi kurta. | **Direct Contradiction:** Exhibit 02 is a red matka silk garment; the model image depicts an unbleached ivory cotton kurta. | Suppressed in Act 05. |
| `exhibit-02` | `detailImage` | `crimson-silk-texture.png` | Macro red silk weave texture. | Aesthetically aligned colorway, unconfirmed weave origin. | Suppressed in Act 05. |
| `exhibit-03` | `detailImage` | `red-draped-fabric.png` | Draped crimson cloth macro. | Cloth swatch; does not show trouser hardware or pocket construction. | Suppressed in Act 05. |
| `exhibit-04` | `modelImage` | `indigo-woven-dress.png` | Model wearing draped indigo dress. | **Direct Contradiction:** Exhibit 04 is a men's/unisex mandarin collar shirt; the model image depicts a woman's woven dress. | Suppressed in Act 05. |
| `exhibit-05` | `detailImage` | `navy-suit-detail.png` | Lapel and chest pocket of navy suit. | Duplicate asset (identical to `exhibit-01` detail image). | Suppressed in Act 05. |

**Policy Enforcement:** Secondary images (`detailImage`, `modelImage`) must remain suppressed from catalog cards until officially verified companion asset sets are ingested.

---

## 4. CRAFT SPECIFICATION & TEXTILE SPECIMEN AUDIT

Cross-referencing `GARMENT_CATALOG` (`src/data/catalog.ts`) and `TEXTILE_SPECIMENS` (`src/data/textiles.ts`) revealed structural and narrative inconsistencies:

1. **Exhibit 01 $\rightarrow$ Specimen 01:**
   - Garment: *Bengal Handspun 20s Desi Cotton Twill* (380 GSM, 2/2 Pit-Loom Twill).
   - Textile: *Bengal Handspun 20s Desi Cotton Twill* (380 GSM, Dense 2/2 Pit-Loom Twill).
   - **Status:** Coherent draft relationship. Linkage verified in data model.
2. **Exhibit 02 $\rightarrow$ Specimen 03:**
   - Garment: *Raw Reeled Matka Silk · Natural Rust* (260 GSM, Plain Weave).
   - Textile: *Wild Reeled Murshidabad Matka Silk* (260 GSM, Textured Plain Weave).
   - **Status:** Coherent draft relationship.
3. **Exhibit 03 $\rightarrow$ Specimen 04 (Discrepancy Flagged):**
   - Garment: *Heavyweight Desi Khadi Twill · Charcoal* (410 GSM, Double-Twist Dense Pit Twill).
   - Textile: *Ancestral Running-Stitch Kantha Quilt* (340 GSM, Layered Quilted Running-Stitch Kantha, `embroidered-kantha.png`).
   - **Conflict:** A tailored cotton twill trouser is cross-linked to a multi-ply quilted Kantha blanket specimen.
4. **Exhibit 04 $\rightarrow$ Specimen 02 (Discrepancy Flagged):**
   - Garment: *Fine Hand-Spun Bengal Khadi* (180 GSM, 60s Fine Handspun Plain Weave).
   - Textile: *Fine Muslin Jamdani Supplementary Weft* (85 GSM, Discontinuous Supplementary Weft Jamdani with bamboo needle inlay).
   - **Conflict:** A plain weave khadi shirt is cross-linked to an ultralight Jamdani muslin specimen with supplementary bamboo inlays.
5. **Exhibit 05 $\rightarrow$ Specimen 01:**
   - Garment: *Textured Tweed Khadi with Rust Accents* (440 GSM, Slub Tweed Handloom Twill).
   - Textile: *Bengal Handspun 20s Desi Cotton Twill* (380 GSM).
   - **Status:** Coherent fiber family (both Phulia indigo cotton), but weights differ (440 GSM vs 380 GSM).

---

## 5. PRICING STATE GOVERNANCE POLICY

### 5.1 The Logical Contradiction
Prior to Stage 5.3, the catalog data exhibited an invalid state:
```ts
price: null,
formattedPrice: 'Price awaiting confirmation',
pricing: {
  valuation: null,
  display: 'Price awaiting confirmation',
  state: 'CONFIRMED' // INVALID STATE: null price cannot be "CONFIRMED"
}
```

### 5.2 Formalized State Model
A mathematically consistent state machine was established:

$$\text{price} = \text{null} \implies \text{pricing.state} \in \{\text{'AWAITING\_CONFIRMATION'}, \text{'ON\_INQUIRY'}, \text{'ATELIER\_QUEUE'}\}$$

$$\text{pricing.state} = \text{'CONFIRMED'} \implies \text{price} \in \mathbb{R}^+ \land \text{valuation} \in \mathbb{R}^+$$

### 5.3 Policy Rules:
1. **Rule P1 (No Phantom Zeros):** A null price must NEVER evaluate to `0`, free, or complimentary.
2. **Rule P2 (No Fabricated Prices):** Under no circumstance may an agent, developer, or automated script invent numerical prices for Mittka garments.
3. **Rule P3 (Truthful Display):** When `price === null`, the display label must strictly read `"Price awaiting confirmation"`.
4. **Rule P4 (Inquiry Resilience):** The Inquiry Folio (`BagContext`) must calculate valuations safely: if any item has `price === null`, the total valuation string must report `"VALUATION PENDING MITTKA CONFIRMATION"` and never display a partial or misleading dollar/rupee figure.

---

## 6. CONTENT VERIFICATION STATUS POLICY

To track provenance without introducing a heavy CMS, the following minimal, backward-compatible type was formalized in `src/types/index.ts`:

```ts
export type ContentVerificationStatus = 'DRAFT' | 'AWAITING_CONFIRMATION' | 'VERIFIED';
```

### Verification Criteria:
- **`DRAFT`:** Preliminary placeholder text or speculative development mockup.
- **`AWAITING_CONFIRMATION`:** Synthesized from working notes or studio photography, but pending signed archive approval from the Mittka atelier. (All 5 current exhibits are classified here).
- **`VERIFIED`:** Formally confirmed by Mittka atelier against physical production garments, approved tech packs, and certified fabric mill records. (Zero current exhibits meet this bar).

---

## 7. ASSET GOVERNANCE & PHOTOGRAPHY REPLACEMENT PROTOCOL

### 7.1 Canonical Asset Naming Convention
When official photography is delivered by the atelier, files must follow this deterministic schema:

```
mittika_[category]_[exhibitId]_[view]_[colorway].[ext]
```

**Examples:**
- Primary plate: `mittika_coat_exhibit-01_primary_indigo.png`
- Detail plate: `mittika_coat_exhibit-01_detail-collar_indigo.png`
- Model plate: `mittika_coat_exhibit-01_model-full_indigo.png`
- Textile macro: `mittika_textile_specimen-01_macro-weave_indigo.png`

### 7.2 Dimensional & Format Standards
| Asset Role | Preferred Aspect Ratio | Min Resolution | Format | Max File Size | Color Space |
|---|---|---|---|---|---|
| **Exhibit Primary Plate** | 3:4 Portrait | 1200 × 1600 px | WebP / PNG / JPG | $\le 400\text{ KB}$ | sRGB |
| **Exhibit Detail Inset** | 1:1 Square | 1000 × 1000 px | WebP / PNG / JPG | $\le 300\text{ KB}$ | sRGB |
| **Editorial Model Plate** | 3:4 Portrait | 1200 × 1600 px | WebP / PNG / JPG | $\le 450\text{ KB}$ | sRGB |
| **Textile Macro Swatch** | 1:1 Square | 1200 × 1200 px | WebP / PNG / JPG | $\le 350\text{ KB}$ | sRGB |
| **Spatial Vista Background**| 16:9 Landscape | 1920 × 1080 px | WebP / JPG | $\le 500\text{ KB}$ | sRGB |

### 7.3 Step-by-Step Replacement Protocol:
1. **Physical Match Verification:** Visually confirm that the photograph matches the exact garment title, silhouette, colorway, and collar/lapel structure.
2. **Quality Audit:** Verify resolution ($\ge 1200\text{px}$ vertical), aspect ratio (3:4), color profile (sRGB), and optimization ($\le 400\text{KB}$).
3. **Staging:** Place optimized assets in `public/assets/garments/` following the naming convention.
4. **Catalog Mapping:** Update `images.primary`, `images.detail`, and `images.model` in `src/data/catalog.ts`.
5. **Safeguard Promotion:** Only after signed confirmation from Mittka may the `verificationStatus` be updated to `'VERIFIED'` and the `WORKING CATALOG IMAGE` notice badge removed.

---

## 8. REMAINING UNRESOLVED ISSUES

1. **Exhibit 05 Upper Garment Photography Missing:** `exhibit-05` ("Navy Tweed Kimono Overcoat") currently maps to `navy-tweed-suit.png`, which depicts only trousers and a waistline. Photography showing the actual monumental kimono overcoat silhouette is urgently required from the atelier.
2. **Exhibit 02 Silhouette Discrepancy:** `exhibit-02` ("Matka Silk Structured Tunic") maps to a full 3-piece tailored suit. The atelier must either supply tunic photography or officially update the catalog title and category to "Matka Silk 3-Piece Tailored Suit".
3. **Textile-Garment Cross-Attribution:** Cross-references between Exhibit 03 (Twill Trousers) and Specimen 04 (Kantha Quilt), and between Exhibit 04 (Khadi Shirt) and Specimen 02 (Jamdani Muslin) must be reconciled by the curatorial team.
4. **Physical Valuation Confirmation:** Commercial pricing for all 5 exhibits remains unconfirmed and locked behind inquiry protection.
