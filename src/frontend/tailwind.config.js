import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
        // Dark romantic tokens
        obsidian: "oklch(var(--obsidian))",
        midnight: "oklch(var(--midnight))",
        crimson: {
          DEFAULT: "oklch(var(--crimson-glow))",
          glow: "oklch(var(--crimson-glow))",
          bright: "oklch(var(--crimson-bright))",
          deep: "oklch(var(--crimson-deep))",
        },
        // Legacy tokens
        rose: {
          blush: "oklch(var(--glass-border))",
          deep: "oklch(var(--crimson-glow))",
          petal: "oklch(var(--crimson-bright))",
        },
        burgundy: {
          DEFAULT: "oklch(var(--crimson-deep))",
          light: "oklch(var(--crimson-glow))",
        },
        cream: {
          DEFAULT: "oklch(var(--foreground))",
          dark: "oklch(var(--text-warm))",
        },
      },
      fontFamily: {
        cinzel: ['"Cinzel"', "Georgia", '"Times New Roman"', "serif"],
        playfair: ['"Playfair Display"', "Georgia", '"Times New Roman"', "serif"],
        poppins: ['"Poppins"', "system-ui", "sans-serif"],
        display: ['"Cinzel"', "Georgia", '"Times New Roman"', "serif"],
        body: ['"Poppins"', "system-ui", "sans-serif"],
        serif: ['"Playfair Display"', "Georgia", '"Times New Roman"', "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.3)",
        romantic: "0 4px 20px oklch(0.42 0.14 15 / 0.3), 0 1px 3px rgba(0,0,0,0.5)",
        "romantic-lg": "0 10px 40px oklch(0.42 0.14 15 / 0.4), 0 4px 12px rgba(0,0,0,0.6)",
        "crimson-glow": "0 0 20px oklch(0.42 0.14 15 / 0.5), 0 0 40px oklch(0.35 0.12 15 / 0.25)",
        film: "0 12px 48px rgba(0,0,0,0.7), 0 4px 12px rgba(0,0,0,0.5)",
        envelope: "0 8px 30px rgba(0,0,0,0.6), 0 2px 8px rgba(0,0,0,0.4)",
        polaroid: "0 0 20px oklch(0.42 0.14 15 / 0.2), 0 8px 32px rgba(0,0,0,0.6)",
        "polaroid-hover": "0 0 35px oklch(0.42 0.14 15 / 0.5), 0 12px 40px rgba(0,0,0,0.8)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float-bob": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-12px) rotate(2deg)" },
          "66%": { transform: "translateY(-6px) rotate(-2deg)" },
        },
        "heartbeat": {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.15)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.1)" },
          "70%": { transform: "scale(1)" },
        },
        "shimmer-glow": {
          "0%, 100%": { boxShadow: "0 0 15px oklch(0.42 0.14 15 / 0.3), 0 0 30px oklch(0.35 0.12 15 / 0.15)" },
          "50%": { boxShadow: "0 0 25px oklch(0.42 0.14 15 / 0.6), 0 0 50px oklch(0.35 0.12 15 / 0.3)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "bubu-wave": {
          "0%, 100%": { transform: "rotate(0deg)", transformOrigin: "bottom center" },
          "15%": { transform: "rotate(-15deg) scale(1.05)", transformOrigin: "bottom center" },
          "30%": { transform: "rotate(15deg) scale(1.05)", transformOrigin: "bottom center" },
          "45%": { transform: "rotate(-10deg)", transformOrigin: "bottom center" },
          "60%": { transform: "rotate(10deg)", transformOrigin: "bottom center" },
          "75%": { transform: "rotate(-5deg)", transformOrigin: "bottom center" },
        },
        "lock-shake": {
          "0%, 100%": { transform: "translateX(0) rotate(0)" },
          "10%": { transform: "translateX(-6px) rotate(-3deg)" },
          "20%": { transform: "translateX(6px) rotate(3deg)" },
          "30%": { transform: "translateX(-5px) rotate(-2deg)" },
          "40%": { transform: "translateX(5px) rotate(2deg)" },
          "50%": { transform: "translateX(-4px) rotate(-1deg)" },
          "60%": { transform: "translateX(4px) rotate(1deg)" },
          "70%": { transform: "translateX(-3px)" },
          "80%": { transform: "translateX(3px)" },
          "90%": { transform: "translateX(-1px)" },
        },
        "float-heart": {
          "0%": { transform: "translateY(0) rotate(-10deg) scale(1)", opacity: "0" },
          "10%": { opacity: "0.7" },
          "80%": { opacity: "0.4" },
          "100%": { transform: "translateY(-120vh) rotate(15deg) scale(0.8)", opacity: "0" },
        },
        "pulse-soft": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float-bob": "float-bob ease-in-out infinite",
        "heartbeat": "heartbeat 0.6s ease",
        "shimmer-glow": "shimmer-glow 2s ease-in-out infinite",
        "fade-in": "fade-in 0.5s ease both",
        "slide-up": "slide-up 0.6s ease both",
        "bubu-wave": "bubu-wave 1.5s ease-in-out infinite",
        "lock-shake": "lock-shake 0.5s ease",
        "float-heart": "float-heart linear infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "fade-in-up": "fade-in-up 0.6s ease both",
        "pulse-gentle": "pulse-soft 3s ease-in-out infinite",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
