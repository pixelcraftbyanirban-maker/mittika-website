# MITTIKĀ — CINEMATIC MEDIA AUDIT & STORY MAPPING SPECIFICATION

**Document Version:** 1.0  
**Date:** 2026-11-23  
**Stage:** Stage 2.2 — Cinematic Media Audit & Story Mapping  
**Working Directory:** `D:\Portfolio projects\Mittika\WEBSITE`  
**Git Branch:** `cinematic-redesign`  
**Baseline Commit:** `ba02af8`  

---

## 1. Executive Summary & Audit Context

### 1.1 Objective & Guiding Principle
The objective of this audit is to conduct an exhaustive, evidence-based inventory of all visual and motion assets existing in the Mittka project library, extract their exact technical parameters, evaluate their visual narrative characteristics through direct frame inspection, and map them to the 7-act scroll-driven cinematic storytelling architecture.

**The Golden Architectural Rule:**
> **The narrative must be constructed strictly around the assets we actually possess.**  
> No footage is invented. No claims are made based on speculative filenames. Every video and image asset mapped below has been physically inspected, verified, and characterized.

### 1.2 Asset Ecosystem Scope
The audit examined media assets distributed across three primary domains:
1. **Motion Library:** `public/assets/videos/` and `VIDEO/` (9 unique canonical video assets, Full HD 1080p, 24 FPS).
2. **Photographic & Material Library:** `public/assets/` (`architecture/`, `materials/`, `garments/`, `models/`), `3 MODELS/`, `3D VIEWS/`, `MATERIALS/`, and `MITTIKA_ARCHITECTURAL_REFERENCES/` (93 verified high-resolution images).
3. **Brand Identity & Vector Assets:** `public/`, `docs/screens/assets/`, and the parent brand workspace `D:\Portfolio projects\Mittika\` (`Logo/`, `Packaging design/`, `DOCUMENT/`).

---

## 2. Canonical Video Asset Inventory & Technical Analysis

The project contains **9 unique 1080p video masters**. In `public/assets/videos/`, these exist both under their original generated hashes and under clean semantic kebab-case aliases.

All 9 videos share consistent core capture parameters:
- **Spatial Resolution:** `1920 × 1080` (Full HD, 16:9 widescreen).
- **Temporal Rate:** `24.00 FPS` (Cinematic standard).
- **Duration:** Exactly `7.92 seconds` (`190 video frames`).
- **Video Compression:** `H.264 / AVC` (`avc1`, High Profile).
- **Audio Stream:** Stereo `AAC` (`mp4a`, 48.0 kHz).

### Video Inventory Matrix

| # | Semantic Filename (Canonical Alias) | Raw Master Hash Filename | File Size | Bitrate | Key Visual Subject | Primary Camera Motion |
|---|---|---|---|---|---|---|
| **01** | `entrance-indigo-door.mp4` | `Dark_indigo_door_opens_inward_7057cf42_1080p.mp4` | `2.92 MB` | `3.09 Mbps` | Symmetrical indigo wooden door opening inward into sunlit gallery | Locked tripod; zero camera motion; pure subject rotation |
| **02** | `gallery-corridor-traversal.mp4` | `Camera_moving_through_fashion_gallery_3d7f297f_1080p.mp4` | `2.90 MB` | `3.07 Mbps` | Rectilinear corridor with portal view of central plinth and garment | Smooth straight-line axial forward dolly down corridor |
| **03** | `gallery-exploration-vista.mp4` | `Camera_exploring_fashion_gallery_c024609b_1080p.mp4` | `4.64 MB` | `4.91 Mbps` | Wide minimalist gallery vista; plinths with terracotta & indigo pieces | Sweeping panoramic crane / arc drift across limestone floor |
| **04** | `garment-approach-perspective.mp4` | `Camera_approaching_fashion_garment_84e444f4_1080p.mp4` | `6.21 MB` | `6.58 Mbps` | Tailored jacket on stone plinth beside vertical light-slit window | Slow, disciplined axial push-in toward lapel and woven structure |
| **05** | `macro-weave-bengal-cotton.mp4` | `Macro_view_of_textile_weave_032d49c8_1080p.mp4` | `5.06 MB` | `5.37 Mbps` | Macro topography of raw beige/ecru slub cotton weave with loose yarns | Lateral glide across relief ridges with rack focus on fiber fuzz |
| **06** | `macro-weave-khadi-textile.mp4` | `Macro_view_of_textile_weave_759e8b68_1080p.mp4` | `7.19 MB` | `7.61 Mbps` | Hanging open-weave textile with fringe & terracotta slub *(Watermarked "MITTIKĀ")* | Slow lateral drift across backlit semi-transparent lattice |
| **07** | `macro-weave-matka-silk.mp4` | `Macro_view_of_textile_weave_1ae3a758_1080p.mp4` | `5.40 MB` | `5.72 Mbps` | Undulating hills of golden-tan slubbed silk/cotton in raking light | Diagonal dolly across draped fabric ridges with shallow depth of field |
| **08** | `spatial-minimalist-traversal.mp4` | `Camera_moving_through_minimalist_fcc6a09d_1080p.mp4` | `3.73 MB` | `3.95 Mbps` | Sandstone exterior portal with wind-dappled foliage shadows to gallery | Forward dolly tracking from sunlit exterior through portal threshold |
| **09** | `textile-pavilion-ambience.mp4` | `Textile_pavilion_in_fashion_gallery_5d9f0576_1080p.mp4` | `6.32 MB` | `6.70 Mbps` | Translucent layered textiles hanging from museum ceiling rails | Serene floating orbital drift among sheer floating fabric panels |

---

### Detailed Video Asset Dossiers

#### Clip 01: `entrance-indigo-door.mp4`
- **Relative Path:** `public/assets/videos/entrance-indigo-door.mp4`
- **Technical Specs:** 1920×1080, 24.00 FPS, 7.92s (190 frames), 2.92 MB, 3.09 Mbps, H.264 / AAC.
- **Visual Description:** A deep indigo wooden double-panel door framed within clean-edged warm earthen plaster. Morning or late-afternoon sunlight enters from the top-right at approximately 45 degrees, casting sharp, beautiful branch and leaf shadows across the beige stucco. At 1.5s, the door panels unlatch and swing smoothly inward, revealing an illuminated interior threshold with warm gallery lighting.
- **Motion Evaluation:** Camera is completely static on a tripod. Subject movement is strictly monotonic (opening from 0° to ~80°).
- **Suitability Ratings:**
  - *Scrub Suitability:* **HIGH (10/10)**. Reversing scroll seamlessly closes the door; advancing scroll opens it. Zero camera wobble ensures completely stable text overlays.
  - *Loop Suitability:* **LOW (2/10)**. Unsuitable for looping because the door opening is a discrete narrative event.
  - *Playback Mode:* **Scroll-Scrubbed** or **Entrance Trigger**.
  - *Mobile Suitability:* **HIGH**. The central portal crops cleanly to 9:16 vertical without losing the door opening action.
- **Narrative Placement:** **Act 01: Entry Threshold**.

---

#### Clip 02: `gallery-corridor-traversal.mp4`
- **Relative Path:** `public/assets/videos/gallery-corridor-traversal.mp4`
- **Technical Specs:** 1920×1080, 24.00 FPS, 7.92s (190 frames), 2.90 MB, 3.07 Mbps, H.264 / AAC.
- **Visual Description:** Symmetrical one-point perspective down an architectural corridor. In the center distance stands an illuminated plinth displaying an ivory garment with floating overhead canopy fabrics. Warm ambient wall wash highlights textured plaster alcoves.
- **Motion Evaluation:** Pure linear axial dolly forward down the hall. No yaw, pitch, or roll drift.
- **Suitability Ratings:**
  - *Scrub Suitability:* **HIGH (9/10)**. Directly translates vertical page scroll into physical forward traversal down the gallery hallway.
  - *Loop Suitability:* **LOW (2/10)**. Unidirectional translation cannot loop seamlessly.
  - *Playback Mode:* **Scroll-Scrubbed Transition**.
  - *Mobile Suitability:* **EXCELLENT (10/10)**. The central vanishing point aligns with mobile vertical screens.
- **Narrative Placement:** **Act 04 → Act 05 Transition** (Moving from individual Garment inspection into the full Collection Gallery).

---

#### Clip 03: `gallery-exploration-vista.mp4`
- **Relative Path:** `public/assets/videos/gallery-exploration-vista.mp4`
- **Technical Specs:** 1920×1080, 24.00 FPS, 7.92s (190 frames), 4.64 MB, 4.91 Mbps, H.264 / AAC.
- **Visual Description:** Expansive wide-angle view of a serene, museum-quality fashion pavilion. Multiple low limestone plinths display garments in conversation: an draped ochre saree, an indigo tunic, and a structured linen coat. Diffused natural skylights bathe the room in calm illumination.
- **Motion Evaluation:** Smooth compound crane/pan movement sweeping across the architectural volume.
- **Suitability Ratings:**
  - *Scrub Suitability:* **MEDIUM (6/10)**. Compound camera movement can feel disjointed if scrubbed too rapidly by erratic user scrolling.
  - *Loop Suitability:* **MEDIUM (6/10)**. Can be looped with a 1.2s crossfade.
  - *Playback Mode:* **Autonomous Ambient Background** with scrubbed parallax UI elements.
  - *Mobile Suitability:* **MEDIUM (5/10)**. Wide composition places garment plinths across the horizontal span; mobile portrait view crops out outer plinths unless zoomed or panned.
- **Narrative Placement:** **Act 05: The Collection (Gallery Overview)**.

---

#### Clip 04: `garment-approach-perspective.mp4`
- **Relative Path:** `public/assets/videos/garment-approach-perspective.mp4`
- **Technical Specs:** 1920×1080, 24.00 FPS, 7.92s (190 frames), 6.21 MB, 6.58 Mbps, H.264 / AAC.
- **Visual Description:** An impeccably tailored jacquard/embroidered jacket mounted on a torso stand on a rough-hewn stone plinth. Natural raking light floods from a floor-to-ceiling vertical slit window on the left, emphasizing the raised slub threads, lapel roll, and pocket welt.
- **Motion Evaluation:** Slow, disciplined, forward dolly push directly toward the garment torso.
- **Suitability Ratings:**
  - *Scrub Suitability:* **HIGH (9/10)**. As the user scrolls, the camera approaches the garment, creating an intimate tactile inspection experience.
  - *Loop Suitability:* **LOW (2/10)**. Single-direction push-in.
  - *Playback Mode:* **Scroll-Scrubbed Hero Inspection**.
  - *Mobile Suitability:* **HIGH (9/10)**. The subject is vertically oriented and centrally anchored.
- **Narrative Placement:** **Act 04: The Garment (Inspection)**.

---

#### Clip 05: `macro-weave-bengal-cotton.mp4`
- **Relative Path:** `public/assets/videos/macro-weave-bengal-cotton.mp4`
- **Technical Specs:** 1920×1080, 24.00 FPS, 7.92s (190 frames), 5.06 MB, 5.37 Mbps, H.264 / AAC.
- **Visual Description:** Extreme macro cinematography of raw handloom cotton/linen. Shows individual yarn twists, floating threads, and organic fiber fuzz. Natural raking sunlight highlights the microscopic terrain of the textile surface.
- **Motion Evaluation:** Gentle lateral tracking along the weave crest with focal plane drift.
- **Suitability Ratings:**
  - *Scrub Suitability:* **HIGH (8/10)**. Scrubbing translates to tactile exploration across the fabric's microscopic hills.
  - *Loop Suitability:* **MEDIUM (7/10)**. Can ping-pong or crossfade cleanly.
  - *Playback Mode:* **Scrubbed** or **Slow Ambient Loop**.
  - *Mobile Suitability:* **HIGH (9/10)**. Abstract macro textures crop seamlessly to any aspect ratio.
- **Narrative Placement:** **Act 03: The Textile (Weave Topography)**.

---

#### Clip 06: `macro-weave-khadi-textile.mp4`
- **Relative Path:** `public/assets/videos/macro-weave-khadi-textile.mp4`
- **Technical Specs:** 1920×1080, 24.00 FPS, 7.92s (190 frames), 7.19 MB, 7.61 Mbps, H.264 / AAC.
- **Visual Description:** Suspended open-mesh handloom textile with raw fringed selvedges and warm terracotta accent yarns. Backlit by natural morning light shining through the interlaced lattice. **Notable feature:** Contains subtle embossed wordmark watermark `"MITTIKĀ"` in the upper right quadrant.
- **Motion Evaluation:** Slow horizontal drift with subtle focal breathing.
- **Suitability Ratings:**
  - *Scrub Suitability:* **HIGH (8/10)**.
  - *Loop Suitability:* **MEDIUM (6/10)**.
  - *Playback Mode:* **Hero Branded Background** or **Scrubbed Weave Transition**.
  - *Mobile Suitability:* **EXCELLENT (10/10)**. Vertical thread hang mirrors portrait phone orientation.
- **Narrative Placement:** **Act 03: The Textile (Lattice & Light)** or **Act 07: Closing Signature**.

---

#### Clip 07: `macro-weave-matka-silk.mp4`
- **Relative Path:** `public/assets/videos/macro-weave-matka-silk.mp4`
- **Technical Specs:** 1920×1080, 24.00 FPS, 7.92s (190 frames), 5.40 MB, 5.72 Mbps, H.264 / AAC.
- **Visual Description:** Rolling diagonal dune-like folds of heavy textured silk/cotton weave in warm golden-tan and raw linen hues. Low-angle raking illumination casts micro-shadows behind slub nodules.
- **Motion Evaluation:** Diagonal glide along the fabric crest with shallow depth of field.
- **Suitability Ratings:**
  - *Scrub Suitability:* **HIGH (8/10)**.
  - *Loop Suitability:* **MEDIUM (6/10)**.
  - *Playback Mode:* **Scrubbed Surface Exploration**.
  - *Mobile Suitability:* **HIGH (8/10)**.
- **Narrative Placement:** **Act 02: The Thread (Tension & Surface)**.

---

#### Clip 08: `spatial-minimalist-traversal.mp4`
- **Relative Path:** `public/assets/videos/spatial-minimalist-traversal.mp4`
- **Technical Specs:** 1920×1080, 24.00 FPS, 7.92s (190 frames), 3.73 MB, 3.95 Mbps, H.264 / AAC.
- **Visual Description:** Massive architectural portal crafted from warm sandstone. Delicate organic tree shadows dance across the stone facade in the wind. The portal frames an open doorway into an inner courtyard where garment displays and a hanging woven tapestry are bathed in soft light.
- **Motion Evaluation:** Direct forward tracking dolly traveling from exterior sunlight right up to the interior doorframe.
- **Suitability Ratings:*
  - *Scrub Suitability:* **HIGH (9/10)**. Physical forward translation through an architectural threshold.
  - *Loop Suitability:* **LOW (2/10)**.
  - *Playback Mode:* **Scroll-Scrubbed Scene Gate**.
  - *Mobile Suitability:* **HIGH (9/10)**.
- **Narrative Placement:** **Act 02 → Act 03 Transition** (Stepping from raw fiber preparation into the Textile Pavilion).

---

#### Clip 09: `textile-pavilion-ambience.mp4`
- **Relative Path:** `public/assets/videos/textile-pavilion-ambience.mp4`
- **Technical Specs:** 1920×1080, 24.00 FPS, 7.92s (190 frames), 6.32 MB, 6.70 Mbps, H.264 / AAC.
- **Visual Description:** Architectural sanctuary with museum rails holding multi-layered, sheer, and textured textile panels (indigo jamdani, raw ecru, blush linen). In the foreground sits a low stone plinth displaying textile swatches. Natural diffused light cascades from roof monitors.
- **Motion Evaluation:** Serene floating orbit among hanging fabric layers. Very slight breeze causes floating textiles to sway gently.
- **Suitability Ratings:*
  - *Scrub Suitability:* **MEDIUM (6/10)**. Best appreciated at natural tempo rather than stepped scroll scrub.
  - *Loop Suitability:* **HIGH (8/10)**. Serene ambient motion loops seamlessly with gentle crossfade.
  - *Playback Mode:* **Autonomous Ambient Background** for Act 03 hero display.
  - *Mobile Suitability:* **HIGH (9/10)**. Translucent layers provide rich optical depth on mobile screens.
- **Narrative Placement:** **Act 03: The Textile Pavilion (Ambient Atmosphere)**.

---

## 3. Photographic & Material Asset Inventory

### 3.1 Architectural Environments (`public/assets/architecture/`)
1. `colonnade-gallery.png` (1670 × 941, 2.5 MB) — Symmetrical stone colonnade with morning shadow angles.
2. `entrance-sanctuary.png` (1536 × 1024, 2.8 MB) — Arched entryway into calm earthen sanctuary with plinth.
3. `rotunda-pavilion.png` (1670 × 941, 2.4 MB) — Circular textile rotunda with daylight oculus.
4. `sunlit-gallery.png` (1672 × 941, 2.6 MB) — Gallery with high windows casting raking light on stone plinths.
5. `wide-gallery.png` (1672 × 941, 2.3 MB) — Panoramic view of minimal gallery with clean earth-plaster walls.

### 3.2 Craft & Material Process (`public/assets/materials/` & `MATERIALS/`)
1. `traditional-yarn-dyeing.png` (1536 × 1024, 2.7 MB) — Artisan lifting dripping dyed skeins from terracotta vessels.
2. `jamdani-weaver-loom.png` (1536 × 1024, 2.8 MB) — Master artisan at traditional wooden pit loom manipulating shuttle.
3. `jamdani-weave-macro.png` (1536 × 1024, 3.5 MB) — Extreme macro of floating supplementary weft geometric floral motifs.
4. `embroidered-kantha.png` (1536 × 1024, 3.5 MB) — Running stitch embroidery on layered vintage textiles.
5. `indigo-rust-textile-macro.png` (1448 × 1086, 2.9 MB) — Heavy slub weave featuring interlocked navy indigo and rust yarns.
6. `red-draped-fabric.png` (1536 × 1024, 2.8 MB) — Flowing sculptural drape of crimson silk with organic shadow folds.

### 3.3 Garment Collection & Multi-Angle Views (`public/assets/garments/` & `3D VIEWS/`)
- **Indigo & Navy Silhouette:**
  - `mandarin-collar-shirt.png` (1199 × 1312, 2.8 MB) — Front hero view, crisp handloom texture, minimal collar.
  - `Back View of Textured Indigo Shirt.png` (1199 × 1312, 2.5 MB) — Back shoulder yoke and drape.
  - `01_closeup_collar_pocket.png` (344 × 675, 354 KB) — Macro detail of pocket stitching and horn buttons.
  - `navy-tweed-suit.png` (1024 × 1536, 2.4 MB) — Full-length tailored suit with rust contrast trim.
  - `indigo-slub-suit.png` (1024 × 1536, 2.5 MB) — Relaxed tailoring in textured slub cotton/linen.
  - `navy-suit-detail.png` (1536 × 1024, 3.2 MB) — Lapel rolled edge and sleeve button alignment.
- **Crimson & Matka Silk Silhouette:**
  - `red-matka-silk-suit.png` (1024 × 1536, 2.0 MB) — Studio portrait of three-piece tailored crimson matka silk suit.
  - `burgundy-tailored-suit.png` (1024 × 1536, 2.2 MB) — Full silhouette in rich earth-dyed burgundy tone.
  - `Crimson Textured Tailored Suit Back View.png` (1024 × 1536, 2.1 MB) — Rear vent and tailoring architecture.
  - `crimson-silk-texture.png` (1536 × 1024, 2.8 MB) — Macro silk slub weave surface.
  - `Textured Red Three-Piece Suit Detail.png` (1536 × 1024, 3.0 MB) — Waistcoat lapel and pocket detailing.

### 3.4 Editorial Model Portraits (`public/assets/models/` & `3 MODELS/`)
1. `earthy-editorial-portrait.png` (1024 × 1536, 2.3 MB) — Studio portrait of model in linen tunic and navy wrap, serene contemplative poise.
2. `indigo-woven-dress.png` (1024 × 1536, 2.3 MB) — Modern dress silhouette showcasing natural drape on human figure.
3. `textured-ivory-kurta.png` (1024 × 1536, 2.1 MB) — Full-length editorial portrait of model in textured ivory kurta against warm wall.
4. `Model_wearing_chanderi_midi_dress_2K_20260929202059.jpg` (2752 × 1536, 599 KB) — Wide cinematic editorial scene of model seated in minimal architectural setting.
5. `Man_wearing_embroidered_white_suit_2K_...` (1722 × 2184, 789 KB) — Architectural menswear tailoring portrait.

### 3.5 Brand Identity & Vector Assets
- `public/favicon.svg` (274 B) — Canonical geometric brand monogram.
- `D:\Portfolio projects\Mittika\Logo\LOGO FOR WEB.svg` (7.1 KB) — Clean primary logotype mark.
- `D:\Portfolio projects\Mittika\Packaging design\` — High-resolution mockups of bespoke presentation boxes and woven ribbon shopping bags.

---

## 4. The 7-Act Cinematic Story Mapping

```
┌────────────────────────────────────────────────────────────────────────┐
│                        MITTIKĀ NARRATIVE ARC                           │
├─────────┬─────────┬─────────┬──────────┬──────────┬──────────┬─────────┤
│ ACT 01  │ ACT 02  │ ACT 03  │  ACT 04  │  ACT 05  │  ACT 06  │ ACT 07  │
│  ENTRY  │ THREAD  │ TEXTILE │ GARMENT  │COLLECTION│ LOOKBOOK │ INQUIRY │
│Threshold│ Raw Skein│Pavilion │Inspection│ Gallery  │Human Form│ Archival│
└─────────┴─────────┴─────────┴──────────┴──────────┴──────────┴─────────┘
```

---

### Act 01: Entry (The Threshold)
- **Narrative Objective:** Invite the visitor into an unhurried, contemplative spatial sanctuary. Establish the architectural tone, quiet luxury, and the philosophy of *"Form, Woven Through Tradition"*.
- **Primary Motion Asset:** `entrance-indigo-door.mp4` (Scrubbed forward from 0.0s to 3.5s).
- **Supporting Media:**
  - Background: `public/assets/architecture/entrance-sanctuary.png`.
  - Foreground Hero Plate: `public/assets/models/earthy-editorial-portrait.png` (Scale: 1.0 → 0.96; Opacity: 1.0 → 0.35).
- **Choreography:** 
  - Phase 1 (0.00 – 0.35): Locked frame broadsheet title `MITTIKĀ` with subtle subtitle reveal.
  - Phase 2 (0.35 – 0.70): Door begins opening, sunlight floods forward, revealing editorial model plate.
  - Phase 3 (0.70 – 1.00): Gentle dissolve; door completes swing; exit callout `APPROACHING ACT 02 · THE THREAD ↓`.
- **Status:** **Implemented & Verified (Stage 1 / 1.1 / 2.1)**.

---

### Act 02: The Thread (Raw Potential & Tension)
- **Narrative Objective:** Deconstruct the finished garment back to its singular origin: raw spun fiber, physical tension, and organic texture before the loom takes structure.
- **Primary Motion Asset:** `macro-weave-matka-silk.mp4` (or scrubbed transition through `spatial-minimalist-traversal.mp4`).
- **Supporting Media:**
  - Material Plate: `traditional-yarn-dyeing.png` (Artisan lifting raw dyed skeins from vessels).
  - Background Texture: `a_close_up_full_frame_texture_photograph_of_a_bei.png`.
- **Choreography:**
  - Phase 1 (0.00 – 0.35): Deep dark canvas (`#1E1C1A`), headline `"THE THREAD"`, tactile plate reveal.
  - Phase 2 (0.35 – 0.70): Scrubbed material telemetry cards: *Fiber Density*, *Surface Texture*, *Structural Integrity*.
  - Phase 3 (0.70 – 1.00): Exit transition dissolving into the spatial rotunda; callout `APPROACHING ACT 03 · THE TEXTILE ↓`.
