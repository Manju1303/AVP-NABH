import type { Config } from "tailwindcss";

const config: Config = {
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
          50: "#F0F4F8",
          100: "#DCE5EE",
          200: "#B8CADC",
          300: "#8FAAC6",
          400: "#5F83A8",
          500: "#355C84",
          600: "#1D4265",
          700: "#102B46",
          800: "#0B1F34",
          900: "#061322",
        },
        teal: {
          DEFAULT: "#168C9A",
          50: "#EDF8FA",
          100: "#D5EFF3",
          200: "#AADFE7",
          300: "#6FC6D3",
          400: "#33A6B6",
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
          500: "#BC9044",
          600: "#946E2F",
          700: "#6E5121",
        },
        surface: {
          DEFAULT: "#F3F7FA",
          white: "#FFFFFF",
          muted: "#E8EFF5",
        },
        ink: {
          DEFAULT: "#243447",
          muted: "#516378",
          subtle: "#738599",
        },
        border: "#DCE5EE",
      },
      fontFamily: {
        heading: ["var(--font-jakarta)", "Plus Jakarta Sans", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 43, 70, 0.04), 0 8px 24px -4px rgba(16, 43, 70, 0.06)",
        "card-hover": "0 12px 30px -6px rgba(16, 43, 70, 0.10), 0 4px 12px -2px rgba(22, 140, 154, 0.08)",
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
