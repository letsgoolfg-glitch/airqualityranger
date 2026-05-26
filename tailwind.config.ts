import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.*"],
  theme: { extend: { colors: { primary: "#ef4444", accent: "#dc2626", dark: { 900: "#0a0a0f", 800: "#12121a", 700: "#1a1a25", 600: "#222230" } } } },
  plugins: [],
};
export default config;
