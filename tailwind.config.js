/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors:{
        secondary:"#1E40AF",
        primary:"#2563EB",
        accent:"#F59E0B",
      }
    },
  },
  plugins: [],
}