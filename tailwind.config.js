/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAFA',
        linen: '#E3DDD5',
        'warm-black': '#2C241E',
        'indigo-navy': '#1C2A39',
        'clay-red': '#993333',
        'warm-ochre': '#E8A365',
        'border-linen': '#C8C2B8',

        // Formalized Cinematic Experience Tokens
        'canvas-dark': '#1C2A39',        // Indigo Navy gallery canvas (Acts 03 & 04)
        'canvas-charcoal': '#1C2A39',    // Indigo Navy canvas (Act 02 & Preview HUD)
        'bone-white': '#F7F5F0',         // Architectural bone-white text on dark canvas
        'thread-ochre': '#C4975A',       // Raw ochre vector thread stroke
        'ochre': '#C4975A',              // Canonical ochre accent token alias
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Recoleta', 'Georgia', 'serif'],
        body: ['Inter', '"Neutral Grotesque"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      borderRadius: {
        none: '0px',
      },
    },
  },
  plugins: [],
}
