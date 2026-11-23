# ARCHITECTURE SPECIFICATION: TEXTILE PAVILION (`ENV-03`)
**MITTIKĀ — Spatial Fashion Editorial & Curatorial Commerce Website**

```
Document Identifier:    docs/TEXTILE_PAVILION_EXPERIENCE_ARCHITECTURE.md
Project Stage:          Stage 03 — UI/UX Design
Task:                   Task 03 — Screen & Interaction Wireframes
Step:                   Step 11A — Textile Pavilion Experience & Interaction Architecture
Document Classification: Experience, Spatial & Interaction Architecture Specification
Authoritative Upstream: docs/EXPERIENCE_BLUEPRINT.md (§2, §4.C, §12)
                        docs/SCREEN_INTERACTION_INVENTORY.md (ENV-03, OVL-03)
                        docs/DESIGN_FOUNDATION.md (§1, §2, §3, §4)
                        docs/DESIGN_SYSTEM_SPECIFICATION.md (§1, §2, §3, §5)
                        docs/DECISION_LOG.md (DEC-005, DEC-007, DEC-008, DEC-012, DEC-022)
Status:                 STAGE 11A ARCHITECTURAL SPECIFICATION (PENDING REVIEW)
Date of Authoring:      2026-11-22
```

---

## 1. EXECUTIVE ARCHITECTURAL SUMMARY

The **Textile Pavilion (`ENV-03`)** is the cultural and tactile core of the MITTIKĀ digital flagship. While conventional luxury and fashion platforms treat textiles as technical bullet points within a product specification table, MITTIKĀ elevates fabric, loom craftsmanship, and hand-spun provenance into an autonomous spatial sanctuary.

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                               MITTIKĀ ARCHITECTURAL AXIS                          │
├─────────────────────────┬─────────────────────────┬───────────────────────────────┤
│  ENV-01: ENTRANCE       │  ENV-02: GALLERY        │  ENV-03: TEXTILE PAVILION     │
│  The Threshold Portal   │  The Fashion Sanctuary  │  The Material Sanctuary       │
│  Atmospheric arrival &  │  Garment-led discovery; │  Textile-led discovery;       │
│  curatorial orientation │  silhouette, cut, fit,  │  weave macro, fiber origin,   │
│  into brand stillness.  │  in-situ commerce.      │  loom craft, tactile lineage. │
└─────────────────────────┴─────────────────────────┴───────────────────────────────┘
```

In `ENV-03`, the textile itself is the undisputed protagonist. Architectural lighting, spatial framing, sound design, camera transitions, and typographic rhythm exist solely to amplify the tactile surface of the weave. The visitor is invited to slow down—to inspect the natural slub of hand-spun cotton, the translucent geometric float of Jamdani extra-weft motifs, the organic crinkle of tussar and matka silks, and the subtle variations of fermentation-dyed indigo.

Crucially, `ENV-03` is not an isolated academic museum. It serves as an organic, non-destructive gateway to commerce. Every textile exhibit directly references the bespoke garments constructed from that cloth, allowing visitors to transition smoothly between material contemplation, garment inspection (`OVL-02`), and the approved non-transactional inquiry workflow (`OVL-04` through `OVL-07`) without jarring context shifts or data loss.

---

## 2. EXPERIENCE POSITIONING & DIFFERENTIATION

To prevent experiential overlap or structural redundancy within the spatial environment, a strict functional and experiential demarcation is maintained between `ENV-02` (Central Fashion Gallery) and `ENV-03` (Textile Pavilion):

```
┌─────────────────────────────┬───────────────────────────────┬───────────────────────────────┐
│ DIMENSION                   │ ENV-02: CENTRAL FASHION       │ ENV-03: TEXTILE PAVILION      │
│                             │ GALLERY                       │                               │
├─────────────────────────────┼───────────────────────────────┼───────────────────────────────┤
│ Experiential Anchor         │ Fashion-Led Exploration       │ Textile-Led Exploration       │
├─────────────────────────────┼───────────────────────────────┼───────────────────────────────┤
│ Primary Protagonist         │ The Tailored Garment          │ The Raw Woven Textile & Craft │
├─────────────────────────────┼───────────────────────────────┼───────────────────────────────┤
│ Focal Scale                 │ Macro to Full-Length Human    │ Micro to Tactile Swatch       │
│                             │ Proportion (Silhouette & Fit) │ (Yarn, Weft, Slub, Stitch)    │
├─────────────────────────────┼───────────────────────────────┼───────────────────────────────┤
│ Spatial Metaphor            │ Sunlit Monumental Colonnade   │ Sunken Tactile Atrium &       │
│                             │ with Elevated Mannequin Plinths│ Material Archive              │
├─────────────────────────────┼───────────────────────────────┼───────────────────────────────┤
│ Visitor Mindset             │ Aesthetic curation & tailored │ Material contemplation, craft │
│                             │ acquisition ("How does it wear│ appreciation ("How is it born │
│                             │ and drape on the body?")      │ and what is its tactile soul?")│
├─────────────────────────────┼───────────────────────────────┼───────────────────────────────┤
│ Primary Detail Surface      │ OVL-02: Contextual PDP Drawer │ OVL-03: Contextual Textile    │
│                             │ (Sizes, Line Items, Add-to-Bag)│ Detail Sheet (Weave & Loom)   │
├─────────────────────────────┼───────────────────────────────┼───────────────────────────────┤
│ Secondary Bridge            │ "Textile Lineage" link routes │ "Tailored Manifestations"     │
│                             │ from PDP into ENV-03 exhibit. │ link opens garments in OVL-02.│
└─────────────────────────────┴───────────────────────────────┴───────────────────────────────┘
```

`ENV-03` rejects the aesthetics of commercial e-commerce fabric swatches (tiny clickable thumbnail circles) and academic digital museums (sterile 2D text documents). Instead, it embodies a **Curated Spatial Material Archive**—tactile, spatial, architectural, and deeply connected to human hands.

---

## 3. ARCHITECTURAL EXPLORATION (THREE CONCEPTS)

To establish the optimal spatial and interaction model, three distinct spatial concepts were developed and evaluated.

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│ CONCEPT 1: The Processional Loom Arcade (Linear Colonnade)                       │
│ Grand axial corridor flanked by towering vertical loom frames and warp threads.   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ CONCEPT 2: The Weaver's Atrium & Tactile Plinths (Radial Material Rotunda)       │
│ Sunken circular earthen courtyard with raked-light fabric plinths around a void. │
├───────────────────────────────────────────────────────────────────────────────────┤
│ CONCEPT 3: The Tactile Archive & Lightbox Broadsheet (Archival Lab Hybrid)       │
│ Contemporary conservation gallery with illuminated horizontal specimen drawers.   │
└───────────────────────────────────────────────────────────────────────────────────┘
```

