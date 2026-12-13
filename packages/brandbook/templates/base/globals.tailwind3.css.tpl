@tailwind base;
@tailwind components;
@tailwind utilities;

/* {{brand.name}} — design tokens (Tailwind v3) */

@layer base {
  :root {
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

    /* Роли шрифта: sans (текст), display, heading, ui, mono */
    --font-sans: {{typography.bodyStack}};
    --font-display: {{typography.displayStack}};
    --font-heading: {{typography.headingStack}};
    --font-ui: {{typography.uiStack}};
    --font-mono: {{typography.monoStack}};

{{tokens.brandScale}}

{{#if tokens.secondaryScale}}
{{tokens.secondaryScale}}

{{/if}}
{{tokens.light}}

{{tokens.shadows}}
  }

{{#if darkMode.active}}
  {{darkSelector}} {
{{tokens.dark}}
  }
{{/if}}

  * {
    @apply border-border;
  }
  html {
    -webkit-text-size-adjust: 100%;
  }
  body {
    @apply bg-background text-foreground antialiased;
    font-family: {{typography.bodyStack}};
    font-size: {{typography.baseSize}}px;
    line-height: {{typography.leading}};
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: {{typography.headingStack}};
  }
}

/* Движение: неопределённый прогресс (Tailwind v3 не имеет @theme) */
@keyframes progress-indeterminate {
  0%   { transform: translateX(-100%); }
  50%  { transform: translateX(50%); }
  100% { transform: translateX(200%); }
}

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.animate-progress-indeterminate { animation: progress-indeterminate 1.4s ease-in-out infinite; }

@keyframes accordion-down {
  from { height: 0; opacity: 0; }
  to   { height: var(--radix-accordion-content-height); opacity: 1; }
}

@keyframes accordion-up {
  from { height: var(--radix-accordion-content-height); opacity: 1; }
  to   { height: 0; opacity: 0; }
}

.animate-accordion-down { animation: accordion-down 200ms ease-out; }
.animate-accordion-up { animation: accordion-up 200ms ease-out; }

@media (prefers-reduced-motion: reduce) {
  .animate-progress-indeterminate,
  .animate-accordion-down,
  .animate-accordion-up {
    animation: none;
  }
}