- **Status:** **Implemented & Verified (Stage 2 / 2.1)**.

---

### Act 03: The Textile (The Pavilion of Woven Space)
- **Narrative Objective:** Elevate the woven cloth into an architectural installation. Explore the interplay of transparency, light, and structured weave in a serene rotunda.
- **Primary Motion Asset:**
  - Ambient Hero Video: `textile-pavilion-ambience.mp4` (Serene floating autonomous loop of suspended fabrics).
  - Scrubbed Macro Inset: `macro-weave-bengal-cotton.mp4` & `macro-weave-khadi-textile.mp4` (Interactive zoom into weave lattice).
- **Supporting Media:**
  - Spatial Backdrop: `public/assets/architecture/rotunda-pavilion.png`.
  - Material Specimens: `jamdani-weave-macro.png`, `jamdani-weaver-loom.png`, `embroidered-kantha.png`.
- **Choreography:**
  - Phase 1 (0.00 – 0.30): Spatial opening; camera glides among hanging sheer textile panels bathed in daylight.
  - Phase 2 (0.30 – 0.70): Interactive weave selector allowing the visitor to scrub between three material structures (Khadi open weave, Jamdani motif, Dense Matka silk).
  - Phase 3 (0.70 – 1.00): Zooming out from microscopic yarn geometry to spatial gallery corridor; exit callout `APPROACHING ACT 04 · THE GARMENT ↓`.