### Concept 1: The Processional Loom Arcade (Linear Colonnade)
- **Spatial Metaphor:** A monumental, axial arcade structured like a living traditional pit-loom shed. Colossal vertical warp threads stretch from floor to ceiling, creating a rhythmic colonnade of light and shadow in warm limestone (`#E3DDD5`).
- **Visitor Journey:** Strictly linear progression along a 50-meter camera track. The visitor traverses through sequential craft stations: Raw Fiber & Spun Yarn → Vat Dyeing & Indigo Fermentation → The Loom Shed (Jamdani & Handloom) → Surface Craft (Kantha Stitching) → Finished Draped Bolts.
- **Textile Presentation:** 4-meter suspended lengths of fabric hang vertically from architectural cedar crossbeams, undulating gently in an ambient digital breeze.
- **Interaction Model:** Dolly-forward camera along the central axis with click-to-halt triggers at each bay. Selecting a bay rotates the camera 90 degrees to face the suspended textile.
- **Garment Relationship:** At the end of each bay, a minimalist brass rail displays the garment cut from that textile.
- **Evaluation:** Poetic and dramatic, but rigid. Non-linear navigation is cumbersome; mobile adaptation requires flattening into a long vertical scroll; camera travel distances introduce rendering and draw-call overhead.

### Concept 2: The Weaver's Atrium & Tactile Plinths (Centric Radial Sanctuary)
- **Spatial Metaphor:** A sunken earthen rotunda carved from monolithic lime-plaster, illuminated by a central overhead lightwell. The perimeter is lined with five low, chisel-finished Linen stone plinths (`#E3DDD5`), each presenting a sculpted volume of raw textile.
- **Visitor Journey:** Centric, non-linear orientation. The visitor arrives at the center of the atrium. All textile traditions are simultaneously visible at 360 degrees. The visitor rotates or clicks any plinth to glide the camera into an intimate, high-definition inspection station.
- **Textile Presentation:** Textiles are presented horizontally and draped organically across low stone pedestals, illuminated by low-angle raking light that casts deep micro-shadows along the warp, weft, and embroidery threads.
- **Interaction Model:** Orbital camera rotation around the central lightwell. Single-click glides smoothly into plinth focus (`GSAP` ease), elevating the tactile swatch and triggering the contextual **Textile Detail Sheet (`OVL-03`)**.
- **Garment Relationship:** The detail sheet houses a dedicated "Tailored Manifestations" section with direct visual plates linking to the associated garments. Selecting a garment launches the PDP drawer (`OVL-02`) directly over the ambient space.
- **Evaluation:** Exceptional orientation and legibility. Camera travel is compact and performant. Highly intuitive non-linear discovery. Translates flawlessly to mobile as an horizontal tactile swatch carousel.

### Concept 3: The Tactile Archive & Lightbox Broadsheet (Archival Lab Hybrid)
- **Spatial Metaphor:** A contemporary textile conservation library and research laboratory. High-key paper gallery (`#FAFAFA`) featuring floating horizontal glass-topped specimen tables and illuminated vertical lightboxes.
- **Visitor Journey:** Research-oriented discovery. Visitors interact with illuminated specimen drawers, examining microscopic fiber structures, yarn counts, botanical dye formulas, and historical region maps.
- **Textile Presentation:** Backlit macro swatches with interactive multi-spectral lighting toggles (Normal Light, Raking Light, Transmitted Backlight) to expose yarn density and sheer weave voids.
- **Interaction Model:** Grid-to-table camera zoom with modular paneled interfaces. Includes layer-isolation tools (e.g. toggling extra-weft motif threads on/off).
- **Garment Relationship:** Garments are treated as case studies linked via catalog reference numbers.
- **Evaluation:** Intellectually rigorous and technically informative, but emotionally sterile. It risks alienating luxury fashion patrons by feeling clinical, laboratory-like, or academic rather than poetic, sensory, and luxurious. High technical complexity for multi-spectral shaders.

---

## 4. ARCHITECTURAL CONCEPT DECISION MATRIX

The three concepts were scored across twelve architectural criteria on a 1–5 scale (1 = Poor / Risky, 5 = Exceptional / Robust):

| Evaluation Criteria | Weight | Concept 1: Loom Arcade | Concept 2: Weaver's Atrium | Concept 3: Tactile Archive |
|---|---|---|---|---|
| **Spatial Metaphor & Brand Poetry** | 10% | 4.8 | **4.9** | 3.2 |
| **Material & Textile Protagonism** | 15% | 4.2 | **5.0** | 4.6 |
| **Non-Linear Visitor Freedom** | 10% | 2.5 | **4.8** | 4.2 |
| **Camera Choreography Simplicity** | 10% | 3.0 | **4.8** | 3.5 |
| **Commerce & Garment Bridge** | 15% | 3.8 | **4.7** | 3.6 |
| **Interaction Ergonomics (Desktop)**| 10% | 3.5 | **4.8** | 4.0 |
| **Mobile Ergonomic Translation** | 10% | 2.8 | **5.0** | 3.2 |
| **WebGL Performance & Draw Calls** | 10% | 2.6 | **4.6** | 3.4 |
| **Non-WebGL Fallback Parity** | 5% | 3.0 | **4.9** | 4.2 |
| **Accessibility Compliance Feasibility**| 5% | 3.2 | **4.8** | 3.8 |
| **Technical Implementation Risk** | 5% | 2.5 | **4.7** | 2.8 |
| **Inquiry Pipeline Continuity** | 5% | 4.0 | **5.0** | 4.0 |
| **WEIGHTED TOTAL SCORE** | **100%** | **3.39 / 5.0** | **4.83 / 5.0** | **3.82 / 5.0** |

---

## 5. RECOMMENDED ARCHITECTURE: THE WEAVER’S ATRIUM

**Selected Concept:** **Concept 2 — The Weaver's Atrium & Tactile Plinths**.

