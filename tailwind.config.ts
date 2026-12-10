import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nb: {
          navy: "#0A1128", // Azul marinho profundo da logo
          cream: "#F5F0E1", // Creme/Off-white da logo
          gold: "#C5A059", // Dourado sutil para botões/destaques
          dark: "#111B3D", // Azul um pouco mais claro para cards
        }
      },
      fontFamily: {
        // Fontes elegantes para títulos e limpas para texto
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;