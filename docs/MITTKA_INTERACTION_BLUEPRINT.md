# Mittka Website Interaction Blueprint

**Purpose:** Define how visitors explore Mittka’s modern dresses and discover the traditional thread and craft behind them.

**Brand framing:** Mittka creates modern-day dresses made with traditional thread. Use “Mittka” as the brand name. Do not introduce a specific region, artisan group, fiber, dye method, or technique into visitor-facing copy unless Mittka confirms it.

**Design intent:** Adapt the reference experience’s object-led discovery pattern—notice, explore, reveal, continue—without copying its brand, story, or visual assets. Mittka’s journey is about the relationship between thread, fabric, and a contemporary dress.

## 1. Experience principles

1. **Lead with the dress.** Visitors should understand the silhouette and how to explore it before reading long craft copy.
2. **Make the material tangible.** Let people move from a garment detail to its thread or textile story, then back to the dress.
3. **Keep discovery optional.** Visitors can use the lookbook, product details, or inquiry path without collecting every story.
4. **Give each interaction a clear response.** A hotspot opens a defined detail; a save action confirms that it was added to the visitor’s folio.
5. **Use motion to reveal, not delay.** Cinematic video supports room changes or material transitions. Every essential action remains available without video.
6. **Keep craft claims accurate.** Source copy currently includes specific Bengal, artisan, and production claims. Review them with Mittka before presenting them as factual brand commitments.

## 2. Journey map

```mermaid
flowchart LR
  A[Entrance: meet Mittka] --> B[Gallery: explore a dress]
  B --> C[Reveal silhouette and construction details]
  C --> D[Follow thread to the Textile Pavilion]
  D --> E[Explore a textile and its confirmed craft story]
  E --> F[Save a note to the Mittka Folio]
  F --> G[Return to dress details]
  G --> H[Add dress to inquiry folio]
  H --> I[Review inquiry and contact details]
  B --> J[Lookbook: browse directly]
  D --> J
  J --> C
```

The “Mittka Folio” is a working name for a lightweight discovery journal, separate from the existing inquiry bag. The final product name can be chosen later.

## 3. Screen-by-screen blueprint

| Screen | Visitor goal | Interaction | Result and next step |
|---|---|---|---|
| **Entrance** | Understand the brand and begin exploring | Primary action enters the dress gallery. A secondary action opens the collection index. A small “Open Folio” action explains optional discoveries. | Visitor knows this is a dress-led experience and can choose immersive or direct browsing. |
| **Dress Gallery** | Find a dress worth exploring | Select a dress/plinth. Offer explicit controls for front, detail, and movement views when those assets exist. A visible “Explore the thread” action links the dress to its associated textile. | Product detail opens without losing the selected dress. Textile link carries the visitor to the relevant specimen. |
| **Dress Detail** | Understand fit, material, and construction | Select image/detail/motion views; reveal annotated detail points such as neckline, sleeve, seam, or drape only when the chosen dress data supports them. Choose a size or consultation option and add to inquiry. | Clear confirmation appears; visitor can continue exploring or open the inquiry bag. |
| **Textile Pavilion** | See and understand the material | Select a specimen, zoom into the macro image, and reveal thread/weave facts in progressive layers: short explanation first, optional deeper details second. A “Used in this dress” action links back to related garments. | Visitor sees the material-to-dress connection and can save a craft note to the Folio. |
| **Brand Story** | Learn why Mittka combines traditional thread with modern dress design | Read short chapters with relevant imagery. Chapter actions can reveal a quote or process detail, then link to a related textile or dress. | Story discovery enriches product context; it never blocks browsing or inquiry. |
| **Lookbook** | Browse the full collection quickly | Keep the existing filters and cards. Add clear dress category/material labels and direct routes to details. | Visitors can reach the same product and textile interactions without completing the immersive journey. |
| **Mittka Folio** | Revisit discoveries | Open from the persistent navigation. Show saved notes, progress if used, and a “Return to this room” action. | Journal is a lightweight overlay; closing it returns to the prior view and focus target. |
| **Inquiry flow** | Ask about a dress | Retain the bag/review/contact flow. Clearly explain what happens after submission and show confirmation only after the inquiry is actually delivered. | Visitor receives a real confirmation or an honest error/retry path. |

## 4. Initial discovery set

Start with three discoveries, then expand only after the first interactions work well:

| Discovery | Suggested placement | Story payoff |
|---|---|---|
| **The Thread** | Textile macro view | A short, verified explanation of the thread or textile used in a featured dress. |
| **The Surface** | Dress detail view | A close-up that connects the textile’s visible texture to the finished garment. |
| **The Form** | Gallery or dress detail | A concise explanation of how the dress’s modern silhouette uses or responds to the material. |

Each discovery should have a stable ID, a title, concise copy, associated asset, related dress/textile IDs, and a plain-language confirmation when saved. Do not invent facts to fill missing data; use a neutral “Explore this detail” interaction until the copy is confirmed.

