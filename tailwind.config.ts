import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          red: "#ff1f2a",
          dark: "#08090b",
          gray: "#111217",
          muted: "#a1a1aa"
        }
      },
      boxShadow: {
        "soft-card": "0 20px 40px rgba(0,0,0,0.6)"
      },
      borderRadius: {
        xl: "1.25rem"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        countUp: {
          "0%": { opacity: "0", transform: "scale(0.5)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        }
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "counter-animate": "countUp 1s ease-out forwards"
      }
    }
  },
  plugins: []
};

export default config;

