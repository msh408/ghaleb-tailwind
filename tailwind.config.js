/** @type {import('tailwindcss').Config} */
module.exports = {
 content: [
  "./index.html",
  "./src/**/*.{html,js}"
],
  theme: {
   screens:{
    sm:'576px',
    md:'768px',
    lg:'992px',
    xl:'1200px'
   },
   container:{
    center:true,
    padding:'1rem'
   },
   fontFamily:{
    poppins:['Poppins','sans-serif']
   },
  extend: {},
  },
  plugins: [],
}