### Architectural Justification:
1. **Sensory & Poetic Superiority:** The sunken rotunda with low-angle raking sunlight provides the most truthful physical simulation of textile contemplation. Textiles are tactile objects meant to be seen from above and in profile, not just as vertical wallpaper.
2. **Superior Spatial Orientation:** By arranging exhibits radially around a central architectural anchor (the Lightwell Void), visitors are never lost in deep spatial hierarchies. They can immediately perceive the breadth of the archive (Indigo, Jamdani, Kantha, Matka Silk, Ivory Linen) from their arrival position.
3. **Optimized Camera Geometry:** Camera movements are constrained to radial sweeps ($r = 6.5\text{m}$) and tight plinth zooms ($r = 1.8\text{m}$). This prevents long-distance scene traversal, eliminates motion sickness, and dramatically reduces runtime WebGL occlusion culling calculations.
4. **Natural Mobile Adaptation:** On touchscreens, the radial plinth arrangement maps natively to a horizontal, full-viewport swipeable swatch carousel with tactile snap points, preserving 1:1 parity with desktop intent without awkward 3D joystick controls.
5. **Seamless Commerce Integration:** Selecting an exhibit immediately surfaces the contextual **Textile Detail Sheet (`OVL-03`)**, which anchors craft storytelling while presenting the tailored garments born from that cloth with direct bridges into `OVL-02` (PDP) and `OVL-04` (Bag).

---

## 6. SPATIAL ARCHITECTURE & COMPOSITION

```
                     ┌───────────────────────────────────────┐
                     │         NORTH: JAMDAANI PLINTH        │
                     │       (Delicate Floral Muslin)        │
                     └──────────────────┬────────────────────┘
                                        │
                                        │
  ┌───────────────────────────┐         │         ┌───────────────────────────┐
  │   WEST: KANTHA PLINTH     │         ▼         │  EAST: INDIGO DYE PLINTH  │
  │ (Embroidered Silk Stitches│  ◄── [CENTRAL] ──►│  (Handloom Slub & Ferment)│
  │   & Narrative Motifs)     │     [LIGHTWELL]   │                           │
  └───────────────────────────┘     [  VOID   ]   └───────────────────────────┘
                                        ▲
                                        │
                                        │
                     ┌──────────────────┴────────────────────┐
                     │       SOUTH: MATKA SILK PLINTH        │
                     │     (Raw Earthen Slub & Crimson)      │
                     └───────────────────────────────────────┘
                                        ▲
                                        │
                            [ ARRIVAL THRESHOLD PORTAL ]
                            (Camera Entry: +Z Axis, Y: 1.6m)
```

### 6.1 Spatial Zones & Coordinate Map
The Pavilion is modeled as a circular chamber with a 14-meter internal diameter, enclosed by warm plaster walls (`#E3DDD5`) and an open ocular ceiling:

1. **Zone 0: Arrival Threshold Portal (`0.0, 1.6, 6.5`):**
   - Camera arrival point upon entering `ENV-03` via HUD Wayfinder or Gallery portal.
   - Quiet vista framed by low architectural portal jambs; central lightwell illuminated; all 4 plinths visible in atmospheric depth.
2. **Zone 1: Central Lightwell Void (`0.0, 0.0, 0.0`):**
   - Architectural anchor. A shallow circular reflection pool or raked sand bed that diffuses skylight across the floor plane.
3. **Zone 2: North Plinth — The Jamdani Loom (`0.0, 0.8, -4.5`):**
   - Fine, sheer handloom cotton muslin with floating floral geometric extra-weft motifs woven by hand.
4. **Zone 3: East Plinth — The Indigo Fermentation (`4.5, 0.8, 0.0`):**
   - Raw, deep-indigo slub cotton; hand-dipped yarn skeins; rich color stratification from 16 dip cycles.
5. **Zone 4: South-East Plinth — The Matka & Tussar Silk (`3.2, 0.8, 3.2`):**
   - Crimson and burgundy raw slub silk; earthen, tactile, irregular texture with natural luster.
6. **Zone 5: West Plinth — The Kantha Embroideries (`-4.5, 0.8, 0.0`):**
   - Hand-stitched running embroidery on tussar and khadi; undulating fabric ripple created by stitch tension.
7. **Zone 6: South-West Plinth — The Ivory & Fine Linen (`-3.2, 0.8, 3.2`):**
   - Unbleached hand-spun organic cotton and linen; raw slub imperfections; quiet breathability.

### 6.2 Spatial Hierarchy & Lighting Choreography
- **Atmospheric Key Light:** Directional warm light ($3400\text{K}$) pouring at a 32-degree rake angle through the central ceiling ocular opening.
- **Raking Light Simulation:** Each plinth features a dedicated, low-angle raking spot light ($3000\text{K}$, intensity $0.65$) that skims the fabric surface, casting micro-shadows behind yarn slubs, extra-weft brocades, and Kantha stitch ridges.
- **Ambient Fill:** Soft, neutral bounce light ($L \approx 0.72$, matching `#E3DDD5` Linen) ensuring deep shadow regions remain perceivable and legible without pitch-black occlusion.

---

