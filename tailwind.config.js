/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        boardBg: "#1B1B1B",
        boardCard: "#232323",
        chalkWhite: "#F5F1E8",
        chalkMuted: "#B8B3A8",
        amberChalk: "#D9A05B",
        sageChalk: "#7FA98A",
        dividerChalk: "#3A3A3A",
        terracottaRed: "#C6685A",
      },
      boxShadow: {
        'chalk-card': '0 15px 35px -10px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(58, 58, 58, 0.8)',
        'chalk-hover': '0 20px 40px -10px rgba(0, 0, 0, 0.8), 0 0 15px 0 rgba(217, 160, 91, 0.25)',
      },
      fontFamily: {
        handwriting: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
}



