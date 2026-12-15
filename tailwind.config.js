/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gallery: '#FFFFFF',
        alabaster: '#FAF8F5',
        stone: '#F3F1EC',
        hairline: '#E4E0D8',
        charcoal: '#161618',
        slateink: '#52525B',
        bronze: {
          DEFAULT: '#8B5E3C',
          deep: '#6F4E37',
        },
        darkband: '#141416',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
