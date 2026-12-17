/** @type {import('tailwindcss').Config} */
// EchoData design tokens — charte graphique officielle.
// Les palettes d'accent héritées (teal, cyan, sky, indigo, violet, purple, rose, pink)
// sont remappées sur le cyan / bleu électrique de la marque pour garantir la cohérence.
const brandCyan = {
  50: '#E6FCFF', 100: '#B8F7FF', 200: '#85F1FF', 300: '#4DEBFF', 400: '#00E5FF',
  500: '#00C6EE', 600: '#079DEB', 700: '#0A7CC4', 800: '#0B5C96', 900: '#0B3D66', 950: '#082640',
};
const brandBlue = {
  50: '#EEF4FF', 100: '#DCE7FE', 200: '#BFD3FE', 300: '#93B4FD', 400: '#5F8EF7',
  500: '#3B74F0', 600: '#2563EB', 700: '#1D4FD0', 800: '#1E40AF', 900: '#1E3A8A', 950: '#101C32',
};

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: brandCyan,
        sky: brandCyan,
        cyan: brandBlue,
        indigo: brandBlue,
        violet: brandBlue,
        purple: brandBlue,
        rose: brandCyan,
        pink: brandBlue,
        coral: brandCyan,
        // Couleurs thémables (light / dark) : valeurs dans src/index.css
        brand: {
          cyan: '#00E5FF',
          mid: '#079DEB',
          blue: '#2563EB',
          ink: '#0A0A0A',
          night: 'rgb(var(--c-night) / <alpha-value>)',
          navy: 'rgb(var(--c-navy) / <alpha-value>)',
          card: 'rgb(var(--c-card) / <alpha-value>)',
          muted: 'rgb(var(--c-muted) / <alpha-value>)',
          line: 'rgb(var(--c-line) / <alpha-value>)',
          light: 'rgb(var(--c-light) / <alpha-value>)',
          fg: 'rgb(var(--c-fg) / <alpha-value>)',
          accent: 'rgb(var(--c-accent) / <alpha-value>)',
        },
        // Couleurs sombres fixes (zones toujours sombres)
        deep: '#080D1C',
        deepnavy: '#101C32',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(100deg, #00E5FF 0%, #079DEB 50%, #2563EB 100%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(0,229,255,.15), 0 10px 40px -10px rgba(0,229,255,.35)',
        card: '0 1px 0 rgba(255,255,255,.04) inset, 0 20px 40px -24px rgba(0,0,0,.7)',
      },
    },
  },
  plugins: [],
};
