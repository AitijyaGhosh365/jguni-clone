import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0b1426",
          50: "#f4f5f7",
          100: "#e6e8ec",
          200: "#c4c8d2",
          300: "#9aa1b3",
          400: "#5f6987",
          500: "#384364",
          600: "#1e2847",
          700: "#131c39",
          800: "#0b1426",
          900: "#070d1a",
        },
        bone: {
          DEFAULT: "#f5efe4",
          50: "#fbf8f2",
          100: "#f5efe4",
          200: "#ebe2cf",
          300: "#dccfaf",
          400: "#c7b388",
          500: "#b09865",
        },
        saffron: {
          DEFAULT: "#e07a2a",
          50: "#fdf4eb",
          100: "#fae3cc",
          200: "#f4c595",
          300: "#eda35d",
          400: "#e58838",
          500: "#e07a2a",
          600: "#bf5d18",
          700: "#984615",
        },
        coral: "#ef4e3a",
        moss: "#3a5f4a",
      },
      fontFamily: {
        display: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-slow": "marquee 60s linear infinite",
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fadeIn 1s ease-out both",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 18s linear infinite",
        blob: "blob 14s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-20px) scale(1.05)" },
          "66%": { transform: "translate(-20px,15px) scale(0.95)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        grain:
          "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.4 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
    },
  },
  plugins: [],
};
export default config;
