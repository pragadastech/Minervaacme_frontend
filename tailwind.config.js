/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        muted: "var(--color-muted)",
        accent: "var(--color-accent)",
        "accent-foreground": "var(--color-accent-foreground)",
        surface: "var(--color-surface)",
        border: "var(--color-border)",
        ink: "#0B0F14",
        chalk: "#F7F5F2",
        teal: {
          DEFAULT: "#0D9488",
          dark: "#0F766E",
        },
        admin: {
          bg: "#0F1419",
          panel: "#161C24",
          border: "#243041",
          muted: "#8B98A8",
          accent: "#14B8A6",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Syne", "sans-serif"],
        body: ["var(--font-body)", "DM Sans", "sans-serif"],
        admin: ["var(--font-admin)", "IBM Plex Sans", "sans-serif"],
      },
      maxWidth: {
        content: "var(--container-max, 1200px)",
      },
      spacing: {
        section: "var(--section-y, 6rem)",
      },
      borderRadius: {
        theme: "var(--radius, 0.5rem)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
