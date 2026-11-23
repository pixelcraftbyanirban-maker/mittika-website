# REFERENCE TEARDOWN: MIU MIU — "A HOUSE THAT WE SHAPED" (`immersivebags.miumiu.com`)

**Studio:** Merci-Michel (Paris)  
**Accolades:** Awwwards Site of the Day, Developer Award, FWA of the Day  
**Tech Stack:** WebGL2, Three.js, GSAP, Web Audio API, Nuxt/Vue  
**Campaign Context:** Global luxury campaign for the *Arcadie* and *Wander* handbag collections.

---

## 1. Executive Summary & Core Concept

Rather than deploying a conventional high-fashion grid, Miu Miu and Merci-Michel constructed a **virtual Haussmannian apartment** where luxury goods live organically as artifacts within an intimate domestic narrative. 

The site rejects the cold, sterile catalog format in favor of **environmental curiosity**:
- **Products as Protagonists, Not SKUs:** Bags are not isolated on white pedestals; they are placed on armchairs, draped by doors, and tucked beside antique objects.
- **The Narrative Anchor (The Notebook):** A persistent virtual journal records the visitor's discoveries. As users interact with doors, phones, and View-Masters, the notebook fills with poetic fragments and sketches, transforming passive shopping into an editorial quest.

---

## 2. Spatial Architecture & Camera Choreography

### A. Curated Rails vs. Uncontrolled 6DOF
- **The Anti-Game Decision:** The site deliberately avoids open first-person movement (WASD / free roam), which disorients non-gamer luxury consumers and triggers motion sickness.
- **Cinematic Dolly & Nodal Pivots:** The camera glides along carefully scripted bezier curves. It behaves like an art director's camera crane: deliberate acceleration, smooth decrescendo into contemplation nodes, and locked focal lengths.
- **Micro/Macro Perspective Shifts:** The user transitions between three spatial tiers:
  1. *Macro Room Scale:* Atmospheric overview of the apartment volume.
  2. *Nodal Interactive Plinth:* Focused framing of a specific vignette (chair, table, door).
  3. *Tactile Micro View:* Extreme close-up on physical artifacts (e.g., peering through a View-Master, inspecting leather grain).

---

## 3. Visual & Technical Engineering (The "Lightweight 3D" Secret)

A critical revelation of the Merci-Michel production pipeline: **they did not build heavy, dense 3D CAD environments in Blender or Maya.**

- **Photobashing & Camera Projection Mapping:** Because they only had 2D campaign photos and limited shoot days, the studio projected high-resolution 2D photography onto low-poly geometric proxy volumes.
- **Baked Lighting & Ambient Occlusion:** Lighting, soft shadows, and warm sunbeams are baked into lightweight texture maps rather than calculated in real-time, delivering flawless 60 FPS even on mid-range mobile GPUs.
- **Asset Weight Budgeting:** By combining procedural geometric planes, pre-rendered texture plates, and selective shader depth, the entire initial scene loads within seconds.

---

## 4. UI/UX & Commerce Bridging

- **Minimalist HUD:** UI controls (sound toggle, notebook drawer, room index) are pushed to the extreme perimeter with whisper-thin typography, keeping the spatial canvas unobstructed.
- **Tactile Micro-interactions:** Interacting with an object isn't a generic browser hover; elements react with physical weight, audio clicks, and inertia.
- **The Commerce Tension (And Its Limitation):** Miu Miu's site is primarily an editorial marketing campaign that links out to the main Prada/Miu Miu e-commerce checkout. MITTIKĀ must go further by integrating genuine transactional commerce (size selection, bag drawer, multi-currency pricing, in-situ cart persistence) directly into the experience.

---

## 5. Direct Translation to MITTIKĀ: What We Adopt & What We Elevate

| Dimension | Miu Miu ("A House That We Shaped") | MITTIKĀ Translation & Elevation |
|---|---|---|
| **Setting** | French Haussmannian Apartment | Contemporary Indian Architectural Earth-Chamber (Plaster, Sunken Courtyards, Minimal Plinths) |
| **Hero Material** | *Matelassé* Quilted Leather | Indian Handloom Textiles (Slubbed Matka Silk, Delicate Jamdani, Kantha, Indigo Dyes) |
| **Progress Tracker** | "The Notebook" (Poetic fragments) | **"The Weaver's Swatchbook"** (Collects tactile fabric cards, yarn origins, and selected garments) |
| **Camera Movement** | Cinematic rail-to-node transitions | Rail-to-node spatial traversal (Entrance Portal → Central Gallery → Textile Pavilion) |
| **Asset Technique** | 2.5D Photobashing + Projection on Low-Poly Three.js Geometry | Procedural Three.js architectural volumes + high-res texture projection + video ambient plates |
| **Commerce Depth** | Campaign link-out to external store | **Full In-Situ Commerce:** Non-disruptive slide-out PDP, real-time size selection, instant shopping bag |
| **Mobile Strategy** | Responsive WebGL view | **Smart Dual-Engine:** Lightweight spatial viewer on high-end mobile + seamless instant editorial catalog toggle |
