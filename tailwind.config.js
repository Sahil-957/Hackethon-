/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        body: ['"Manrope"', "sans-serif"],
      },
      colors: {
        surface: {
          50: "#f6f7fb",
          100: "#eceff5",
          900: "#101520",
          950: "#0a0f17",
        },
        accent: {
          400: "#36d399",
          500: "#10b981",
          600: "#059669",
        },
      },
      boxShadow: {
        panel: "0 24px 80px rgba(15, 23, 42, 0.15)",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.55" },
          "50%": { transform: "scale(1.06)", opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-glow": "pulseGlow 1.8s ease-in-out infinite",
        "slide-up": "slideUp 0.4s ease-out",
      },
    },
  },
  plugins: [],
};
