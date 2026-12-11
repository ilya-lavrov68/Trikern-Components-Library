@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *), &:is([data-theme="dark"] *));

/* ─────────────────────────────────────────────────────────────────────────
   {{brand.name}} — design tokens
   Сгенерировано brandbook из .brandbook/brief.json ({{_meta.updatedAt}}).
   Правьте токены здесь; `brandbook generate` перезапишет файл и сделает
   бэкап .brandbook/backup/._
   ───────────────────────────────────────────────────────────────────────── */

:root {
  /* Shape */
  --radius: {{shape.radius}};
  --border-width: {{shape.borderWidth}};

  /* Brand scale (primary) */
{{tokens.brandScale}}

{{#if tokens.secondaryScale}}
  /* Secondary scale */
{{tokens.secondaryScale}}

{{/if}}
{{#if tokens.accentScale}}
  /* Accent scale */
{{tokens.accentScale}}

{{/if}}
  /* Semantic (light) */
{{tokens.light}}

  /* Elevation */
{{tokens.shadows}}
}

{{#if darkMode.active}}
/* ── Dark theme ─────────────────────────────────────────────────────────── */
{{darkSelector}} {
{{tokens.dark}}
}
{{/if}}

/* Mapping в Tailwind-утилиты: bg-primary, text-muted-foreground, bg-brand-100 …
   ВАЖНО: тени и радиусы НЕ маппим через var(--shadow-*) — в Tailwind v4 это
   создаёт самоссылку. Значения теней заданы прямо ниже. */
@theme inline {
  --font-sans: {{typography.bodyStack}};
  --font-heading: {{typography.headingStack}};
  --font-mono: {{typography.monoStack}};

{{tokens.themeColors}}

  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);

{{tokens.themeShadows}}
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  html {
    /* font-size НЕ масштабируем: rem-сетка Tailwind (0.25rem = 4px) должна остаться 4px */
    -webkit-text-size-adjust: 100%;
  }
  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-size: {{typography.baseSize}}px;
    line-height: {{typography.leading}};
  }
  h1, h2, h3, h4, h5, h6 {
    @apply font-heading;
  }
}
