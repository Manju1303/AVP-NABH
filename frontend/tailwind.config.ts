import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#102B46",
          50: "#EEF3F8",
          100: "#D8E3EE",
          200: "#B1C7DD",
          300: "#84A6C7",
          400: "#547FA8",
          500: "#2E5A84",
          600: "#1D4265",
          700: "#102B46",
          800: "#0B1F34",
          900: "#061322",
        },
        teal: {
          DEFAULT: "#168C9A",
          50: "#EAF6F8",
          100: "#CEEBF0",
          200: "#9ED7E0",
          300: "#63BFCF",
          400: "#2DA4B3",
          500: "#168C9A",
          600: "#11727E",
          700: "#0D5862",
          800: "#093E46",
          900: "#05272C",
        },
        gold: {
          DEFAULT: "#D5AD67",
          50: "#FBF7EE",
          100: "#F5EAD4",
          200: "#EBD4A8",
          300: "#E0BF7E",
          400: "#D5AD67",
          500: "#BE9142",
          600: "#997231",
          700: "#735524",
        },
        surface: {
          DEFAULT: "#F3F7FA",
          white: "#FFFFFF",
          muted: "#E8EFF5",
        },
        ink: {
          DEFAULT: "#243447",
          muted: "#53657A",
          subtle: "#788A9E",
        },
        border: "#DCE5EE",
      },
      fontFamily: {
        heading: ["var(--font-jakarta)", "Plus Jakarta Sans", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(16, 43, 70, 0.06), 0 2px 6px -1px rgba(16, 43, 70, 0.04)",
        "card-hover": "0 14px 32px -6px rgba(16, 43, 70, 0.12), 0 4px 12px -2px rgba(22, 140, 154, 0.08)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
