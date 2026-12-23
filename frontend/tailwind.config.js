/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        museum: {
          brown: '#2C1810',
          cream: '#FAF7F2',
          gold: '#D4AF37',
          'gold-dark': '#B8962E',
          border: '#E8DDD0',
          bg: '#F0EAE0',
        },
      },
    },
  },
  plugins: [],
};
