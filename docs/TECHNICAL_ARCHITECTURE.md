# MITTIKĀ — TECHNICAL ARCHITECTURE (LIVING SPECIFICATION)

## 1. High-Level Technology Blueprint
- **Core Runtime:** React 19 / TypeScript / Vite
- **Styling & Tokens:** Tailwind CSS v4 / CSS Variables
- **Spatial 3D & Graphics Engine:** Three.js + React Three Fiber (R3F) + Drei
- **Motion & Micro-interactions:** GSAP + ScrollTrigger + Motion
- **State Management:** Zustand (Cart, Navigation, Audio/Mute, Spatial Camera State)
- **Asset Strategy:** Progressive WebP/AVIF textures, optimized MP4/WebM video streams, procedural Three.js architectural geometry, glTF/Draco where 3D geometry is introduced.

## 2. State & Mode Synchronization Architecture
- **Global Store (Zustand):**
  - `activeMode`: `'spatial' | 'editorial'`
  - `activeSection`: `'entrance' | 'gallery' | 'textiles' | 'story'`
  - `focusedGarmentId`: `string | null`
  - `pdpOpen`: `boolean`
  - `bagOpen`: `boolean`
  - `audioMuted`: `boolean` (strictly initialized as `true`, zero autoplay)
  - `cart`: `Array<{ garmentId, size, quantity }>`
- **Fail-Safe WebGL Compatibility Fallback:**
  - Automatic hardware and WebGL2 context detection on mount. If WebGL context creation fails or is unsupported by the browser, the application gracefully sets `activeMode: 'editorial'`, preserving the complete product catalog, textile stories, and shopping bag without broken screens.
  - Runtime FPS monitoring, dynamic geometry/texture degradation, and adaptive performance fallbacks are deferred to **Stage 13 — Performance**.

*(Will be continuously detailed as we progress through Stages 01 to 04)*
