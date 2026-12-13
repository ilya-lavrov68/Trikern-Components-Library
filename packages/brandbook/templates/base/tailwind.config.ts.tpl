import type { Config } from "tailwindcss"
import animate from "tailwindcss-animate"

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
{{#if tech.framework === "next"}}
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
{{/if}}
  ],
  theme: {
    extend: {
      colors: {
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: { DEFAULT: "var(--primary)", foreground: "var(--primary-foreground)" },
        secondary: { DEFAULT: "var(--secondary)", foreground: "var(--secondary-foreground)" },
        destructive: { DEFAULT: "var(--destructive)", foreground: "var(--destructive-foreground)" },
        success: { DEFAULT: "var(--success)", foreground: "var(--success-foreground)" },
        warning: { DEFAULT: "var(--warning)", foreground: "var(--warning-foreground)" },
        info: { DEFAULT: "var(--info)", foreground: "var(--info-foreground)" },
        muted: { DEFAULT: "var(--muted)", foreground: "var(--muted-foreground)" },
        accent: { DEFAULT: "var(--accent)", foreground: "var(--accent-foreground)" },
        popover: { DEFAULT: "var(--popover)", foreground: "var(--popover-foreground)" },
        card: { DEFAULT: "var(--card)", foreground: "var(--card-foreground)" },
        surface: {
          DEFAULT: "var(--surface)",
          low: "var(--surface-container-low)",
          container: "var(--surface-container)",
          high: "var(--surface-container-high)",
          error: "var(--surface-error)",
        },
        ink: "var(--ink)",
        "on-dark": "var(--on-dark)",
        brand: {
{{tokens.brandTailwindColors}}
        },
      },
      borderRadius: {
        xs: "var(--radius-micro)",
        sm: "var(--radius-control)",
        md: "var(--radius-control)",
        lg: "var(--radius-item)",
        xl: "var(--radius-panel)",
        "2xl": "var(--radius-panel)",
        full: "var(--radius-pill)",
      },
      fontFamily: {
        sans: [{{typography.bodyTailwind}}],
        display: [{{typography.displayTailwind}}],
        heading: [{{typography.headingTailwind}}],
        ui: [{{typography.uiTailwind}}],
        mono: [{{typography.monoTailwind}}],
      },
      boxShadow: {
        sm: "{{shadow.sm}}",
        md: "{{shadow.md}}",
        lg: "{{shadow.lg}}",
      },
    },
  },
  plugins: [animate],
}

export default config
