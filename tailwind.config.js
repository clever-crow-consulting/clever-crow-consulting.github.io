/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Brand palette. "ink" is the near-black of the crow logo;
        // "crow" is the trustworthy slate-teal accent used for CTAs and links.
        ink: {
          50: "#f5f6f7",
          100: "#e6e8ea",
          200: "#cfd3d7",
          300: "#aab1b8",
          400: "#7e8893",
          500: "#5f6a76",
          600: "#4b545e",
          700: "#3e454e",
          800: "#363c43",
          900: "#1d2126",
          950: "#121417",
        },
        crow: {
          50: "#eff8f8",
          100: "#d7eded",
          200: "#b3dcdd",
          300: "#80c3c6",
          400: "#48a2a7",
          500: "#2d858b",
          600: "#286c73",
          700: "#26585e",
          800: "#26494e",
          900: "#233e43",
          950: "#11272b",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "72rem",
      },
      transitionProperty: {
        theme: "background-color, border-color, color, fill, stroke",
      },
    },
  },
  plugins: [],
};
