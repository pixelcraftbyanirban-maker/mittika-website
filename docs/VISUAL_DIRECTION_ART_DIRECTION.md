# MITTIKĀ — TASK 04 / STEP 01
## VISUAL DIRECTION & ART DIRECTION SPECIFICATION
**Spatial Fashion Editorial & Curatorial Commerce Platform**

```
Document Identifier:    docs/VISUAL_DIRECTION_ART_DIRECTION.md
Stage:                  Stage 03 — UI/UX Design
Task:                   Task 04 — UI Screen Design & Responsive Adaptation
Step:                   Step 01 — Visual Direction & Art Direction
Role:                   Senior Creative Director, Spatial Interaction Designer,
                        Visual Design Systems Lead & Brand Strategist
Status:                 AUTHORITATIVE ART DIRECTION SPECIFICATION (Non-Code)
Upstream Dependencies:  Task 03 Wireframe System Closed (DEC-026)
                        docs/DESIGN_FOUNDATION.md (Task 01 Approved)
                        docs/DESIGN_SYSTEM_SPECIFICATION.md (Task 02 Approved)
Date of Ratification:   2026-11-22
```

---

## 01 — CREATIVE THESIS & BRAND PHILOSOPHY

### 1.1 The Creative Thesis
**"Traditional threads of India into a modern world of fashion."**

MITTIKĀ exists at the intersection of ancestral Indian handloom craft and contemporary architectural tailoring. It rejects both the hyperactive commercialism of modern mass-market e-commerce and the nostalgic, decorative kitsch that frequently trivializes Indian textile heritage. 

The digital flagship is conceived not as a transactional "online store" with product tiles and discount banners, but as an **unhurried, tactile editorial sanctuary**—a monumental architectural space where fabrics breathe, silhouettes command space, and digital interaction serves the contemplation of physical matter.

```
                    ┌────────────────────────────────────────────────────────┐
                    │                    THE MITTIKĀ TRIAD                   │
                    ├──────────────────────────┬─────────────────────────────┤
                    │ ARCHITECTURE AS STAGE    │ Unadorned lime-plaster halls│
                    │                          │ Monolithic stone plinths    │
                    │                          │ Raking natural daylight     │
                    ├──────────────────────────┼─────────────────────────────┤
                    │ TEXTILES AS NARRATIVE    │ Organic desi cotton slub    │
                    │                          │ Hand-twisted Jamdani floats │
                    │                          │ Living vegetable dye depth  │
                    ├──────────────────────────┼─────────────────────────────┤
                    │ SILHOUETTE AS PROTAGONIST│ Sculptural, unhurried cut   │
                    │                          │ Drape over human posture    │
                    │                          │ Modern architectural tailoring
                    └──────────────────────────┴─────────────────────────────┘
```

### 1.2 Relationship Between Fashion, Textile, Architecture & Digital Space
1. **Architecture is the Backdrop, Never the Hero:** Spatial 3D geometry exists exclusively to provide natural light, scale, and tranquil enclosure. Surfaces are matte, unornamented, and calm, ensuring that garments and textile textures hold 100% of the chromatic and focal weight.
2. **Textile Tactility Precedes Form:** Understanding the cloth—its yarn count, density (GSM), indigenous fiber origin, and pit-loom rhythm—precedes purchasing decisions. Fabric is touched visually through macro photography, micro-inspection, and material storytelling.
3. **Tailored Modernity:** Indian textiles are presented not as costume, ethnic pastiche, or festive bridal wear, but as the raw material for refined, contemporary architectural garments (structured jackets, fluid linen trousers, minimalist tunics).
4. **Digital Space as an Archival Vessel:** The 3D spatial canvas behaves like a serene museum wing or private viewing salon. It never mimics a video game or a virtual reality simulator; it operates as an atmospheric discovery layer that smoothly surrenders to high-density editorial broadsheets for direct transaction.

### 1.3 Editorial Philosophy: "The Unhurried Sanctuary"
- **Pacing:** Browsing MITTIKĀ should feel like turning the heavy, matte pages of a bespoke hardbound art monograph. The interface actively discourages frantic clicking, impulsive checkout anxiety, and dopamine-driven sales traps.
- **Dignity of Craft:** Master weavers (*Karigars*) and dyeing masters are recognized as master industrial artists. We completely disavow paternalistic "artisan charity" narratives, romanticized rural poverty clichés, or fabricated heritage mythology. We state verified technical specifications: yarn count, weave structure, dye botanicals, and atelier tailoring hours.
- **Restraint Over Decoration:** Every visual element must earn its place. If a line, border, background element, or particle effect does not enhance readability, spatial orientation, or textile contemplation, it is excised.

---

## 02 — VISUAL COMPOSITION & EDITORIAL LAYOUT

