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
