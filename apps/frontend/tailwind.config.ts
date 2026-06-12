import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#fdfaf5",
          100: "#f9f2e4",
          200: "#f2e4c9",
        },
        terra: {
          400: "#c2714f",
          500: "#b05c38",
          600: "#924b2c",
        },
        forest: {
          700: "#2d4a3e",
          800: "#1e3329",
          900: "#121f19",
        },
        sand: {
          300: "#d9c9a8",
          400: "#c9b48a",
          500: "#b89e6e",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
