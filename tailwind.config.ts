import type { Config } from "tailwindcss";

// Styling lives in src/app/globals.css. Tailwind provides the base reset and
// a few utilities (e.g. the skip link in layout.tsx).
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};

export default config;
