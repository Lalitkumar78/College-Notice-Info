/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Deep navy - authority, academic tradition
        navy: {
          50: "#eef2f7",
          100: "#d7e0ec",
          200: "#aebfd8",
          300: "#7f9bbf",
          400: "#4f739e",
          500: "#325580",
          600: "#243f63",
          700: "#1E3A5F",
          800: "#162a46",
          900: "#0f1d31",
        },
        // Muted gold - achievement, seals, medals
        gold: {
          50: "#fbf6e7",
          100: "#f4e8c0",
          200: "#e9d287",
          300: "#dcbb56",
          400: "#C9A227",
          500: "#ab8a20",
          600: "#8a6f1a",
        },
        ink: "#1A2233",
        muted: "#5C6B7A",
        canvas: "#F7F8FA",
      },
      fontFamily: {
        display: ["'Source Serif 4'", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
