/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light "ivory" zone — the site's primary canvas
        ivory: '#F7F2E4',
        paper: '#FCFAF3',

        // Dark "forest" zone — full-bleed accent bands (hero, footer, alternating sections)
        forest: {
          DEFAULT: '#212F1B',
          50: '#EEF1E7',
          100: '#D7DEC8',
          200: '#3A4C31',
          300: '#2C3D25',
          400: '#263521',
          500: '#212F1B',
          600: '#1A2516',
          700: '#141C11',
        },

        // Text on the ivory zone
        ink: '#20291B',
        'ink-soft': '#59674F',

        // Text / borders on the forest zone
        linen: {
          50: '#FBF8F1',
          100: '#EDEDDD',
          200: '#D7DEC8',
          300: '#B9C4A4',
          400: '#93A17D',
          500: '#748462',
        },

        // A single, sparing accent for stars, focus rings and tiny highlights
        gold: {
          400: '#CDAE72',
          500: '#B6935A',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        marquee: 'marquee linear infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
