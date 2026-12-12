import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const sans = ['"Nunito Variable"', 'system-ui', 'sans-serif'];

export default {
  darkMode: ["class"],
  content: {
    relative: true,
    files: ["../pages/**/*.{ts,tsx}", "../components/**/*.{ts,tsx}", "../app/**/*.{ts,tsx}", "../src/**/*.{ts,tsx}"],
  },
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans,
        display: sans,
        body: sans,
        cinzel: sans,
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          text: "hsl(var(--primary-text))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
          soft: "hsl(var(--destructive-soft))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
          soft: "hsl(var(--success-soft))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
          soft: "hsl(var(--warning-soft))",
        },
        area: {
          fisica: "hsl(var(--area-fisica))",
          mental: "hsl(var(--area-mental))",
          espiritual: "hsl(var(--area-espiritual))",
          profissional: "hsl(var(--area-profissional))",
          financeira: "hsl(var(--area-financeira))",
        },
        rarity: {
          comum: "hsl(var(--rarity-comum))",
          rara: "hsl(var(--rarity-rara))",
          epica: "hsl(var(--rarity-epica))",
          lendaria: "hsl(var(--rarity-lendaria))",
          mitica: "hsl(var(--rarity-mitica))",
        },
        // Temporary aliases for legacy consumers
        physical: "hsl(var(--physical))",
        mental: "hsl(var(--mental))",
        spiritual: "hsl(var(--spiritual))",
        professional: "hsl(var(--professional))",
        financial: "hsl(var(--financial))",
        // Rarity colors
        common: "hsl(var(--common))",
        uncommon: "hsl(var(--uncommon))",
        rare: "hsl(var(--rare))",
        epic: "hsl(var(--epic))",
        legendary: "hsl(var(--legendary))",
        // Rank colors
        "rank-e": "hsl(var(--rank-e))",
        "rank-d": "hsl(var(--rank-d))",
        "rank-c": "hsl(var(--rank-c))",
        "rank-b": "hsl(var(--rank-b))",
        "rank-a": "hsl(var(--rank-a))",
        "rank-s": "hsl(var(--rank-s))",
        "rank-ss": "hsl(var(--rank-ss))",
        "rank-sss": "hsl(var(--rank-sss))",
        // Special
        energy: "hsl(var(--energy))",
        xp: "hsl(var(--xp-glow))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "0.5rem",
        sm: "calc(var(--radius) - 4px)",
      },
      spacing: { 13: "3.25rem" },
      transitionDuration: { 400: "400ms" },
      boxShadow: { overlay: "0 8px 24px hsl(var(--foreground) / 0.12)" },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 10px hsl(195 100% 50% / 0.3)" },
          "50%": { boxShadow: "0 0 30px hsl(195 100% 50% / 0.7)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "electric-pulse": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "electric-pulse": "electric-pulse 1s ease-in-out infinite",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
