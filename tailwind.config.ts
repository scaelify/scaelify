import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { ink: "#070B0D", coal: "#0D1417", paper: "#EDEAE2", bone: "#F4F1EA", smoke: "#8A9BA0", accent: "#9DB8BF", line: "rgba(7,11,13,0.14)" },
    fontFamily: { display: ["Archivo", "Helvetica Neue", "Arial", "sans-serif"], sans: ["Archivo", "Helvetica Neue", "Arial", "sans-serif"] },
    letterSpacing: { mega: "-0.04em" }
  }},
  plugins: [
    plugin(({ addVariant }) => {
      addVariant("in-ink", ".bg-ink &");              // inside a dark section
      addVariant("mouse", "@media (hover: hover)");   // devices that can hover
      addVariant("touch", "@media (hover: none)");    // devices that can't
    }),
  ]
};
export default config;
