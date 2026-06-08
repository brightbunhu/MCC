/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        primary: "#16C4E8",
        secondary: "#8FD8B8",
        accent: "#D6E56A",
        navy: {
          50: '#f0f7fb',
          100: '#ddeef6',
          200: '#b8ddef',
          300: '#83c4e3',
          400: '#47a5d1',
          500: '#2489bc',
          600: '#196fa1',
          700: '#175a84',
          800: '#184d6d',
          900: "#08141F",
          950: "#040a12",
        },
        textGray: "#4A5568",
        lightGray: "#F4F7F9",
      },
      fontFamily: {
        sans: ["Outfit", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Slightly scaled-down set to fix zoom issue
        'xs':   ['0.7rem',  { lineHeight: '1rem' }],
        'sm':   ['0.8rem',  { lineHeight: '1.25rem' }],
        'base': ['0.9rem',  { lineHeight: '1.5rem' }],
        'lg':   ['1rem',    { lineHeight: '1.75rem' }],
        'xl':   ['1.1rem',  { lineHeight: '1.75rem' }],
        '2xl':  ['1.25rem', { lineHeight: '1.75rem' }],
        '3xl':  ['1.5rem',  { lineHeight: '2rem' }],
        '4xl':  ['1.75rem', { lineHeight: '2.25rem' }],
        '5xl':  ['2.25rem', { lineHeight: '1.1' }],
        '6xl':  ['2.75rem', { lineHeight: '1' }],
        '7xl':  ['3.5rem',  { lineHeight: '1' }],
      },
      animation: {
        'fade-in':    'fadeIn 0.5s ease-out forwards',
        'slide-up':   'slideUp 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
