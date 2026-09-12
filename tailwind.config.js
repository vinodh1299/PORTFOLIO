/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        journalPaper: "#FBF9F5",
        journalCard: "#FFFFFF",
        journalInk: "#121411",
        journalMuted: "#5F635D",
        journalBorder: "#DCD7CE",
        journalSubtle: "#F2EFE8",
        editorialAmber: "#B87B2E",
        signalGreen: "#2D5940",
        stampRed: "#A8382B",
      },
      boxShadow: {
        'journal-card': '0 4px 20px -2px rgba(18, 20, 17, 0.05), 0 0 0 1px rgba(220, 215, 206, 0.8)',
        'journal-hover': '0 12px 30px -4px rgba(18, 20, 17, 0.1), 0 0 0 1px rgba(184, 123, 46, 0.4)',
        'blueprint': '0 8px 24px -4px rgba(45, 89, 64, 0.08), 0 0 0 1px rgba(45, 89, 64, 0.25)',
      },
      fontFamily: {
        editorial: ["'Newsreader'", "Georgia", "serif"],
        display: ["'Newsreader'", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
}