## 7. VISITOR EXPERIENCE JOURNEY

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                                VISITOR JOURNEY FLOW                               │
├───────────────────────────────────────────────────────────────────────────────────┤
│                                                                                   │
│  [ STEP 1: ARRIVAL & VISTA ]                                                      │
│  • Visitor navigates from HUD Wayfinder ("❖ TEXTILES") or Gallery portal.        │
│  • Camera glides into Zone 0; ambient spatial audio crossfades to loom resonance. │
│  • HUD Wayfinder indicates active section: "❖ TEXTILE PAVILION ▾".               │
│                                                                                   │
│  [ STEP 2: RADIAL ARCHIVE SURVEY ]                                                │
│  • Visitor pans camera or reviews subtle architectural markers above plinths.     │
│  • Keyboard users tab sequentially through plinth anchor points.                  │
│                                                                                   │
│  [ STEP 3: PLINTH FOCUS & MACRO INSPECTION ]                                      │
│  • Visitor clicks or activates a textile plinth (e.g. "01 JAMDANI WEAVE").        │
│  • Camera smoothly glides into intimate 3/4 macro framing (1.8m distance).        │
│  • Ambient background dims 25%; raking light focuses on fabric relief.            │
│  • Textile Detail Sheet (OVL-03) slides out from the right viewport edge.         │
│                                                                                   │
│  [ STEP 4: CRAFT & MATERIAL CONTEMPLATION ]                                       │
│  • In OVL-03, visitor reviews verified provenance, fiber makeup, and technique.   │
│  • Visitor explores high-resolution macro weave imagery (interactive zoom).       │
│                                                                                   │
│  [ STEP 5: GARMENT CONNECTION OR ARCHIVE CONTINUATION ]                           │
│  ├── OPTION A: Explore Tailored Garment                                           │
│  │   • Visitor selects associated garment card in OVL-03 ("Mandarin Slub Shirt"). │
│  │   • OVL-03 transitions smoothly to OVL-02 (Contextual PDP Drawer).             │
│  │   • Garment sizing, line item review, and Add-to-Bag become active.            │
│  │                                                                                │
│  ├── OPTION B: Next Textile Exploration                                           │
│  │   • Visitor clicks "[ Next Exhibit: Indigo Vat → ]" or selects a new plinth.   │
│  │   • Camera glides directly from plinth to plinth; OVL-03 updates content.      │
│  │                                                                                │
│  └── OPTION C: Return to Pavilion Vista                                           │
│      • Visitor clicks "[ × Close Sheet ]" or presses Escape.                      │
│      • OVL-03 retracts; camera glides back to central arrival vista (Zone 0).     │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘
```

---

## 8. INFORMATION ARCHITECTURE & CONTENT HIERARCHY

The Textile Pavilion information architecture ensures that cultural provenance and technical fabric truth precede commercialization:

```
TEXTILE PAVILION INFORMATION HIERARCHY
│
├── 1. PAVILION LEVEL (Spatial Environment ENV-03)
│   ├── Environment Title: "TEXTILE PAVILION"
│   ├── Curatorial Subhead: "The Living Archive: Threads, Looms & Botanical Alchemy"
│   └── Archive Index: 5 Curated Textile Traditions (Jamdani, Indigo, Kantha, Matka Silk, Ivory Linen)
│
├── 2. EXHIBIT LEVEL (Spatial Plinth & Active Focus)
│   ├── Specimen Tag: Numeric index + Region (`01 · BENGAL`)
│   ├── Craft Title: Master Craft Name (`JAMDANI EXTRA-WEFT MUSLIN`)
│   ├── Tactile Summary: One-sentence sensory description of fabric character
│   └── Primary Action: `[ Inspect Fabric & Craft Lineage ]` (Triggers OVL-03)
│
└── 3. DETAIL LEVEL (Contextual Textile Detail Sheet OVL-03)
    ├── A. Curatorial Header
    │   ├── Craft Classification & Region of Origin
    │   ├── Artisan Tradition & Historical Lineage
    │   └── Close Action (`[ × CLOSE ]`, `Escape`)
    │
    ├── B. High-Resolution Macro Weave Studio
    │   ├── Ultra-High-Resolution Weave Macro Imagery (Surface & Transmitted Light)
    │   ├── Texture Notes: Fabric Weight (GSM), Weft Count, Hand-feel, Drape
    │   └── Raw Material Truth: 100% Unmercerized Hand-Spun Cotton / Wild Tussar Silk
    │
    ├── C. Craftsmanship & Technique Narrative
    │   ├── Loom Type: Traditional Bamboo Pit-Loom / Throw-Shuttle Frame
    │   ├── Weaving Methodology: Extra-weft bamboo needle pick-up technique
    │   └── Production Rhythm: ~15 to 30 days per meter of handloom fabric
    │
    ├── D. Botanical & Dye Alchemy (Where applicable)
    │   ├── Dye Source: Fermented Natural Indigo (*Indigofera tinctoria*) / Earthen Minerals
    │   └── Vat Processing: Natural fermentation in sunken terracotta urns
    │
    ├── E. Tailored Manifestations (The Garment Bridge)
    │   ├── Section Title: "TAILORED MANIFESTATIONS IN THIS CLOTH"
    │   ├── Curated Garment Cards: Thumbnail, Title, Silhouette Category
    │   └── Bridge Action: `[ View Garment in Detail → ]` (Launches OVL-02 PDP)
    │
    └── F. Sequential Textile Navigation Footer
        ├── `[ ← Previous: Ivory Khadi ]`
        └── `[ Next: Indigo Fermentation → ]`
```

---

## 9. INTERACTION ARCHITECTURE

All interactions in `ENV-03` are designed for contemplative calm, physical predictability, and universal accessibility.

### Exhaustive Interaction Definition Table

| Interaction ID & Name | Trigger Mechanism | System Response | Reversal Action | Accessibility & Non-Pointer Alternative |
|---|---|---|---|---|
| **INT-TX-01: Pavilion Entry** | Select "❖ Textiles" from HUD Wayfinder or click portal link in Gallery. | Camera smoothly glides from current space into Zone 0; spatial audio crossfades; Wayfinder updates to "❖ TEXTILE PAVILION ▾". | Click "Gallery" or "Entrance" in Wayfinder. | Semantic link in HUD Wayfinder; `Enter`/`Space` activates route. `aria-current="page"`. |
| **INT-TX-02: Plinth Hover / Preview** | Mouse pointer enters 3D plinth bounding volume or screen hotspot. | Raking spotlight subtly brightens (+15%); plinth title badge emerges from Linen surface; cursor changes to pointer. | Mouse pointer leaves plinth bounding volume. | Native DOM button receives `:focus-visible` styling (`2px solid #1C2A39`), announcing plinth title to screen readers. |
| **INT-TX-03: Plinth Selection (Focus)** | Mouse click, tap, or `Enter`/`Space` on plinth interactive hotspot. | Camera glides into 3/4 macro framing ($1.8\text{m}$); scene background dims 25%; **Textile Detail Sheet (`OVL-03`)** slides open from right. | Click `[ × CLOSE ]`, backdrop scrim, or press `Escape`. | Focus shifts automatically to `OVL-03` modal container and lands on `h2#textile-detail-title`. |
| **INT-TX-04: Macro Image Zoom** | Click/tap on macro weave plate within `OVL-03`. | Macro image expands to 2× high-resolution detail viewport; pan cursor enables surface exploration. | Click `[ Minimize Zoom ]` or press `Escape`. | Dedicated high-contrast text description of weave relief, slub, and stitch topology for screen readers. |
| **INT-TX-05: Sequential Textile Step** | Click `[ Next Exhibit → ]` or `[ ← Previous Exhibit ]` in `OVL-03` footer. | Camera smoothly interpolates along radial arc to next plinth; `OVL-03` updates copy and macro imagery with subtle 180ms crossfade. | Click opposite direction button. | Standard keyboard `Tab` navigation; `ArrowLeft` and `ArrowRight` shortcuts when `OVL-03` footer is focused. |
| **INT-TX-06: Garment Bridge Activation** | Click garment card within "Tailored Manifestations" section of `OVL-03`. | `OVL-03` smoothly crossfades into **Product Detail Drawer (`OVL-02`)**; camera reframes to garment in gallery or displays editorial broadsheet. | Click `[ ← Return to Textile ]` within `OVL-02` header. | Focus transfers cleanly to `OVL-02` container; `aria-live` announces garment inspection mode. |
| **INT-TX-07: Detail Sheet Dismissal** | Click `[ × CLOSE ]`, click spatial backdrop scrim, or press `Escape`. | `OVL-03` slides off-canvas to right; scene lighting restores to full vista; camera glides back to central orientation vista. | Re-select plinth. | Focus restores immediately to originating plinth button in DOM. |
| **INT-TX-08: Mode Switch to Editorial** | Click `[ Editorial Index ]` in persistent HUD. | Instantly crossfades from 3D Pavilion into high-density 2D catalog grid with verified material filter pre-selected (e.g. `Jamdani`). | Click `[ Spatial View ]` in HUD. | Persistent HUD mode switcher button; fully operable via keyboard. |

