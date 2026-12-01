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
        brand: {
          deep: "#176B68",
          teal: "#268B83",
          soft: "#E8F4F2",
          sage: "#DDECE5",
          blue: "#EDF5FA",
          warm: "#FAFCFB",
        },
        surface: {
          DEFAULT: "#FAFCFB",
          white: "#FFFFFF",
          soft: "#E8F4F2",
          sage: "#DDECE5",
          blue: "#EDF5FA",
        },
        ink: {
          DEFAULT: "#203638",
          secondary: "#687B7C",
        },
        border: "#D9E7E4",
      },
      fontFamily: {
        heading: ["var(--font-manrope)", "Manrope", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(23, 107, 104, 0.05), 0 10px 28px -6px rgba(32, 54, 56, 0.06)",
        "card-hover": "0 16px 36px -8px rgba(23, 107, 104, 0.14), 0 4px 12px -2px rgba(32, 54, 56, 0.05)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
