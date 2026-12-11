/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#111111",
        sidebar: "#000000",
        fg: "#ffffff",
        muted: "#777777",
        gold: "#f3c623",
      },
      fontFamily: {
        display: ['"Abril Fatface"', "Georgia", "serif"],
        sans: ['"Poppins"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