## 5. Interaction and state model

Add a small discovery state module rather than mixing journal state into commerce navigation.

- `foundDiscoveryIds`: unique IDs the visitor has saved.
- `activeDiscoveryId`: note currently being viewed, if any.
- `previousDestination`: view to restore when the Folio closes.
- `relatedGarmentId` / `relatedTextileId`: links between the current dress and material.
- Optional persistence: local storage for saved notes. Provide a clear reset action. Do not store personal information in this state.

Recommended component/data boundaries:

- `src/data/discoveries.ts`: validated discovery copy, IDs, asset paths, and garment/textile links.
- `src/context/DiscoveryContext.tsx`: save/remove/reset and progress state.
- `src/components/04-content/DiscoveryHotspot.tsx`: semantic button for a discoverable scene detail.
- `src/components/05-overlays/MittkaFolioDrawer.tsx`: review saved discoveries and return to the relevant view.
- Existing `NavigationContext` continues to own destinations and product/textile drawers; existing `BagContext` continues to own inquiries.

These are proposed additions, not existing files.

## 6. Reuse the existing site and assets

- **Architecture backgrounds:** `public/assets/architecture/entrance-sanctuary.png`, `wide-gallery.png`, `colonnade-gallery.png`, `rotunda-pavilion.png`, and `sunlit-gallery.png` can establish the rooms.
- **Dress and garment imagery:** use the existing `public/assets/garments/` and `public/assets/models/` images only where they accurately depict Mittka’s current products.
- **Thread and textile stories:** `public/assets/materials/` includes macro textiles, Kantha embroidery, a loom image, and yarn dyeing imagery. Verify each image’s relevance and usage rights before assigning it to a specific product story.
- **Motion:** reuse the current `VIDEO_CATALOG` and `AmbientVideo` playback coordinator for intentional room or detail reveals. Do not add background autoplay to every hotspot.
- **Navigation:** extend the existing desktop HUD/mobile bars with a Folio entry and discovery count; keep the inquiry bag as a separate control.

## 7. Responsive and accessible behavior

- Hotspots are actual buttons with names such as “Explore the sleeve detail,” not unlabeled coordinates.
- On mobile, provide an equivalent labeled detail list or card strip; don’t require precise image tapping.
- Every motion reveal has a static image/copy equivalent, respects reduced motion, and can be skipped.
- Folio and detail overlays trap focus, close with Escape, restore focus to their trigger, and prevent background controls from responding.
- Use `aria-pressed` or an equivalent state for selectable views, and announce saved-note confirmation to assistive technology.
- Associate every form label with its input, allow browser zoom, and expose validation errors clearly.
- Keep direct navigation to the Lookbook and inquiry path available throughout the experience.

## 8. Build sequence and completion checks

### Phase 1 — Content and data alignment

- Confirm the brand spelling is **Mittka** everywhere.
- Confirm which products are dresses and which existing catalog items are still current.
- Verify textile, thread, origin, maker, and process descriptions with the brand.
- Map every current image/video to the specific dress or room it represents.

### Phase 2 — One complete interaction slice

- Choose one confirmed dress and its related textile.
- Add one accessible garment detail interaction, one thread/textile reveal, and one saved Folio note.
- Verify that “Explore the thread” and “Return to the dress” preserve context.

### Phase 3 — Expand to the collection

- Add the remaining dress and material interactions from verified data.
- Add optional discovery progress without gating the Lookbook or inquiry path.
- Add story links from Brand Story chapters to related dresses and textiles.

### Phase 4 — Polish and validate

- Test desktop and mobile layouts, keyboard-only operation, zoom, reduced motion, video failure, and overlay focus behavior.
- Test the real inquiry delivery path and its error/retry handling before presenting a successful submission message.
- Check loading on a slower connection and confirm that video remains optional and does not delay product access.

### Acceptance criteria

1. A visitor can reach and understand a dress without completing discoveries.
2. Every discovery has a clear trigger, reveal, close/return action, and accessible name.
3. A textile discovery links to at least one relevant dress, and the visitor can return without losing context.
4. The Folio count matches unique saved discoveries and remains separate from bag quantity.
5. The same discovery content is reachable on mobile without image-coordinate hunting.
6. No unsupported craft or provenance claim is presented as verified fact.
7. Inquiry confirmation corresponds to a real successful submission.

## 9. Current content gap to resolve before implementation

The current source catalog is not yet consistently a modern-dress catalog: it includes coats, tunics, trousers, and suits, while some copy identifies the brand as “MITTIKĀ” and makes specific Bengal-origin claims. Treat this blueprint’s dress-first framing as the target direction, not proof that the existing product copy and data are accurate. Align the catalog, images, labels, and story copy with Mittka’s confirmed products before building interactions around them.
