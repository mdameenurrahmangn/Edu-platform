/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#4F46E5",   // Indigo
          secondary: "#0F172A", // Slate Dark
          accent: "#F59E0B",    // Amber
          soft: "#F8FAFC",      // Off-white background
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'brand': '12px',
      }
    },
  },
  plugins: [],
}