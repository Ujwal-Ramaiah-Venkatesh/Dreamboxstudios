/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF9F6',
        museum: '#FFFFFF',
        stone: '#F2EFE9',
        hairline: '#E5E0D8',
        espresso: '#141413',
        warmgray: '#66635E',
        umber: '#7C5D43',
        darkroom: '#0E0E0F',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
