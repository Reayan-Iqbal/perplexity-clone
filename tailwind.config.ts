import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        border: "hsl(220 13% 91%)",
        input: "hsl(210 16% 92%)",
        ring: "hsl(222 13% 45%)",
        background: "#f5f7fb",
        foreground: "#0b0d16",
        muted: {
          DEFAULT: "hsl(225 16% 95%)",
          foreground: "hsl(225 13% 55%)",
        },
        card: {
          DEFAULT: "#ffffff",
          foreground: "#0b0d16",
        },
        primary: {
          DEFAULT: "#111827",
          foreground: "#f5f7fb",
        },
        secondary: {
          DEFAULT: "#f0f2f8",
          foreground: "#111827",
        },
        accent: {
          DEFAULT: "#dfe6fb",
          foreground: "#111827",
        },
      },
      borderRadius: {
        lg: "18px",
        md: "12px",
        sm: "8px",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        mono: ["var(--font-mono)", ...fontFamily.mono],
      },
      boxShadow: {
        subtle: "0 10px 40px rgba(15, 23, 42, 0.12)",
        inset: "inset 0 1px 0 rgba(11, 13, 22, 0.08)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.28s ease forwards",
        "pulse-soft": "pulse-soft 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

