# MITTIKĀ — INTERACTION SPECIFICATION
**Living Technical Specification**  
*Synchronized with `/docs/EXPERIENCE_BLUEPRINT.md` and `/docs/SCREEN_INTERACTION_INVENTORY.md`.*

## 1. Primary User Journey Maps

### A. Spatial Discovery Journey
1. **Landing / Entrance:** User arrives at the architectural threshold. Optional muted audio indicator visible. Title and primary CTA: "Enter Gallery" with secondary "Explore Index".
2. **Transition to Gallery:** Clicking "Enter Gallery" initiates a controlled camera move through the portal into the Central Fashion Gallery.
3. **Gallery Exploration:** User moves between pedestals displaying garments via controlled camera transitions between predefined spatial positions.
4. **Garment Discovery:** User clicks on an interactive garment pedestal. Camera glides smoothly to an intimate, garment-focused framing.
5. **Product Detail (PDP):** Contextual drawer opens from the right; background 3D dims gently; multi-angle photography and verified material specs are shown.
6. **Add to Bag:** User selects verified available size and clicks "Add to Bag". Subtle visual confirmation; counter increments.
7. **Bag Review:** User opens bag drawer to review cart before continuing exploration or proceeding to the inquiry-based checkout.

### B. Direct Shopping Journey
1. **Landing / Mode Switch:** User clicks "Editorial Index" on the persistent HUD (or navigates to `/collection`).
2. **Catalog Grid:** Clean, responsive editorial grid displaying all garments with names and verified material tags.
3. **Filter/Scan:** User filters by provisional material attributes (e.g. Handloom Indigo, Matka Silk) once verified. No sorting dropdown (curated collection).
4. **Product Selection:** User clicks a product card.
5. **Product Detail:** Same contextual PDP drawer slides open over the grid.
6. **Add to Bag:** User chooses available size, clicks "Add to Bag", and proceeds to bag.

### C. Textile Exploration Journey
1. **Entry Point:** From Gallery or via persistent HUD Wayfinder, user selects "Textile Pavilion".
2. **Spatial Pavilion:** Camera transitions into the sunlit textile chamber showcasing craft installations: Jamdani, Kantha, and Handloom Yarn Dyeing.
3. **Macro Inspection:** User clicks an installation node to open the Textile Detail sheet featuring macro weave imagery and craft documentation.
4. **Return:** User closes sheet and returns to the Pavilion, or uses the HUD Wayfinder to transition to the Central Gallery or Editorial Index.

### D. Brand Exploration Journey
1. **Entry Point:** User selects "Brand Story" from the HUD Wayfinder at any time.
2. **Brand Presentation:** Typography-driven editorial layout on paper background (`#FAFAFA`) covering Indian textile heritage, brand philosophy, and modern tailoring.
3. **Return:** Clear navigation links ("Return to Gallery" or "Explore Collection") return the user directly to their prior exploration state.

### E. Purchase & Inquiry Journey (MVP)
1. **Product Detail View:** User selects an available size derived from verified product data.
2. **Add to Bag:** Visual button confirmation ("Added to Bag"); bag count increments in HUD.
3. **Shopping Bag Drawer:** User reviews selected line items, changes quantities (`- 1 +`), or removes items. Real-time subtotal updates.
4. **Order Review:** User clicks "Proceed to Checkout" to transition to the Order Review view.
5. **Customer Details:** User enters contact details (Name, Email, Delivery Region).
6. **Order Inquiry Submission:** User clicks "Submit Order Inquiry".
7. **Confirmation State:** Clean confirmation message with inquiry reference details and an option to return to browsing.

---

## 2. Navigation & State Logic

- **Persistent HUD:** Visually minimal viewport utility layer (`z-index: 50`). Restrained typography. Contains Section Wayfinder (left), MITTIKĀ wordmark (center), Mode Switcher (`Spatial` | `Index`), Audio Toggle (muted by default), and Bag Trigger (right).
- **Mode Switching:** Switching between `Spatial` and `Editorial` preserves:
  - Active garment focus.
  - Cart contents and open/close state.
  - Scroll position in Editorial Index.
  - Camera location in Spatial Mode.