### 2.1 Spatial Composition Principles (3D Canvas)
- **Monumental Processional Axes:** 3D chambers are organized along central, linear viewpoints with deep vanishing points. The eye is naturally drawn down a sunlit processional colonnade toward high architectural apertures that reveal glimpses of adjacent chambers.
- **Asymmetric Pedestal Clustering:** Freestanding plinths are positioned in depth with generous physical separation ($> 3.5\text{m}$ virtual distance). Garments are framed individually against bare plaster walls, completely avoiding visual overlap or cluttered sightlines.
- **Aperture Teasing:** Openings, lightwells, and courtyards frame tantalizing glimpses of next environments (e.g., the sunlit rear portal in `ENV-02` teasing the textile rotunda of `ENV-03`).

### 2.2 Editorial Layout & Grid Framework (2D Interface)
- **12-Column Swiss Modular Grid:** 2D editorial overlays, catalog lookbooks (`VIEW-01`), and contextual broadsheets adhere to a mathematical 12-column foundation:
  - *Large Desktop ($\ge 1440\text{px}$):* $12$ columns, $24\text{px}$ gutters, $80\text{px}$ outer margin, max content width $1280\text{px}$.
  - *Standard Desktop ($1024\text{px}$–$1439\text{px}$):* $12$ columns, $20\text{px}$ gutters, $48\text{px}$ outer margin.
  - *Tablet ($768\text{px}$–$1023\text{px}$):* $8$ columns, $16\text{px}$ gutters, $32\text{px}$ outer margin.
  - *Mobile ($320\text{px}$–$375\text{px}$):* $4$ columns, $12\text{px}$ gutters, $16\text{px}$–$20\text{px}$ outer margin.
- **Asymmetric Editorial Rhythm:** In the non-spatial Editorial Index (`VIEW-01`), garments are not laid out in a monotonous, repetitive grid of identical squares. Instead, layouts alternate rhythmically: a large single-column hero garment plate is followed by an offset 2-up pairing, punctuated by an archival macro textile detail callout.

```
EDITORIAL RHYTHM COMPOSITION (VIEW-01 LOOKBOOK)
┌────────────────────────────────────────────────────────────────────────┐
│  [COL 1-7: FULL HEIGHT HERO IMAGE]        [COL 9-12: EDITORIAL TITLE]  │
│  Navy Slub Relaxed Suit                   Recoleta 36px                │
│  Sculptural shoulder, 300 GSM             Craft specs & atelier notes  │
│                                           Space Mono 11px              │
│                                           [ ADD TO INQUIRY BAG → ]     │
├────────────────────────────────────────────────────────────────────────┤
│  [COL 2-6: TEXTILE MACRO PLATE]           [COL 7-11: GARMENT 02 DRAPE] │
│  Jamdani extra-weft relief                Matka Silk Minimalist Kurta  │
│  Botanical Indigo Vat #4                  Ivory Bone / #E3DDD5 Linen   │
└────────────────────────────────────────────────────────────────────────┘
```

### 2.3 Negative Space Philosophy
- **Whitespace as Atmospheric Oxygen:** Negative space is treated as an active architectural material rather than empty dead space. 
- **Generous Perimeter Margins:** Desktop interfaces maintain a minimum of $64\text{px}$ to $80\text{px}$ of negative space around interactive panels. Garments breathe; typographic blocks never collide with viewport edges.
- **Line Length Discipline:** Reading copy is strictly clamped to $45–65$ characters per line (CPL) on desktop and $38–52$ CPL on mobile to guarantee effortless typographic scanning.

### 2.4 Coexistence of Spatial 3D and 2D UI Layers
To guarantee that 3D atmosphere never impairs usability, readability, or accessibility, the system enforces a strict **Z-Plane Decoupling Rule**:
1. **The 3D Canvas Remains Below ($z \le 10$):** Three.js spatial canvases are strictly background environments. Text is **never** mapped as a diffuse texture onto angled 3D geometry or extruded in 3D space.
2. **The HUD Floats Above ($z = 50$):** Global navigation anchors to fixed screen coordinates, backed by a subtle $80\text{px}$ linear gradient scrim (`rgba(28, 42, 57, 0.20)` $\rightarrow$ transparent) that guarantees WCAG AAA contrast over dynamic 3D lighting.
3. **Contextual Surfaces Sit on Top ($z = 60$):** Product detail drawers and cart broadsheets slide in as native DOM modal surfaces with solid Paper (`#FAFAFA`) grounds and explicit backdrop scrims ($z = 55$, `rgba(28, 42, 57, 0.40)`).

---

