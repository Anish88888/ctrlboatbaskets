/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        leaf: "#14832b",
        deep: "#075b20",
        pale: "#f0f7dc",
        ink: "#101510"
      },
      boxShadow: {
        soft: "0 8px 28px rgba(21, 55, 23, .10)"
      }
    }
  },
  plugins: []
};