---

## 10. TEXTILE DISCOVERY ARCHITECTURE

Textile discovery is structured around five core pillars of material truth:

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                           5 PILLARS OF MATERIAL DISCOVERY                         │
├─────────────────┬─────────────────┬──────────────────┬────────────────┬───────────┤
│ 1. FIBER & SLUB │ 2. WEAVE MATRIX │ 3. LOOM CHOREO-  │ 4. BOTANICAL   │ 5. TACTILE│
│    TRUTH        │    STRUCTURE    │    GRAPHY        │    ALCHEMY     │    DRAPE  │
│ Hand-spun raw   │ Extra-weft,     │ Pit-loom, wooden │ Natural vats,  │ Weight,   │
│ yarn; irregular │ warp-weft count,│ shuttles, hand-  │ sun-bleaching, │ air-flow, │
│ organic slub.   │ porous tension. │ pick needles.    │ iron-sludge.   │ crispness.│
└─────────────────┴─────────────────┴──────────────────┴────────────────┴───────────┘
```

### 10.1 Curated Textile Specimens (Aligned with Verified Assets)
To maintain absolute compliance with project governance and avoid fabricated claims, the Textile Pavilion presents exclusively verified material traditions:

1. **Exhibit 01: Jamdani Extra-Weft Muslin (Bengal Tradition):**
   - *Fiber:* Fine hand-spun unbleached cotton muslin (up to 100s count).
   - *Technique:* Discontinuous extra-weft patterning using fine bamboo needles while base gauze is woven on a traditional pit-loom.
   - *Sensory Profile:* Featherweight, translucent, geometric floral floats against a cloudy muslin ground.
2. **Exhibit 02: Fermented Indigo Slub Handloom (Gujarat / Rajasthan):**
   - *Fiber:* Hand-spun organic cotton with pronounced tactile slub yarns.
   - *Technique:* Cold-vat fermentation using natural *Indigofera tinctoria*, lime, and organic jaggery. Repeated dipping (12 to 18 cycles) creating rich, living blue depths.
   - *Sensory Profile:* Substantial, crisp, earthen fragrance, deep architectural blue with subtle hue striations.
3. **Exhibit 03: Nakshi Kantha Embroidery on Tussar Silk (Bengal):**
   - *Fiber:* Wild harvested Tussar silk ground embroidered with fine cotton and silk threads.
   - *Technique:* Dense running stitch (*nakshi*) that ripples the silk surface, creating quilted tactile topography and traditional figurative floral narratives.
   - *Sensory Profile:* Rippled, tactile, warm-bodied, rustic luster with embroidered relief.
4. **Exhibit 04: Raw Matka & Slub Silk (Eastern India):**
   - *Fiber:* 100% Raw Matka silk spun from pierced cocoons.
   - *Technique:* Handloom plain weave with thick-and-thin slub yarns, unweighted and finished with natural steam.
   - *Sensory Profile:* Textured, linen-like hand with deep organic slub ridges, structured drape, rich crimson-burgundy saturation.
5. **Exhibit 05: Unbleached Ivory Khadi & Fine Linen:**
   - *Fiber:* 60% Rain-fed Indian organic cotton, 40% natural flax linen.
   - *Technique:* Hand-spun on the Amber Charkha, hand-woven on frame looms without chemical bleaching or sizing agents.
   - *Sensory Profile:* Breathable, tactile, cooling, organic cream tone with microscopic flecks of cottonseed hull.

---

## 11. TEXTILE-TO-GARMENT RELATIONSHIP & COMMERCE BRIDGE

A foundational principle of MITTIKĀ is that **storytelling must lead directly to commerce without becoming aggressive or commercialized**.

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                      TEXTILE-TO-GARMENT TRANSITION LIFECYCLE                      │
├───────────────────────────────────────────────────────────────────────────────────┤
│                                                                                   │
│   [ TEXTILE PAVILION (ENV-03) ]                                                   │
│   Visitor explores textile specimen on plinth and opens OVL-03.                   │
│         │                                                                         │
│         ▼                                                                         │
│   [ TEXTILE DETAIL SHEET (OVL-03) ]                                               │
│   Under Section "Tailored Manifestations in This Cloth":                          │
│   ┌────────────────────────────────────────────────────────────────────────────┐  │
│   │ Card: Indigo Handloom Mandarin-Collar Shirt                                │  │
│   │ Cut from: Handloom Slub Indigo (16 Dip Cycles)                             │  │
│   │ [ View Tailored Garment → ]                                                │  │
│   └────────────────────────────────────────────────────────────────────────────┘  │
│         │                                                                         │
│         ▼ (Visitor activates garment bridge)                                      │
│   [ SEAMLESS OVERLAY TRANSITION ]                                                 │
│   • OVL-03 crossfades into OVL-02 (Product Detail Drawer).                        │
│   • Viewport displays garment multi-angle imagery, sizing selector, and inquiry.  │
│   • Header displays breadcrumb link: "[ ← Return to Indigo Textile Exhibit ]".    │
│         │                                                                         │
│         ├── IF VISITOR CLICKS "ADD TO BAG":                                       │
│         │   • Garment line item is added to cart store.                           │
│         │   • HUD Bag Counter increments: "[ Bag (1) ]".                          │
│         │   • Inquiry checkout workflow (OVL-04 → OVL-07) is immediately operable. │
│         │                                                                         │
│         └── IF VISITOR CLOSES OVL-02:                                             │
│             • Returns visitor directly to their exact position in ENV-03.         │
│             • Zero camera displacement or session loss.                           │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘
```

