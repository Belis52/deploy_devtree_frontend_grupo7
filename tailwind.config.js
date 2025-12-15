/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      backgroundImage: {
        "home" : "url('/bg2.png')"
      },
      backgroundSize: {
        "home-xl" : "47%"
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms')
  ],
}
