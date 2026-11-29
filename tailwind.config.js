/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Instrument Sans", "system-ui", "sans-serif"],
        display: ["Instrument Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      colors: {
        // Graphite, warm-tinted. Not #000, not #fff, and not the stock
        // indigo/violet/lime palette every generated portfolio ships with.
        night: "#080A09", // canvas
        panel: "#0F1211", // panels — one step above the canvas
        panel2: "#161A18", // wells, hover, table headers
        line: "#1F2421", // every hairline
        linesoft: "#151A17",
        fg: "#F2F0EA", // headings and values — bone, never pure white
        dim: "#9FA59A", // body, table cells
        faint: "#78877D", // labels, captions
        accent: "#D97B50", // the signal: active nav, primary action, one series
        accentdim: "#B5633A",
        ochre: "#8FA7B8", // a second data colour, never chrome
      },
      fontSize: { "2xs": "12px", xsm: "13px" },
      maxWidth: { shell: "1240px" },
      letterSpacing: { label: "0.01em" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
      borderRadius: { DEFAULT: "6px" },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
