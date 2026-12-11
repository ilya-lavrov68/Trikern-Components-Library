/**
 * Design tokens для JS/TS-доступа (документация, графики, canvas).
 * Источник правды для CSS — styles/globals.css. Файл сгенерирован brandbook.
 */
export const tokens = {
  brand: {
    name: "{{brand.name}}",
  },
  color: {
    primary: "{{color.primary}}",
    secondary: {{color.secondary}},
    accent: {{color.accent}},
    scales: {
      primary: {
{{tokens.tsPrimaryScale}}
      },
{{#if tokens.tsSecondaryScale}}
      secondary: {
{{tokens.tsSecondaryScale}}
      },
{{/if}}
{{#if tokens.tsAccentScale}}
      accent: {
{{tokens.tsAccentScale}}
      },
{{/if}}
      neutral: {
{{tokens.tsNeutralScale}}
      },
    },
    semantic: {
{{tokens.tsSemantic}}
    },
  },
  typography: {
    heading: "{{typography.heading}}",
    body: "{{typography.body}}",
    mono: "{{typography.mono}}",
    baseSize: {{typography.baseSize}},
    density: "{{typography.density}}",
  },
  shape: {
    radius: "{{shape.radius}}",
    radiusStyle: "{{shape.radiusStyle}}",
    borderWidth: "{{shape.borderWidth}}",
    shadow: "{{shape.shadow}}",
    spacingStep: {{shape.spacingStep}},
  },
  a11y: {
    level: "{{a11y.level}}",
    reducedMotion: {{motion.reducedMotion}},
  },
} as const

export type Tokens = typeof tokens
