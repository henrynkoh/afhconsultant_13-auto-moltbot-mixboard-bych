import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        afh: {
          navy: "#0f172a",
          slate: "#1e293b",
          accent: "#0ea5e9",
          mint: "#99f6e4",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
