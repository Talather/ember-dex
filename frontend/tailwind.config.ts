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
        ember: {
          50: "#fff1f1",
          100: "#ffe1e1",
          200: "#ffc7c7",
          300: "#ffa0a0",
          400: "#ff6b6b",
          425: "#ff5252",
          500: "#ff3333",
          600: "#ed1515",
          700: "#c80d0d",
          800: "#a50f0f",
          900: "#881414",
          950: "#4b0404",
        },
        dark: {
          900: "#0a0a0f",
          850: "#0e0e15",
          800: "#111118",
          700: "#1a1a24",
          600: "#242430",
          500: "#2e2e3d",
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      backgroundImage: {
        "ember-gradient": "linear-gradient(135deg, #ff3333 0%, #cc0000 50%, #8b0000 100%)",
        "ember-glow": "radial-gradient(circle, rgba(255,51,51,0.15) 0%, transparent 70%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
      },
      boxShadow: {
        "ember": "0 0 20px rgba(255, 51, 51, 0.3)",
        "ember-sm": "0 0 10px rgba(255, 51, 51, 0.2)",
        "ember-lg": "0 0 40px rgba(255, 51, 51, 0.4)",
        "ember-xl": "0 0 60px rgba(255, 51, 51, 0.5)",
        "ember-inner": "inset 0 0 20px rgba(255, 51, 51, 0.08)",
        "glass": "0 8px 32px rgba(0, 0, 0, 0.3)",
        "card-hover": "0 12px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 51, 51, 0.1)",
      },
      backdropBlur: {
        xl: "40px",
        "2xl": "60px",
        "3xl": "80px",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      animation: {
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 51, 51, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(255, 51, 51, 0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        gradientShift: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
