/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
        "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
 
  ],
  theme: {
    extend: {
       fontFamily: {
        open: ['"Open Sans"', 'sans-serif'],
      },
        screens: {
      mm: "375px",
      ml: "425px",
      tb: "768px",
      lg: "1024px",
    },
    },
  },
  plugins: [],
}

