/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors : {
      blue : "#4692E1",
      orange : "#FF7F50",
      darkblue : "#FF7F50",
      purple : "#A883C5",
      darkgrey:'#212327',
      grey:'#212327',
      lightgrey:'#404045',
      },
    },
  },
  plugins: [],
}