- **Status:** **Planned for Stage 3 Implementation**.

---

### Act 04: The Garment (Inspection & Tailored Silhouette)
- **Narrative Objective:** Witness the transformation of two-dimensional cloth into three-dimensional wearable architecture. Close inspection of cutting, darts, collar rolling, and welt pockets.
- **Primary Motion Asset:** `garment-approach-perspective.mp4` (Scrubbed axial push-in toward tailored jacket plinth).
- **Supporting Media:**
  - Hero Garment Views: `mandarin-collar-shirt.png`, `Back View of Textured Indigo Shirt.png`, `01_closeup_collar_pocket.png`.
  - Secondary Garment Views: `red-matka-silk-suit.png`, `navy-suit-detail.png`.
- **Choreography:**
  - Phase 1 (0.00 – 0.35): Camera begins at medium distance in minimal daylight room; garment stands quiet on stone pedestal.
  - Phase 2 (0.35 – 0.75): Scroll draws the camera close into the chest, lapel, and woven pattern. Interactive perspective switcher (Front, Back, Detail).
  - Phase 3 (0.75 – 1.00): Corridor traversal preview (`gallery-corridor-traversal.mp4`) begins in background; exit callout `APPROACHING ACT 05 · THE COLLECTION ↓`.

---

### Act 05: The Collection (The Spatial Fashion Gallery)
- **Narrative Objective:** Step into the full exhibition. Present the garments not in isolation, but as a cohesive spatial dialogue between tones (Indigo Navy, Madder Crimson, Natural Ecru).
- **Primary Motion Asset:** `gallery-exploration-vista.mp4` (Wide sweeping exploration of plinths and volumes).
- **Supporting Media:**
  - Full Collection Plates: `navy-tweed-suit.png`, `burgundy-tailored-suit.png`, `indigo-slub-suit.png`, `mandarin-collar-shirt.png`.
  - Architecture: `sunlit-gallery.png`, `colonnade-gallery.png`.