- **Section Return:** Every overlay/drawer has an explicit Close button (`×`), responds to `Escape` key, and closes when clicking outside the scrim.
- **State Store (Zustand):**
  - `activeMode`: `'spatial' | 'editorial'`
  - `activeSection`: `'entrance' | 'gallery' | 'textiles' | 'story'`
  - `focusedGarmentId`: `string | null`
  - `pdpOpen`: `boolean`
  - `bagOpen`: `boolean`
  - `audioMuted`: `boolean` (strictly initialized as `true`, zero autoplay)
  - `cart`: `Array<{ garmentId, size, quantity, unitPrice }>`

---

## 3. Spatial Interaction Rules

- **Camera Behavior:** Controlled, smooth camera transitions between predefined spatial locations. No complex first-person physics or disorienting 6DOF free roam.
- **Garment-Focused Framing:** Selecting a garment brings the camera into a deliberate, stable 3/4 framing while the PDP drawer opens.
- **Minimal Parallax:** Subtle, clamped cursor or gyro parallax restricted to small offsets to provide depth without disorientation.
- **Wayfinding & Non-Destructive Navigation:** The HUD is permanently anchored. Clicking "Gallery" or the MITTIKĀ wordmark smoothly navigates the camera to the primary central vista without clearing the shopping bag, selected variants, or user state.
- **Bypass Guarantee:** The user is never forced to traverse the 3D gallery to buy. Clicking `[Index]` provides an immediate 1-click bypass to the full catalog.

---

## 4. Editorial Mode Rules

- **Layout:** High-fashion 2-to-3 column responsive grid with generous negative space (`#FAFAFA` background).
- **Filters:** Provisional text filters based on verified material attributes. No unnecessary or speculative categories.
- **Sorting:** Omitted for MVP. The collection is tightly curated; sorting adds unnecessary clutter.
- **Product Card:** High-resolution photography, garment title, material description, price. Hover reveals alternate angle. Click opens PDP drawer.

---

## 5. Product Experience (PDP) Rules

- **Structure:** Contextual drawer opening from the right (desktop) or bottom sheet (mobile).
- **Product Data:** Sizes, pricing, availability, and attributes are strictly derived from verified product information. No hardcoded or speculative size systems.
- **Image Switching:** Discrete thumbnail rail (Front, Back, Silhouette, Fabric Close-up).
- **Add to Bag Feedback:** Button transitions to "Added to Bag" for 1200ms; Bag counter pulses.
- **Availability States:** Unavailable sizes or sold-out items are clearly indicated and disabled.

---

## 6. Shopping Bag & Inquiry Checkout Rules

- **Slide-Out Drawer:** Right-hand slide-over (`w-full max-w-md`) over a semi-transparent scrim.
- **Item Controls:** Thumbnail, title, selected variant, unit price, quantity stepper `[- 1 +]`, "Remove" link.
- **Subtotal:** Automatically calculated based on verified unit price × quantity.
- **Empty State:** Minimal copy: "Your shopping bag is currently empty", with CTA: "Explore Collection".
- **MVP Checkout Workflow:**
  `Shopping Bag` → `Order Review` → `Customer Details` → `Order Inquiry Submission` → `Confirmation State`.
  (Strictly an inquiry-based workflow; zero premature payment gateway, tax, or shipping computation code).

---

## 7. Mobile Experience Rules

- **Simplified Spatial Carousel:** Horizontal swipe between exhibit pedestals. Tap to inspect. Zero complex drag-to-rotate camera controls.
- **Editorial Parity:** Editorial Index is accessible with 1 tap at all times.
- **Mobile Rendering Discipline:** Mobile spatial rendering prioritizes lightweight assets and responsive ergonomics, with direct access to Editorial Mode. Performance optimization and profiling are deferred to Stage 13.
- **Touch Targets:** Minimum 44×44px hit targets for all interactive controls.

---

## 8. Failure & Recovery Paths

- **WebGL Compatibility Failure:** Graceful automatic fallback to Editorial Index Mode on mount if WebGL2 is unsupported. (Dynamic FPS monitoring deferred to Stage 13).
- **Asset Fallback:** Neutral linen tone placeholder (`#E3DDD5`) with clean typography.
- **Non-Destructive Navigation:** Clicking the MITTIKĀ wordmark safely navigates the user back to the primary gallery vista without clearing shopping bag or selection state.
