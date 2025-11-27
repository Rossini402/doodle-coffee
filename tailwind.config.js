/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'doodle-bg': '#Fdf6e3', // Creamy Beige
        'doodle-yellow': '#F5C75D', // Brand Yellow
        'doodle-white': '#FFFFFF',
        'doodle-caramel': '#C68E17', // Caramel
        'doodle-orange': '#FF7F50', // Vitality Orange
        'doodle-black': '#000000',
      },
      boxShadow: {
        'doodle': '4px 4px 0px 0px #000000',
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
      },
      fontFamily: {
         // Using comic/handwritten style fonts as priority
         sans: ['"Comic Sans MS"', '"Chalkboard SE"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
