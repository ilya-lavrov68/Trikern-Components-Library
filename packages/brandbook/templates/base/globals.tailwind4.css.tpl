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
  /* Shape — роли из Line Launcher: micro / control / item / panel / pill */
  --radius-micro: {{shape.micro}};
  --radius-control: {{shape.control}};
  --radius-item: {{shape.item}};
  --radius-panel: {{shape.panel}};
  --radius-pill: {{shape.pill}};
  --radius: var(--radius-item);
  --radius-button: {{shape.buttonRole}};
  --radius-input: {{shape.inputRole}};
  --radius-card: {{shape.cardRole}};
  --radius-badge: {{shape.badgeRole}};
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

  /* Brand surfaces (M3 dark roles) */
  --surface: #141218;
  --surface-container-low: #1D1B20;
  --surface-container: #211F26;
  --surface-container-high: #1D192B;
  --surface-error: #31111D;
  --ink: #1D192B;
  --on-dark: #F4F4F4;
  --brand-ink: #F4F4F4;

  /* Палитра бумажного шейдера: тень → бренд → середина → блик.
     Цвета живут здесь, а не в компоненте, чтобы тема могла их менять. */
  --shader-deep: #071a66;
  --shader-mid: #3d76fd;
  --shader-highlight: #a0bcff;

  /* Elevation */
{{tokens.shadows}}
}

{{#if darkMode.active}}
/* ── Dark theme ─────────────────────────────────────────────────────────── */
{{darkSelector}} {
{{tokens.dark}}

  /* На тёмной теме лист «старой бумаги» глубже, блик — холоднее */
  --shader-deep: #04113f;
  --shader-mid: #2f66f0;
  --shader-highlight: #93b0ff;
}
{{/if}}

/* Mapping в Tailwind-утилиты: bg-primary, text-muted-foreground, bg-brand-100 …
   ВАЖНО: тени и радиусы НЕ маппим через var(--shadow-*) — в Tailwind v4 это
   создаёт самоссылку. Значения теней заданы прямо ниже. */
@theme inline {
  /* Четыре роли шрифта. Каждая — отдельная переменная, чтобы роль можно
     было переопределить, не трогая остальные.
       sans      — основной текст
       display   — витринные заголовки (hero, крупные титулы)
       heading   — заголовки секций
       ui        — интерфейс: кнопки, меню, бейджи, подписи полей */
  --font-sans: {{typography.bodyStack}};
  --font-display: {{typography.displayStack}};
  --font-heading: {{typography.headingStack}};
  --font-ui: {{typography.uiStack}};
  --font-mono: {{typography.monoStack}};

{{tokens.themeColors}}

  --radius-xs: var(--radius-micro);
  --radius-sm: var(--radius-control);
  --radius-md: var(--radius-control);
  --radius-lg: var(--radius-item);
  --radius-xl: var(--radius-panel);
  --radius-2xl: var(--radius-panel);
  --radius-full: var(--radius-pill);

{{tokens.themeShadows}}

  /* Движение: неопределённый прогресс и «дыхание» бренд-элементов */
  --animate-progress-indeterminate: progress-indeterminate 1.4s ease-in-out infinite;
  --animate-shimmer: shimmer 2.2s ease-in-out infinite;
  --animate-accordion-down: accordion-down 200ms ease-out;
  --animate-accordion-up: accordion-up 200ms ease-out;
}

@keyframes accordion-down {
  from { height: 0; opacity: 0; }
  to   { height: var(--radix-accordion-content-height); opacity: 1; }
}

@keyframes accordion-up {
  from { height: var(--radix-accordion-content-height); opacity: 1; }
  to   { height: 0; opacity: 0; }
}

@keyframes progress-indeterminate {
  0%   { transform: translateX(-100%); }
  50%  { transform: translateX(50%); }
  100% { transform: translateX(200%); }
}

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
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