- **Choreography:**
  - Pinned multi-plinth gallery slider where horizontal movement tracks with vertical scroll.
  - Direct interaction hook: Click any garment plate to trigger the existing `ProductDetailDrawer`.

---

### Act 06: The Lookbook (The Human Form in Space)
- **Narrative Objective:** Ground the architectural fashion in human life. Editorial portraits illustrating drape, ease of movement, and posture in natural light.
- **Primary Visual Assets:**
  - `earthy-editorial-portrait.png`
  - `indigo-woven-dress.png`
  - `textured-ivory-kurta.png`
  - `Model_wearing_chanderi_midi_dress_2K_20260929202059.jpg`
  - `Man_wearing_embroidered_white_suit_2K_20260928235555.jpg`
- **Choreography:**
  - Full-bleed vertical split panels that scroll at asymmetrical parallax ratios (1.2x vs 0.8x), evoking high-fashion printed editorials.

---

### Act 07: The Conclusion (Archival Folio & Bespoke Inquiry)
- **Narrative Objective:** Conclude the narrative by inviting the visitor to commission or acquire bespoke pieces. Connect the visual journey directly to the existing `ShoppingBagDrawer`, `CustomerDetailsModal`, and inquiry workflow.
- **Primary Motion/Brand Asset:** `macro-weave-khadi-textile.mp4` (holding watermark `"MITTIKĀ"` as closing signature backdrop).
- **Supporting Media:**
  - Packaging Presentation: `D:\Portfolio projects\Mittika\Packaging design\Gift box\MITTIKA_packaging_box_mockup_2K_20260928021456.jpg`.
  - Brand Monogram: `public/favicon.svg`.