## 03 — MATERIAL & ENVIRONMENTAL LANGUAGE

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   ARCHITECTURAL & MATERIAL PALETTE MATRIX                              │
├──────────────────────┬──────────────────────┬───────────────────────────────┬──────────────────────────┤
│ Material Category    │ Physical Prototype   │ Surface Finish / Treatment    │ Digital Hex Representation│
├──────────────────────┼──────────────────────┼───────────────────────────────┼──────────────────────────┤
│ **Chuna Wall Plaster**│ Traditional Indian   │ Matte, porous, light-         │ Surface Linen: `#E3DDD5` │
│                      │ lime-wash plaster    │ absorbing mineral finish      │ (sRGB L = 0.728)         │
├──────────────────────┼──────────────────────┼───────────────────────────────┼──────────────────────────┤
│ **Honed Floor Slab** │ Kota/Cuddapah honed  │ Monolithic, low-sheen stone,  │ Muted Umber: `#2C241E`   │
│                      │ limestone flooring   │ micro-beveled seams           │ at 15% opacity over Linen│
├──────────────────────┼──────────────────────┼───────────────────────────────┼──────────────────────────┤
│ **Display Plinths**  │ Monolithic sandstone │ Honed block geometry, sharp   │ Solid Linen: `#E3DDD5`   │
│                      │ and limestone pedest.│ architectural shadow gaps     │ with 1px #2C241E hairline│
├──────────────────────┼──────────────────────┼───────────────────────────────┼──────────────────────────┤
│ **Editorial Folio**  │ Handmade cotton-rag  │ High-key, tactile, warm paper │ Surface Paper: `#FAFAFA` │
│                      │ rag paper            │ ground; zero synthetic glare  │ (sRGB L = 0.955)         │
├──────────────────────┼──────────────────────┼───────────────────────────────┼──────────────────────────┤
│ **Dark Accents**     │ Indigo-stained teak  │ Deep, matte indigo timber and │ Brand Navy: `#1C2A39`    │
│                      │ & oxidized gunmetal  │ blackened iron hardware       │ (sRGB L = 0.022)         │
└──────────────────────┴──────────────────────┴───────────────────────────────┴──────────────────────────┘
```

### 3.1 Surface Treatments & Texture Philosophy
- **Light-Absorbing Porosity:** All 3D environmental shaders use high roughness values ($0.80–0.95$) and low metallic values ($0.0–0.05$). Walls absorb light softly like real lime-plaster; they never exhibit plastic specular glares or mirror reflections.
- **Absence of Synthetic Materials:** No plastic acrylics, polished chrome, neon glows, glassmorphism blur panes, or synthetic gradients. Every virtual surface must look as though it could be constructed from earth, stone, timber, plant fibers, or handmade paper.
- **Tactile Micro-Relief:** Garment and textile models in 3D feature high-resolution normal maps derived from physical loom captures, capturing the uneven slub of organic desi cotton, the subtle lumpiness of hand-spun yarn, and the delicate raised relief of extra-weft embroidery.

### 3.2 Material Restraint (Anti-Ornamentation Charter)
- **Zero Decorative Moldings:** Wall junctions, door portals, and plinth edges meet at clean, crisp architectural shadow lines ($4\text{mm}$ virtual gaps). 
- **Zero Ornamental Filigree:** We completely prohibit decorative jali screens, floral cornices, carved brackets, archway flourishes, or gold-gilded borders. Architecture remains austere and brutalist-minimalist; the handloom fabric provides the sole ornamentation.

---

## 04 — LIGHTING & ATMOSPHERE DIRECTION

### 4.1 Environmental Lighting Architecture
Lighting in MITTIKĀ is treated as an architectural material. It sculpts space, reveals textile slub, and directs the eye down processional corridors.

```
LIGHTING SETUP SCHEMA (THREE.JS RUNTIME ARCHITECTURE)
                      ┌────────────────────────┐
                      │ OVERHEAD DIFFUSE SUN   │
                      │ 5500K Neutral Daylight │
                      │ Intensity: 0.85        │
                      └───────────┬────────────┘
                                  │
                                  ▼
   ┌──────────────────────────────────────────────────────────────┐
   │                  CENTRAL COLONNADE HALLWAY                   │
   │                                                              │
   │  ◄── RAKING SLIT LIGHT                ACCENT SPOTLIGHT ──►   │
   │  3200K Morning Ochre                  5000K Neutral High-CRI │
   │  Angle: 25° Incipient                 Angle: 30° / 60° Cone  │
   │  Casts long, soft floor shadows       Raking weave relief    │
   │                                                              │
   │                  ┌──────────────────────┐                    │
   │                  │ MONOLITHIC PEDESTAL  │                    │
   │                  │ Garment Hero Node    │                    │
   │                  └──────────────────────┘                    │
   │                                                              │
   │  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░   │
   │  AMBIENT FILL LIGHT: 20% Luminous Warm Ground (#E3DDD5 Tint) │
   └──────────────────────────────────────────────────────────────┘
```

1. **Overhead Diffuse Daylight:** Natural neutral white light ($5500\text{K}$) pours through rectangular ceiling lightwells, bathing the gallery in calm, shadowless ambient illumination.
2. **Raking Low-Angle Sunlight:** Narrow horizontal wall slits cast raking light beams across the honed Kota stone floor. The light is angled at an incipient $25^\circ$, casting long, soft architectural penumbras that emphasize physical depth.
3. **Textile Accent Spotlights:** Garment pedestals and textile swatches are illuminated by directional spotlights ($5000\text{K}$, Color Rendering Index $\text{CRI} \ge 95$) positioned at a $30^\circ$ angle to the fabric surface. This angle creates micro-shadows behind individual weft threads, making weave slub and raw texture leap forward.

### 4.2 Contrast & Dynamic Range
- **Luminous Shadow Fill:** Shadows are never rendered as pitch-black voids (`#000000`). Ambient bounce light tinted with the Linen plaster hue (`#E3DDD5`) fills shadow zones at approximately $20\%$ intensity, preserving fabric detail even in shadowed folds.
- **Highlight Protection:** Specular highlights on garments are clamped to prevent digital clipping or blown-out white patches. Fabric preserves its natural matte luster.
- **Interface Contrast Immunity:** Because the UI layers sit on dedicated DOM planes with semi-opaque scrims or solid Paper backgrounds, dynamic changes in 3D camera angles or light intensity never compromise text legibility or WCAG compliance.

---

## 05 — COLOR APPLICATION & PALETTE PROPORTIONS

### 5.1 The Canonical Brand Palette
All colors are strictly anchored in the approved brand guidelines. No arbitrary hex codes are permitted.

```
THE CANONICAL MITTIKĀ PALETTE
┌───────────────────┬─────────────┬───────────┬──────────────────────────────────┐
│ Color Name        │ Hex Code    │ sRGB Lum. │ Architectural & Emotional Role   │
├───────────────────┼─────────────┼───────────┼──────────────────────────────────┤
│ **Paper White**   │ `#FAFAFA`   │ L = 0.955 │ Editorial surface, broadsheet    │
│ **Linen**         │ `#E3DDD5`   │ L = 0.728 │ Lime-plaster walls, plinths      │
│ **Warm Black**    │ `#2C241E`   │ L = 0.019 │ Primary typography, boundaries   │
│ **Indigo Navy**   │ `#1C2A39`   │ L = 0.022 │ Deep portals, primary CTAs       │
│ **Clay Red**      │ `#993333`   │ L = 0.094 │ Focal craft accents, alert tokens│
│ **Warm Ochre**    │ `#E8A365`   │ L = 0.442 │ Thread highlights (dark grounds) │
└───────────────────┴─────────────┴───────────┴──────────────────────────────────┘
```

### 5.2 The 60-30-10 Editorial Allocation Strategy
To create a high-fashion, museum-grade aesthetic, colors are balanced in strict proportion across every view:

```
                  ┌────────────────────────────────────────────────────────┐
                  │          60% BASE SURFACES (PAPER & LINEN)             │
                  │  #FAFAFA Paper for editorial reading broadsheets       │
                  │  #E3DDD5 Linen for architectural 3D lime-plaster       │
                  ├──────────────────────────────────┬─────────────────────┤
                  │ 30% STRUCTURE & TYPE             │ 10% ACCENT ACCENTS  │
                  │ #2C241E Warm Black typography    │ #993333 Clay Red    │
                  │ #1C2A39 Indigo Navy CTA buttons  │ Active focus markers│
                  │ 1px subtle hairline dividers     │ #E8A365 Ochre icons │
                  └──────────────────────────────────┴─────────────────────┘
```

1. **60% — Base Surfaces (`#FAFAFA` Paper / `#E3DDD5` Linen):**
   - The majority of the visual field is calm, warm, and light. 2D drawers, inquiry flows, and lookbook grids rest on Paper (`#FAFAFA`). 3D chambers rest on Linen plaster (`#E3DDD5`).
2. **30% — Structural Depth & Typography (`#2C241E` Warm Black / `#1C2A39` Indigo Navy):**
   - Warm Black is the sole vehicle for primary editorial titles, body copy, and hairline structural borders.
   - Indigo Navy is used for architectural portal surrounds, primary CTA buttons, and deep background accents.
3. **10% — Chromatic Craft Accents (`#993333` Clay Red / `#E8A365` Ochre):**
   - Clay Red is used with extreme restraint: active filter indicator lines, item removal actions, focus rings in error states, and small craft badge dots.
   - Ochre is strictly restricted: used exclusively for thread embroidery highlights, audio mute/unmute indicators, or small iconography over dark grounds. **Ochre is strictly barred from body text or labels over Paper** due to its low contrast ratio ($2.04:1$).

---

## 06 — TYPOGRAPHY DIRECTION & RESTRAINT

### 6.1 The Typographic Triad
MITTIKĀ pairs three intentional typefaces, each serving a dedicated intellectual role:

```
                      ┌──────────────────────────────────────────────┐
                      │               RECOLETA SERIF                 │
                      │  Heritage warmth, editorial poise, culture   │
                      │  Display hero headings, section titles       │
                      ├──────────────────────────────────────────────┤
                      │           NEUTRAL GROTESQUE (UI)             │
                      │  Akzidenz-Grotesk style: objective, clear    │
                      │  Body paragraphs, navigation, form inputs    │
                      ├──────────────────────────────────────────────┤
                      │                 SPACE MONO                   │
                      │  Utilitarian, technical, atelier precision   │
                      │  Yarn counts, GSM weights, pricing, tokens   │
                      └──────────────────────────────────────────────┘
```

### 6.2 Typographic Hierarchy & Specifications

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   COMPLETE TYPOGRAPHIC SPECIFICATION MATRIX                            │
├──────────────────┬──────────────────┬──────────┬─────────────┬─────────────┬─────────────┬─────────────┤
│ Role             │ Typeface         │ Weight   │ Desktop Size│ Mobile Size │ Line Height │ Tracking    │
├──────────────────┼──────────────────┼──────────┼─────────────┼─────────────┼─────────────┼─────────────┤
│ Display Hero     │ Recoleta         │ Regular  │ `64px`      │ `36px`      │ `1.1`       │ `-0.02em`   │
│ Section H1       │ Recoleta         │ Regular  │ `44px`      │ `28px`      │ `1.15`      │ `-0.015em`  │
│ Product Name H2  │ Recoleta         │ Regular  │ `28px`      │ `22px`      │ `1.2`       │ `-0.01em`   │
│ Chapter Title H3 │ Recoleta         │ Medium   │ `22px`      │ `18px`      │ `1.25`      │ `-0.01em`   │
│ Editorial Body   │ Neutral Grotesk  │ Regular  │ `15px`      │ `14px`      │ `1.6`       │ `0`         │
│ UI Label / Button│ Neutral Grotesk  │ Medium   │ `13px`      │ `12px`      │ `1.0`       │ `+0.12em`   │
│ Meta / Caption   │ Neutral Grotesk  │ Regular  │ `12px`      │ `11px`      │ `1.4`       │ `+0.04em`   │
│ Technical Spec   │ Space Mono       │ Regular  │ `12px`      │ `11px`      │ `1.3`       │ `+0.05em`   │
│ Brand Wordmark   │ Neutral Grotesk  │ Medium   │ `16px`      │ `13px`      │ `1.0`       │ `+0.20em`   │
└──────────────────┴──────────────────┴──────────┴─────────────┴─────────────┴─────────────┴─────────────┘
```

### 6.3 Typographic Restraint Rules
1. **Never More Than Two Fonts in One Sightline:** An editorial card uses Recoleta for its title and Neutral Grotesque for its narrative copy. Space Mono is introduced only in discrete metadata badges (e.g., `GSM: 280 · COUNT: 60s`).
2. **No Italic Body Copy:** Italics are restricted exclusively to short, contemplative pull-quotes in the Brand Story. Body copy is never italicized.
3. **No Decorative Script Fonts:** Handwritten, calligraphy, or simulated artisan script typefaces are strictly prohibited. The typography is modern, clean, and confident.

---

## 07 — PHOTOGRAPHY & IMAGE ART DIRECTION

### 7.1 Garment Editorial Photography
- **Atmosphere & Setting:** Garments are shot on location within brutalist or minimalist earthen architectural settings (raw limestone walls, sunlit courtyards, stone stairwells) or in-studio against raw Linen plaster backdrops.
- **Model Poise:** Models exhibit serene, quiet, dignified posture. No exaggerated commercial catalog poses, no artificial smiling, no jump-action catalog shots. Poses communicate unhurried grace and physical comfort within the tailored silhouette.
- **True Color Fidelity:** Photography utilizes true-color natural daylight illumination. Color grading avoids heavy orange/teal cinematic LUTs, vintage sepia fades, or artificial high-saturation grading. Indigo Navy must look like real natural indigo; Clay Red must look like real earthen terracotta.

### 7.2 Textile & Flat Lay Photography
- **Raking Light Topography:** Flat lays are shot with strong directional side-lighting that captures the three-dimensional texture of the weave. The viewer should feel they can reach out and touch the fabric slub.
- **Selvedge & Craft Edge Documentation:** Photographs deliberately reveal clean selvedges, hand-twisted fringe details, and natural edge finishes, celebrating the manual loom process.

### 7.3 Macro Weave Plates ($2.0\times$–$4.0\times$ Micro-Inspection)
- **Extreme Fidelity:** Macro photography captures individual thread intersections, showing the natural irregularities of hand-spun desi cotton yarns, the delicate transparent ground of Jamdani, and the subtle variations of hand-dip indigo dyeing.
- **Archival Metadata Pairing:** Every macro image is paired with a technical specification card indicating yarn count, warp/weft structure, and artisan technique.

### 7.4 Craft & Artisan Documentation
- **Master Industrial Artists:** Artisans are depicted as master technicians and artists at their looms, cutting tables, and dye vats. 
- **Focus on the Hand and Tool:** Images focus on hands threading heddles, wooden shuttles gliding through warp sheds, and natural dye extraction. We avoid staged smiling portraits and poverty clichés.

### 7.5 Anti-Cliché Photography Charter
```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   PHOTOGRAPHY ANTI-CLICHÉ CHARTER                                      │
├─────────────────────────────────────────┬──────────────────────────────────────────────────────────────┤
│ STRICTLY PROHIBITED                     │ MANDATORY ART DIRECTION REQUIREMENT                          │
├─────────────────────────────────────────┼──────────────────────────────────────────────────────────────┤
│ Heavy gold jewelry & bridal styling     │ Bare, unadorned models; focus strictly on garment tailoring  │
├─────────────────────────────────────────┼──────────────────────────────────────────────────────────────┤
│ Decorative marigold / festival tropes   │ Raw architectural stone, lime-plaster, and desert botany     │
├─────────────────────────────────────────┼──────────────────────────────────────────────────────────────┤
│ Sepia-toned "ancient vintage" filters   │ Neutral, crisp, modern editorial daylight color balance      │
├─────────────────────────────────────────┼──────────────────────────────────────────────────────────────┤
│ Staged "exotic village" backdrops       │ Contemporary Indian architectural and gallery environments   │
├─────────────────────────────────────────┼──────────────────────────────────────────────────────────────┤
│ Fabricated artisan identities / stories │ 100% verified material facts or explicit placeholder tags    │
└─────────────────────────────────────────┴──────────────────────────────────────────────────────────────┘
```

---

## 08 — UI AESTHETIC DIRECTION & COMPONENT STYLING

### 8.1 Persistent HUD & Wayfinder Menu (`OVL-01`)
- **Visual Weight:** Whisper-thin, minimalist header ($72\text{px}$ desktop / $48\text{px}+56\text{px}$ split mobile).
- **Background:** In spatial mode, transparent over 3D canvas with an upper $80\text{px}$ linear gradient scrim (`rgba(28, 42, 57, 0.20)` $\rightarrow$ transparent); in editorial mode, solid Paper White (`#FAFAFA`) with $1\text{px}$ bottom border (`rgba(44, 36, 30, 0.08)`).
- **Wayfinder Menu:** Integrated dropdown at top-left. Features a minimalist diamond glyph (`❖`), uppercase tracking (`+0.12em`), and a discrete dropdown arrow (`▾`). Active dropdown surface is solid Paper (`#FAFAFA`) with $1\text{px}$ hairline borders and $44\text{px}$ hit rows.

### 8.2 Buttons & Call-to-Action Hierarchy
- **Primary CTA (`[ TRANSMIT INQUIRY → ]`, `[ ENTER THE GALLERY → ]`):**
  - Geometry: Crisp rectangular block, zero border-radius ($0\text{px}$), height $52\text{px}$ desktop / $48\text{px}$ mobile.
  - Color: Solid Indigo Navy (`#1C2A39`) background, Paper White (`#FAFAFA`) uppercase typography (`+0.15em` tracking).
  - Hover: Subtle smooth transition ($200\text{ms}$) to Clay Red (`#993333`) or deep warm black.
  - Focus Ring: $2\text{px}$ solid Indigo Navy (`#1C2A39`) with $2\text{px}$ offset.
- **Secondary CTA (`[ Explore Collection Index ]`, `[ RETURN TO REVIEW ]`):**
  - Geometry: Text-only link with subtle $1\text{px}$ underline or rectangular ghost button with $1\text{px}$ solid border (`rgba(44, 36, 30, 0.35)`).
  - Color: Warm Black (`#2C241E`), uppercase Monospace or Grotesque.

```
BUTTON & CTA STYLING BLUEPRINT
┌────────────────────────────────────────────────────────────────────────┐
│  PRIMARY ACTION CTA (52px Height · Indigo Navy #1C2A39 Fill)           │
│  TRANSMIT INQUIRY TO ATELIER →                                         │
│  (Neutral Grotesque 13px · Medium · Caps · Tracking +0.15em · #FAFAFA) │
├────────────────────────────────────────────────────────────────────────┤
│  SECONDARY ACTION BUTTON (48px Height · Ghost Border 1px)              │
│  [ ← RETURN TO ORDER REVIEW ]                                          │
│  (Warm Black #2C241E · 12px · Caps · 1px solid rgba(44, 36, 30, 0.35)) │
├────────────────────────────────────────────────────────────────────────┤
│  ACTIVE SELECTION CHIP (44×44px Minimum Envelope)                      │
│  ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐                 │
│  │ SIZE 01 │   │ SIZE 02 │   │ SIZE 03 │   │ SIZE 04 │ (Disabled)      │
│  │ (Border)│   │ (Navy)  │   │ (Border)│   │ (Strike)│                 │
│  └─────────┘   └─────────┘   └─────────┘   └─────────┘                 │
└────────────────────────────────────────────────────────────────────────┘
```

### 8.3 Contextual Panels & Bottom Sheets (`OVL-02` through `OVL-07`)
- **Materiality:** Renders as a tactile, clean editorial broadsheet resting on handmade Paper (`#FAFAFA`).
- **Dividers:** $1\text{px}$ hairlines in muted warm black (`rgba(44, 36, 30, 0.08)`).
- **Shadows:** Purely flat surfaces; zero drop-shadows, zero blur glows. Elevation is established through crisp hairlines and high-contrast backdrop scrims (`rgba(28, 42, 57, 0.40)`).

### 8.4 Form Inputs & Validation Aesthetics
- **Field Styling:** Rectangular input containers ($48\text{px}$ height) on Paper (`#FAFAFA`), framed by a $1\text{px}$ border in `rgba(44, 36, 30, 0.35)` (achieving WCAG $3.2:1$ contrast against Paper).
- **Labeling:** Floating uppercase meta-labels in Neutral Grotesque ($11\text{px}$, tracking `+0.08em`).
- **Validation Errors:** High-contrast $2\text{px}$ Clay Red (`#993333`) border, accompanied by an explicit inline error message with a warning glyph (`[!] Please provide your full name`). Never relies on red color alone.

---

## 09 — SPATIAL VISUAL LANGUAGE & 3D INTEGRATION

### 9.1 The Camera as a Respectful Observer
- **Architectural Framing:** The camera moves with the dignified, deliberate cadence of a visitor walking through a monumental art pavilion. It glides along a fixed rail, settling at eye-level ($y = 1.6\text{m}$) before garment pedestals.
- **No Unconstrained Orbiting:** Free-form, chaotic 3D trackball rotation is barred. The camera framing is art-directed to show garments at optimal $3/4$ perspective angles, preserving their silhouette and drape.
- **Depth of Field (DoF):** In Garment Inspection mode, subtle cinematic depth of field softly blurs distant colonnade bays while rendering the active garment in razor-sharp focus.

### 9.2 Mobile Spatial Decoupling (Concept 2 Architecture)
- **Stationary Ambient Vista:** On handheld devices ($< 768\text{px}$), the 3D canvas does not continuously orbit or pan during vertical reading. It renders a quiet, stationary architectural backdrop behind native, touch-optimized editorial broadsheets.
- **Zero Scroll Hijacking:** Mobile reading scroll is $100\%$ native browser scroll. We never trap the touch gesture inside a 3D canvas container.

### 9.3 Equal-Citizen Non-WebGL Fallback Mode
- If WebGL is unavailable, crashes, or low-motion preferences are detected, MITTIKĀ seamlessly transforms into a world-class digital art publication set against a solid Linen (`#E3DDD5`) non-gradient ground. 
- The experience loses zero content, zero storytelling, and zero commerce functionality.

---

## 10 — MOTION ART DIRECTION FRAMEWORK

### 10.1 Motion Character: Heavy, Measured, Architectural
- **The Philosophy of Weight:** Motion in MITTIKĀ feels physical and substantial. Elements move like heavy stone doors, linen curtains shifting in a courtyard breeze, or pages of thick handmade paper turning.
- **Zero Bounciness:** We strictly prohibit bouncy springs, elastic overshoot, playful wiggles, or snappy micro-interactions.
- **Transition Durations:**
  - *Spatial Camera Rail Glides:* $800\text{ms}$–$1200\text{ms}$ with smooth cubic deceleration (`cubic-bezier(0.25, 1, 0.5, 1)`).
  - *Contextual Drawer Slides:* $350\text{ms}$–$450\text{ms}$ with ease-out curve.
  - *Mode Crossfades (Spatial to Index):* $300\text{ms}$ dissolve.
  - *Interactive Micro-Hovers:* $150\text{ms}$–$200\text{ms}$ linear/ease-out color shift.

### 10.2 Accessibility & Reduced Motion (`prefers-reduced-motion`)
Under reduced-motion settings:
- All 3D camera sweeps are deactivated and replaced by instantaneous $200\text{ms}$ opacity crossfades.
- All drawer slide-in animations are converted to clean instant pop-ins or $150\text{ms}$ opacity fades.
- Background GSAP scroll-scrubbing in `ENV-04` Brand Story is disabled; the camera rests at a stationary neutral vantage point.

---

## 11 — REFERENCE RESEARCH & COMPARATIVE ANALYSIS

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   BENCHMARK REFERENCE ANALYSIS MATRIX                                  │
├────────────────────┬─────────────────────────────┬─────────────────────────────┬───────────────────────┤
│ Reference Entity   │ Valuable Principles         │ Elements to ADAPT           │ Elements to REJECT    │
├────────────────────┼─────────────────────────────┼─────────────────────────────┼───────────────────────┤
│ **Miu Miu**        │ Architectural spatial depth,│ Rail-to-node camera flow;   │ Chaotic orientation;  │
│ "A House That We   │ rail-to-node choreography,  │ spatial frame as discovery; │ hidden commerce data; │
│ Shaped"            │ photobashing proxy aesthetic│ editorial progress tracker  │ poor text contrast.   │
├────────────────────┼─────────────────────────────┼─────────────────────────────┼───────────────────────┤
│ **Lemaire**        │ Extreme whitespace, neutral │ Monograph-style lookbook;   │ Obscure navigation;   │
│ Digital Flagship   │ earthen palette, calm       │ garment-first dignity;      │ unhelpful minimal spec│
│ & Lookbooks        │ typographic confidence      │ quiet non-aggressive layout │ information.          │
├────────────────────┼─────────────────────────────┼─────────────────────────────┼───────────────────────┤
│ **Bode New York**  │ Historical textile reverence│ Detailed weave taxonomy;    │ Cluttered flea-market │
│ Flagship Brand     │ provenance storytelling,    │ material-first narrative;   │ retro kitsch; quirky  │
│ Narrative          │ artisanal honesty           │ archival craft plates       │ nostalgic fonts.      │
├────────────────────┼─────────────────────────────┼─────────────────────────────┼───────────────────────┤
│ **Aesop**          │ Monumental store spaces,    │ Architectural serenity;     │ Tiny, inaccessible   │
│ Digital Flagship   │ sensory contemplation,      │ literary editorial voice;   │ click targets; dense  │
│ & Spatial Design   │ poetic material descriptions│ tactile material palette    │ text-heavy checkout.  │
└────────────────────┴─────────────────────────────┴─────────────────────────────┴───────────────────────┘
```

### Synthesis for MITTIKĀ:
MITTIKĀ takes Miu Miu's spatial architectural choreography, purges its disorienting navigation, and fuses it with Lemaire's Swiss editorial rigor and Bode's textile provenance, expressing the union through modern Indian architectural brutalism and indigenous handloom textiles.

---

## 12 — THE ANTI-REFERENCE SYSTEM

To protect the purity of the brand, the design team must actively avoid the following aesthetic traps:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                      THE ANTI-REFERENCE SYSTEM                                         │
├────────────────────────────┬───────────────────────────────────────────┬───────────────────────────────┤
│ Prohibited Style / Trope   │ Specific Manifestations to Avoid          │ Negative Consequence          │
├────────────────────────────┼───────────────────────────────────────────┼───────────────────────────────┤
│ **Commercial E-Commerce**  │ Countdown timers, sales badges, flash-sale│ Destroys luxury poise; creates│
│                            │ popups, sticky neon cart bars, star rating│ anxiety; devalues craft.      │
├────────────────────────────┼───────────────────────────────────────────┼───────────────────────────────┤
│ **Ethnic Indian Kitsch**   │ Mandala vector graphics, gold paisley,    │ Trivializes heritage into     │
│                            │ Bollywood music, festive wedding tropes   │ stereotypical costume kitsch. │
├────────────────────────────┼───────────────────────────────────────────┼───────────────────────────────┤
│ **Web3 / Metaverse Tropes**│ Neon cyberpunk glows, floating avatars,   │ Alienates high-fashion patron;│
│                            │ virtual joysticks, heavy particle swarms  │ looks like a juvenile game.   │
├────────────────────────────┼───────────────────────────────────────────┼───────────────────────────────┤
│ **UI Gimmicks**            │ Glassmorphism, skeuomorphic drop shadows, │ Degrades legibility; creates  │
│                            │ heavy blur panes, gradient button fills   │ dated, superficial styling.   │
├────────────────────────────┼───────────────────────────────────────────┼───────────────────────────────┤
│ **Fabricated Provenance**  │ Invented village tales, fake master names,│ Destroys curatorial integrity;│
│                            │ exaggerated royal heritage claims         │ patron loses trust in atelier.│
└────────────────────────────┴───────────────────────────────────────────┴───────────────────────────────┘
```

---

## 13 — VISUAL DESIGN CONSTRAINT REGISTER

This register establishes binding visual constraints that must govern all subsequent screen design tasks:

1. **`VDC-01` (Palette Immutability):** Only the six canonical brand colors (`#FAFAFA`, `#E3DDD5`, `#2C241E`, `#1C2A39`, `#993333`, `#E8A365`) may be used as foundational design tokens. Zero arbitrary hex colors.
2. **`VDC-02` (Contrast Floor):** All text pairings must meet or exceed WCAG 2.2 AA ($4.5:1$ for body, $3.0:1$ for UI boundaries and large display titles).
3. **`VDC-03` (Touch Envelopes):** Every interactive button, chip, text link, and trigger must provide a minimum physical envelope of $44\times 44\text{px}$ with $\ge 8\text{px}$ boundary clearance.
4. **`VDC-04` (Non-Gradient Matte Grounds):** Fallback surfaces, small mobile grounds, and architectural plaster must remain solid non-gradient Linen (`#E3DDD5`) or Paper (`#FAFAFA`). Synthetic gradient backgrounds are prohibited.
5. **`VDC-05` (Inquiry Exclusivity):** Interfaces must never display payment gateways, shopping carts with credit card inputs, fake shipping progress bars, or inventory reservation claims.
6. **`VDC-06` (Decoupled Mobile Camera):** Mobile vertical reading scroll must never drive continuous 3D camera rotation.

---

## 14 — VISUAL DIRECTION APPROVAL CHECKPOINT

```
====================================================================================================
VISUAL DIRECTION & ART DIRECTION STATUS:
STEP 01 COMPLETE — READY FOR CREATIVE DIRECTOR REVIEW & SIGN-OFF
====================================================================================================
```

### Next Sequential Step (Awaiting Explicit Authorization):
- **Stage 03 / Task 04 / Step 02: Design Tokens & System Visual Polish** (Formalizing visual styling tokens, border-radius rules, hairline divider tokens, and high-fidelity component styling specifications).

---
*End of Visual Direction & Art Direction Specification: `docs/VISUAL_DIRECTION_ART_DIRECTION.md`*