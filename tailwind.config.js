/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        akhyar: {
          green: '#064e3b', // Deep forest green matching premium Islamic institution branding
          gold: '#d97706',  // Warm gold / amber accent
          light: '#f0fdf4', // Soft minty white background
          sage: '#10b981'
        }
      }
    },
  },
  plugins: [],
}