- **Choreography:**
  - Final pinned card presenting the Curatorial Inquiry Folio.
  - One-click launch into the production bespoke ordering flow (`ShoppingBagDrawer` / `CustomerDetailsModal`).
  - Option to replay the cinematic story from Act 01 or transition seamlessly into the standard browsing catalog.

---

## 5. Technical Delivery & Web Performance Strategy

### 5.1 Video Delivery Architecture
1. **Dual-Format Transcoding:**
   - Currently, all 9 videos exist only in single H.264 MP4 format (`~3 to 7 MB` per clip).
   - Production target: Transcode to **WebM (VP9/AV1)** for modern browsers and **optimized MP4 (H.264/AAC)** fallback.
2. **Bitrate and Weight Budgets:**
   - Desktop target: `< 2.5 Mbps` (`~2.0 MB` per 8s clip).
   - Mobile target: `< 1.2 Mbps` (`~1.0 MB` per 8s clip).
   - Expected library bandwidth reduction: **~65% savings** across all video streams.

### 5.2 Scroll Scrubbing vs. Playback Optimization
- Direct `video.currentTime` scrubbing on heavy H.264 streams can encounter I-frame decode latency on low-end mobile devices.
- **Recommended Strategy:**
  - For primary scrubbed transitions (`entrance-indigo-door.mp4`, `garment-approach-perspective.mp4`), ensure high keyframe frequency (keyframe every 4–6 frames) or decode target frames to OffscreenCanvas.
  - For atmospheric spatial backdrops (`textile-pavilion-ambience.mp4`, `gallery-exploration-vista.mp4`), use autonomous low-CPU muted looping video with scrubbed UI overlays running via GPU-composited CSS transforms.

### 5.3 Reduced-Motion & Accessibility Architecture
- Every Act must continue to strictly honor `prefers-reduced-motion: reduce`.
- In reduced-motion mode, all GSAP pinning and scrub triggers are safely torn down (`ctx.revert()`). The page collapses into a fast, elegant, unpinned editorial layout displaying high-resolution static photography from the corresponding scene folders.

---

## 6. Immediate Next Steps & Transition to Stage 3

1. **Stage 3 Scope Definition:**
   - Build **Act 03: The Textile Pavilion** in an isolated scene component ([src/views/cinematic/Act03TextileScene.tsx](file:///d:/Portfolio%20projects/Mittika/WEBSITE/src/views/cinematic/Act03TextileScene.tsx)).
   - Utilize `textile-pavilion-ambience.mp4` as ambient background and `macro-weave-bengal-cotton.mp4` for interactive thread exploration.
   - Ground all copy strictly in verified textile properties (warp/weft tension, uncalendered natural finish, handloom character).
2. **Preserve Production Isolation:**
   - Keep development strictly contained under `?cinematic` preview flag; maintain zero regressions on the primary production `ExperienceRouter`.