### Rules of Engagement:
1. **Inquiry Architecture Immutability:** The approved inquiry workflow (`OVL-04` Bag Drawer, `OVL-05` Order Review, `OVL-06` Customer Details, `OVL-07` Confirmation State) remains strictly unchanged. Garments originating from the Textile Pavilion enter the identical shopping bag store.
2. **Contextual Back-Navigation:** When a visitor inspects a garment launched from `OVL-03`, closing the PDP drawer (`OVL-02`) or clicking the return breadcrumb restores `OVL-03` and the Textile Pavilion camera without navigating to `ENV-02`.
3. **Cart Persistence Across Environments:** Adding a garment to the bag from `ENV-03` persists universally. If the visitor subsequently navigates to `ENV-02` (Gallery) or `VIEW-01` (Editorial Index), the bag contains the added piece.

---

## 12. NAVIGATION ARCHITECTURE & GLOBAL HUD INTEGRATION

The Textile Pavilion integrates seamlessly into the global navigation model defined in [`docs/SCREEN_INTERACTION_INVENTORY.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/SCREEN_INTERACTION_INVENTORY.md) and [`docs/WIREFRAME_HUD_GLOBAL_NAVIGATION.md`](file:///d:/Portfolio%20projects/Mittika/WEBSITE/docs/WIREFRAME_HUD_GLOBAL_NAVIGATION.md):

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                              PERSISTENT HUD INTEGRATION                           │
├───────────────────────────────────────────────────────────────────────────────────┤
│                                                                                   │
│ [ ❖ TEXTILE PAVILION ▾ ]           [ MITTIKĀ ]             [INDEX] [SOUND] [BAG(0)]│
│   │                                                                               │
│   ├── Expanded Wayfinder Menu:                                                    │
│   │   ├── 01 ENTRANCE THRESHOLD                                                   │
│   │   ├── 02 CENTRAL FASHION GALLERY                                              │
│   │   ├── 03 TEXTILE PAVILION  ◄── [ACTIVE SELECTION]                             │
│   │   └── 04 BRAND STORY (Provisional Destination)                                │
│   │                                                                               │
└───────────────────────────────────────────────────────────────────────────────────┘
```

### 12.1 Entry & Orientation Rules
- **Entry Points:**
  1. *Wayfinder Menu:* Selecting `03 Textile Pavilion` glides the camera directly from any spatial location to `ENV-03` Zone 0.
  2. *Central Gallery Portal:* An architectural archway in `ENV-02` with an understated text marker: `[ → The Textile Pavilion ]`.
  3. *PDP Fabric Link:* Clicking the "Material Lineage" link within `OVL-02` navigates to `ENV-03` and focuses directly on that specific fabric's plinth.
  4. *Direct URL Route:* Accessing `/textiles` loads the application directly into `ENV-03`.
- **Non-Destructive Navigation Guarantee:** Navigating into or out of `ENV-03` never purges the shopping bag, never resets customer inquiry form fields, and never alters audio preferences.
- **Provisional Destination Handling:** `ENV-04` (Brand Story) is cataloged as provisional pending Stage 12 architecture. If activated from the Wayfinder, it renders the approved placeholder or returns gracefully to `ENV-02`.

---

## 13. WEBGL SPATIAL ARCHITECTURE & CAMERA CHOREOGRAPHY

To guarantee 60 FPS performance on standard hardware, the spatial architecture adheres to strict geometric and rendering limits:

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                         WEBGL SCENE GRAPH & RENDERING BUDGET                      │
├─────────────────────────────────┬─────────────────────────────────────────────────┤
│ Metric / Constraint             │ Architectural Specification Target              │
├─────────────────────────────────┼─────────────────────────────────────────────────┤
│ Scene Draw Calls                │ < 40 total draw calls per frame                 │
├─────────────────────────────────┼─────────────────────────────────────────────────┤
│ Total Triangle Count            │ < 120,000 polygons for complete chamber         │
├─────────────────────────────────┼─────────────────────────────────────────────────┤
│ Plinth Geometry                 │ Low-poly stone chamfer (1,200 triangles each)   │
├─────────────────────────────────┼─────────────────────────────────────────────────┤
│ Fabric Draped Mesh              │ Optimized NURBS patch (8,000 triangles each)    │
├─────────────────────────────────┼─────────────────────────────────────────────────┤
│ Shader Models                   │ Custom PBR Surface Shader with Micro-Slub Normal│
│                                 │ mapping and Ambient Occlusion cavity map.       │
├─────────────────────────────────┼─────────────────────────────────────────────────┤
│ Lighting Implementation         │ 1 Directional Key + 1 Baked Lightmap +          │
│                                 │ 1 Realtime Low-Intensity Raking Spotlight       │
├─────────────────────────────────┼─────────────────────────────────────────────────┤
│ Camera Motion Choreography      │ Spherical polar coordinate interpolation via    │
│                                 │ GSAP Bézier curves with power2.inOut smoothing. │
└─────────────────────────────────┴─────────────────────────────────────────────────┘
```

### 13.1 Camera States:
- **State A: Vista Overview (`0.0, 1.6, 6.5`):** Wide $45^\circ$ FOV; architectural framing of the entire rotunda.
- **State B: Plinth Inspection (`r = 1.8m, \theta, \phi = 35^\circ`):** Intimate $32^\circ$ FOV; camera angles down onto the fabric plane to emphasize surface relief.
- **State C: Transition Arc:** Smooth circular interpolation around the central void when switching directly between plinths, avoiding camera clipping through stone columns.

---

## 14. NON-WEBGL FALLBACK EXPERIENCE (EDITORIAL BROADSHEET)

If WebGL2 is unsupported, context creation fails, or the visitor activates a high-contrast/non-3D preference, `ENV-03` activates an **intentional, high-fidelity Editorial Broadsheet Mode**:

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                    NON-WEBGL EDITORIAL BROADSHEET LAYOUT                          │
├───────────────────────────────────────────────────────────────────────────────────┤
│                                                                                   │
│  [ HEADER: MITTIKĀ TEXTILE PAVILION ]                                             │
│  "The Living Archive: Threads, Looms & Botanical Alchemy"                         │
│  Notice: [ Viewing in High-Fidelity Editorial Mode ]                              │
│                                                                                   │
│  ┌─────────────────────────────────────────────────────────────────────────────┐  │
│  │ 01 · JAMDANI EXTRA-WEFT MUSLIN                                              │  │
│  ├──────────────────────────────────────┬──────────────────────────────────────┤  │
│  │ [ High-Res Macro Plate: Muslin Float]│ Fiber: 100% Hand-Spun Cotton (100s)  │  │
│  │                                      │ Technique: Extra-Weft Bamboo Pick-up │  │
│  │                                      │ Provenance: Bengal Handloom Heritage │  │
│  │                                      │ Tailored In: Mandarin-Collar Shirt   │  │
│  │                                      │ [ View Garment → ] [ Read Story → ]  │  │
│  └──────────────────────────────────────┴──────────────────────────────────────┘  │
│                                                                                   │
│  ┌─────────────────────────────────────────────────────────────────────────────┐  │
│  │ 02 · FERMENTED NATURAL INDIGO SLUB                                          │  │
│  ├──────────────────────────────────────┬──────────────────────────────────────┤  │
│  │ [ High-Res Macro Plate: Indigo Slub] │ Fiber: 100% Organic Handloom Cotton  │  │
│  │                                      │ Dye: 16-Cycle Cold Vat Fermentation  │  │
│  │                                      │ Provenance: Rajasthan & Gujarat      │  │
│  │                                      │ Tailored In: Slub Tailored Suit      │  │
│  │                                      │ [ View Garment → ] [ Read Story → ]  │  │
│  └──────────────────────────────────────┴──────────────────────────────────────┘  │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘
```

### Fallback Parity Principles:
1. **Zero Content Compromise:** All text, craft lineages, fiber specifications, macro imagery, and garment links are fully accessible.
2. **Typography-Driven Hierarchy:** Uses `Recoleta` section headings and `Akzidenz-Grotesk` body text on a clean `#FAFAFA` Paper background.
3. **Identical Commerce Bridge:** Selecting any garment card launches `OVL-02` and connects to the existing inquiry bag (`OVL-04` through `OVL-07`).

---

## 15. RESPONSIVE ARCHITECTURE

The Pavilion architecture fluidly adapts across five standardized responsive tiers without losing brand poise:

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                             RESPONSIVE ADAPTATION MATRIX                          │
├─────────────────┬───────────────────┬─────────────────────────────────────────────┤
│ Viewport Tier   │ Spatial Viewport  │ Textile Detail Sheet (OVL-03) Adaptation    │
├─────────────────┼───────────────────┼─────────────────────────────────────────────┤
│ Large Desktop   │ Fullscreen 3D     │ Right-anchored modal sheet: 540px width     │
│ (≥ 1440px)      │ Rotunda Vista     │ with generous internal padding (40px).      │
├─────────────────┼───────────────────┼─────────────────────────────────────────────┤
│ Standard Desktop│ Fullscreen 3D     │ Right-anchored modal sheet: 480px width;    │
│ (1024px–1439px) │ Rotunda Vista     │ 3D canvas visible in background (dims 25%). │
├─────────────────┼───────────────────┼─────────────────────────────────────────────┤
│ Tablet          │ Fullscreen 3D     │ Slide-over panel: 60% viewport width        │
│ (768px–1023px)  │ Touch-drag orbit  │ with backdrop dismiss scrim.                │
├─────────────────┼───────────────────┼─────────────────────────────────────────────┤
│ Mobile          │ Horizontal Swipe  │ Full-viewport Bottom Sheet (92dvh) with     │
│ (375px–767px)   │ Swatch Carousel   │ sticky header, macro plate & garment links. │
├─────────────────┼───────────────────┼─────────────────────────────────────────────┤
│ Compact Mobile  │ Horizontal Snap   │ Full-viewport Bottom Sheet (94dvh);         │
│ (320px–374px)   │ Swatch Cards      │ vertical single-column card stack.          │
└─────────────────┴───────────────────┴─────────────────────────────────────────────┘
```

### Mobile Touch Ergonomics:
- **No Complex 3D Orbiting on Phones:** Mobile visitors are presented with a horizontal swipeable plinth carousel. Swiping advances the camera along the radial arc with clear snap-stops.
- **Minimum 44×44px Touch Targets:** All interactive triggers (plinth tags, zoom buttons, close icons, garment cards) strictly adhere to touch envelope requirements.

---

## 16. ACCESSIBILITY ARCHITECTURE (3-TIER FRAMEWORK)

In strict adherence to project standards, accessibility is categorized across three explicit tiers without claiming unverified implementation compliance:

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                           ACCESSIBILITY EVIDENCE FRAMEWORK                        │
├───────────────────────────────┬───────────────────────────────────────────────────┤
│ Tier Level                    │ Definition & Scope in Stage 11A                   │
├───────────────────────────────┼───────────────────────────────────────────────────┤
│ Tier 1: Architectural Reqs    │ Mandatory semantic DOM, focus management models,  │
│                               │ and non-motion alternatives designed into spec.   │
├───────────────────────────────┼───────────────────────────────────────────────────┤
│ Tier 2: Design-Level Targets  │ Calculated contrast ratios (≥4.5:1), 44px bounds, │
│                               │ and typographic minimums (14px primary).          │
├───────────────────────────────┼───────────────────────────────────────────────────┤
│ Tier 3: Deferred Testing      │ Empirical screen-reader, hardware device, and     │
│                               │ cross-browser obligations logged for QA labs.     │
└───────────────────────────────┴───────────────────────────────────────────────────┘
```

### 16.1 Semantic DOM & Screen-Reader Model
- **Parallel Semantic Tree:** The 3D WebGL canvas is designated `aria-hidden="true"`. A hidden native semantic HTML container (`<section aria-label="Textile Pavilion Exhibits">`) mirrors all spatial plinths with native `<button>` elements.
- **Focus Management:** Selecting an exhibit shifts focus immediately to `OVL-03` container's `h2#textile-detail-title`. Closing `OVL-03` restores focus to the exact originating plinth trigger button.
- **Descriptive Texture Alternatives:** High-density text descriptions of fabric tactile character (e.g. *"Hand-spun slub cotton with irregular raised ridges and subtle translucent muslin intervals"*) accompany all macro imagery.

---

## 17. PERFORMANCE & TECHNICAL CONSTRAINTS

Detailed performance optimization, code splitting, and bundle budgets belong to **Stage 13 — Performance**. However, `ENV-03` establishes the following architectural guardrails:

1. **Progressive Texture Loading:**
   - Level 0: 64×64px blurred placeholder encoded as tiny data URIs.
   - Level 1: 1024×1024px compressed WebP texture loaded during initial room arrival.
   - Level 2: 2048×2048px high-resolution macro texture loaded on-demand only when a visitor activates that specific plinth.
2. **GPU Memory Management:**
   - Unfocused plinth macro textures are unmounted from GPU memory when navigating away from `ENV-03` to prevent mobile browser crashes.
3. **Frame-Rate Governor:** If rendering drops below 30 FPS for more than 2.0 seconds, the engine automatically disables real-time raking shadows and switches to pre-baked lightmaps.

---

## 18. FAILURE MODES & EDGE CASE MATRIX

| Failure Mode / Edge Case | System Detection | Architectural Handling & User Feedback | Data & State Impact |
|---|---|---|---|
| **ECM-11-01: WebGL Unavailable** | `canvas.getContext('webgl2')` returns null. | Automatically mounts Non-WebGL Editorial Broadsheet (§14) with subtle notice. | Zero state loss. Cart and navigation fully functional. |
| **ECM-11-02: Texture Asset 404** | Image load event triggers error handler. | Renders procedural `#E3DDD5` Linen tone with woven vector glyph and error text. | Prevents broken canvas; copy and garment links remain usable. |
| **ECM-11-03: Associated Garment OOS** | Inventory service returns zero stock for linked piece. | Garment card renders in `OVL-03` with subtle disabled treatment: `[ Atelier Consultation Only ]`. | Preserves craft storytelling; disables direct Add-to-Bag. |
| **ECM-11-04: User Enters via Direct URL** | URL routing initializes at `/textiles`. | Camera initializes at Zone 0; HUD initializes with `[ ❖ TEXTILES ▾ ]`. | Default state safely initialized. |
| **ECM-11-05: Reduced-Motion Active** | `prefers-reduced-motion: reduce` matched. | All camera glide animations replaced with instant crossfades; fabric breezes disabled. | 100% accessible to motion-sensitive patrons. |
| **ECM-11-06: Viewport Resize / Rotate** | Window `resize` event fires across breakpoint. | Camera recalculates aspect ratio instantly; bottom sheet adjusts to dynamic `dvh`. | Prevents layout distortion or horizontal overflow. |

---

## 19. UPSTREAM & DOWNSTREAM DEPENDENCIES

### Upstream Dependencies (Verified & Approved):
- `docs/EXPERIENCE_BLUEPRINT.md`: Verified core concept, dual-mode principle, and non-transactional inquiry model.
- `docs/SCREEN_INTERACTION_INVENTORY.md`: Verified `ENV-03` classification and `OVL-03` overlay role.
- `docs/DESIGN_SYSTEM_SPECIFICATION.md`: Verified palette tokens, 44px touch envelopes, and typography scales.
- `docs/WIREFRAME_CUSTOMER_DETAILS.md` & `docs/WIREFRAME_INQUIRY_CONFIRMATION.md`: Verified inquiry cart integration.

### Downstream Dependencies (For Future Stages):
- **Stage 11B (Detailed Wireframe Specification):** Exact pixel-level wireframe geometry, ASCII layouts, and mobile bottom sheet specifications.
- **Stage 11C (Validation & Consistency Audit):** Independent audit of wireframe against this architecture.
- **Stage 13 (Performance Optimization):** Shader compilation, texture compression pipelines (KTX2/Basis), and mobile GPU profiling.
- **Curatorial Asset Finalization:** Delivery of high-resolution macro weave plates from atelier photography archives.

---

## 20. PROJECT & TECHNICAL RISKS

1. **Risk R-11-01 (Macro Texture Asset Weight):** High-resolution weave plates may slow down initial load times on low-bandwidth mobile devices. *Mitigation: Strict on-demand lazy loading (Level 2 textures load only upon plinth activation).*
2. **Risk R-11-02 (Mobile WebGL Context Loss):** Low-memory mobile browsers (e.g. older iOS devices) may crash WebGL contexts during drawer transitions. *Mitigation: Strict texture disposal on background meshes and automated fallback to Editorial Broadsheet.*
3. **Risk R-11-03 (Craft vs. Commerce Imbalance):** The space risks feeling either too commercial (like a product catalog) or too academic (like a textile museum). *Mitigation: The Weaver's Atrium concept strictly anchors material poetry first, while providing an effortless, non-intrusive bridge to tailored garments.*

---

## 21. DECISIONS REQUIRING FUTURE VALIDATION

The following decisions are cataloged as open for empirical validation during Step 11B (Detailed Wireframing) and Step 11C (Audit):

1. **Plinth Count Scalability:** Whether the physical rotunda should house 5 fixed plinths or support dynamic expansion (6–8 plinths) if the atelier introduces new textile series.
2. **Ambient Soundscape Differentiation:** Whether `ENV-03` should introduce subtle ambient loom shuttle resonance or share the universal courtyard room-tone.
3. **Interactive Weave Magnification Depth:** Determining the maximum zoom magnification level (2× vs 4×) based on verified photograph resolution.

---

## 22. EXPLICIT BOUNDARIES FOR STEP 11B

To ensure strict compliance with project governance and stage gating:
- **Zero Wireframe Layouts Authored in 11A:** Step 11A establishes architectural rules, spatial relationships, and interaction logic only. Visual wireframe diagrams, ASCII geometry, and component specs belong strictly to **Step 11B**.
- **Zero Production Implementation:** No React components, Three.js shaders, Tailwind CSS classes, or asset files may be created.
- **Zero Governance Modifications:** Governance documents (`PROJECT_PROGRESS.md`, `PROJECT_MASTER_PLAN.md`, `DECISION_LOG.md`) remain untouched until formal closure of Step 11.

---
*End of Architecture Specification: `docs/TEXTILE_PAVILION_EXPERIENCE_ARCHITECTURE.md`*
