import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50:"#f0f4ff", 100:"#dde6ff", 200:"#c2d1ff", 300:"#9cb2ff",
          400:"#7589ff", 500:"#5462ff", 600:"#3a3ef5", 700:"#2f31d9",
          800:"#2828af", 900:"#1e1f6b", 950:"#0d0e3f"
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
