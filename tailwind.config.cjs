/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Taken from the portrait: amber backdrop, navy suit, white shirt.
        amber: "#f5a524",
        ink: "#131a2c", // main text and dark areas
        slate: "#4f596d", // secondary text on white
        mist: "#f1f3f7", // quiet background
        line: "#d8dde6", // hairlines
      },
      fontFamily: {
        sans: ["'Mona Sans'", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "80rem",
      },
    },
  },
  plugins: [],
};
