/**
 * generate.js — детерминированная генерация дизайн-системы по брифу.
 *
 * Принцип: генератор НЕ принимает решений. Всё, что не задано в брифе,
 * приходит из brief.js (дефолты) и попадает в _meta.assumed. Один и тот же
 * бриф всегда даёт одинаковые файлы.
 */

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const { loadBrief, loadState, acquireLock, releaseLock } = require('./state');
const { buildTheme, parseColor, oklchToRgbString } = require('./color');
const { render, findPlaceholders } = require('./render');
const { readJson, writeJson, writeText, cacheDir } = require('./fsutil');

const PKG_ROOT = path.join(__dirname, '..');
const TPL = path.join(PKG_ROOT, 'templates');

// ────────────────────────────────────────────────────────────────────────────
// Утилиты контекста
// ────────────────────────────────────────────────────────────────────────────

const FONTSOURCE_KNOWN = new Set([
  'inter', 'manrope', 'dm-sans', 'plus-jakarta-sans', 'space-grotesk', 'rubik',
  'montserrat', 'poppins', 'nunito', 'roboto', 'lato', 'open-sans', 'source-sans-3',
  'ibm-plex-sans', 'jetbrains-mono', 'fira-code', 'fira-sans', 'merriweather',
  'playfair-display', 'libre-baskerville', 'bitter', 'cormorant-garamond',
  'noto-sans', 'work-sans', 'outfit', 'sora', 'figtree', 'schibsted-grotesk',
]);

const fontSlug = (name) =>
  String(name ?? '')
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

const RESERVED_STACKS = /ui-sans-serif|ui-serif|ui-monospace|system-ui|sans-serif/;

function fontStack(name, fallback) {
  if (!name) return fallback;
  const n = String(name).trim();
  if (RESERVED_STACKS.test(n)) {
    const presets = {
      'ui-sans-serif, system-ui, sans-serif': 'ui-sans-serif, system-ui, sans-serif',
      'ui-serif, Georgia, serif': 'ui-serif, Georgia, serif',
      'ui-monospace, SFMono-Regular, Menlo, monospace': 'ui-monospace, SFMono-Regular, Menlo, monospace',
    };
    return presets[n] ?? n;
  }
  return `"${n}", ${fallback}`;
}

function escapeJsxText(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;');
}

const CAP = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);
const camel = (s) => String(s).replace(/-([a-z])/g, (_, c) => c.toUpperCase());

// ────────────────────────────────────────────────────────────────────────────
// Тени
// ────────────────────────────────────────────────────────────────────────────

function shadowsFor(style, primaryCss) {
  const p = parseColor(primaryCss);
  if (style === 'none') {
    return {
      sm: 'none',
      md: 'none',
      lg: 'none',
      lines: ['  --shadow-sm: none;', '  --shadow-md: none;', '  --shadow-lg: none;'].join('\n'),
    };
  }
  if (style === 'colored') {
    const rgb = (a) => oklchToRgbString({ ...p, a });
    return {
      sm: `0 1px 2px ${rgb(0.06)}`,
      md: `0 6px 16px ${rgb(0.12)}`,
      lg: `0 16px 40px ${rgb(0.18)}`,
      lines: [
        `  --shadow-sm: 0 1px 2px ${rgb(0.06)};`,
        `  --shadow-md: 0 6px 16px ${rgb(0.12)};`,
        `  --shadow-lg: 0 16px 40px ${rgb(0.18)};`,
        `  --shadow-brand: 0 8px 24px ${rgb(0.25)};`,
      ].join('\n'),
    };
  }
  if (style === 'strong') {
    return {
      sm: '0 1px 3px oklch(0 0 0 / 0.10)',
      md: '0 4px 12px oklch(0 0 0 / 0.16)',
      lg: '0 20px 48px oklch(0 0 0 / 0.24)',
      lines: [
        '  --shadow-sm: 0 1px 3px oklch(0 0 0 / 0.1);',
        '  --shadow-md: 0 4px 12px oklch(0 0 0 / 0.16);',
        '  --shadow-lg: 0 20px 48px oklch(0 0 0 / 0.24);',
      ].join('\n'),
    };
  }
  return {
    sm: '0 1px 2px oklch(0 0 0 / 0.05)',
    md: '0 4px 12px oklch(0 0 0 / 0.08)',
    lg: '0 12px 32px oklch(0 0 0 / 0.12)',
    lines: [
      '  --shadow-sm: 0 1px 2px oklch(0 0 0 / 0.05);',
      '  --shadow-md: 0 4px 12px oklch(0 0 0 / 0.08);',
      '  --shadow-lg: 0 12px 32px oklch(0 0 0 / 0.12);',
    ].join('\n'),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// Контекст шаблонов
// ────────────────────────────────────────────────────────────────────────────

function scaleLines(scaleMap, prefix, indent = '  ') {
  return Object.values(scaleMap)
    .filter((s) => s.step !== undefined)
    .map((s) => `${indent}--${prefix}-${s.step}: ${s.css};`)
    .join('\n');
}

function tsScaleLines(scaleMap, indent = '        ') {
  return Object.values(scaleMap)
    .filter((s) => s.step !== undefined)
    .map((s) => `${indent}${s.step}: "${s.css}",`)
    .join('\n');
}

function tailwindBrandColors(scaleMap) {
  return Object.values(scaleMap)
    .filter((s) => s.step !== undefined)
    .map((s) => `          ${s.step}: "var(--brand-${s.step})",`)
    .join('\n');
}

const THEME_COLOR_TOKENS = [
  'background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground',
  'primary', 'primary-foreground', 'secondary', 'secondary-foreground', 'muted',
  'muted-foreground', 'accent', 'accent-foreground', 'destructive', 'destructive-foreground',
  'success', 'success-foreground', 'warning', 'warning-foreground', 'info', 'info-foreground',
  'border', 'input', 'ring',
];

const EXTRA_COMPONENT_FILES = {
  badge: 'badge',
  alert: 'alert',
  dialog: 'dialog',
  tabs: 'tabs',
  toast: 'toast',
  sonner: 'sonner',
  avatar: 'avatar',
  select: 'select',
  checkbox: 'checkbox',
  switch: 'switch',
  tooltip: 'tooltip',
  popover: 'popover',
  dropdown: 'dropdown-menu',
  accordion: 'accordion',
  skeleton: 'skeleton',
  progress: 'progress',
  separator: 'separator',
  sheet: 'sheet',
  table: 'table',
  textarea: 'textarea',
  'radio-group': 'radio-group',
};

const BUTTON_VARIANT_CLASSES = {
  default: 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90',
  secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
  outline: 'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
  ghost: 'hover:bg-accent hover:text-accent-foreground',
  link: 'text-primary underline-offset-4 hover:underline',
  destructive: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 focus-visible:ring-destructive/30',
  brand: 'bg-brand-600 text-white shadow-sm hover:bg-brand-700 focus-visible:ring-brand-500/40',
  gradient: 'bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-md hover:brightness-110',
};

const BUTTON_MOTION = {
  darken: '    "hover:brightness-95 active:brightness-90"',
  lift: '    "hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"',
  shift: '    "hover:translate-x-0.5 active:translate-x-0"',
  none: '',
};

const BUTTON_SIZE_CLASSES = {
  sm: 'h-8 gap-1.5 rounded-md px-3 text-xs',
  md: 'h-10 px-4 py-2',
  lg: 'h-12 rounded-lg px-6 text-base',
  xl: 'h-14 rounded-xl px-8 text-lg',
  icon: 'size-10',
};

const CARD_STYLE_CLASSES = {
  outline: 'border bg-card',
  shadow: 'bg-card shadow-md',
  filled: 'bg-muted',
  glass: 'border border-white/20 bg-card/60 backdrop-blur-md',
};

const PADDING_PX = { compact: 4, normal: 6, spacious: 8 };
const PADDING_PY = { compact: 'py-4', normal: 'py-6', spacious: 'py-8' };
const CARD_GAP = { compact: '4', normal: '6', spacious: '8' };

function buildContext(brief) {
  const theme = buildTheme({
    primary: brief.color.primary,
    secondary: brief.color.secondary,
    accent: brief.color.accent,
    neutral: brief.color.neutral,
    darkMode: brief.color.darkMode,
    a11yLevel: brief.a11y.level,
    success: brief.color.semantic?.success,
    warning: brief.color.semantic?.warning,
    destructive: brief.color.semantic?.destructive,
    info: brief.color.semantic?.info,
  });

  const v4 = brief.tech.tailwind === 4;
  const tw = { ...brief.tech, tailwind: brief.tech.tailwind };
  const shadows = shadowsFor(brief.shape.shadow, brief.color.primary);

  const headingStack = brief.typography.heading === brief.typography.body
    ? 'var(--font-sans)'
    : fontStack(brief.typography.heading, 'ui-sans-serif, system-ui, sans-serif');
  const bodyStack = fontStack(brief.typography.body, 'ui-sans-serif, system-ui, sans-serif');
  const monoStack = fontStack(brief.typography.mono, 'ui-monospace, SFMono-Regular, Menlo, monospace');

  const leading = brief.typography.density === 'compact' ? 'snug'
    : brief.typography.density === 'airy' ? 'loose' : 'relaxed';
  const lineHeight = brief.typography.density === 'compact' ? 1.4
    : brief.typography.density === 'airy' ? 1.75 : 1.6;

  // ── Button ────────────────────────────────────────────────────────────────
  const buttonVariants = [...new Set(['default', ...brief.button.variants])];
  const buttonSizes = [...new Set(brief.button.sizes)];
  const variantEntries = buttonVariants
    .map((v) => {
      const cls = BUTTON_VARIANT_CLASSES[v];
      if (!cls) return null;
      const key = /^[a-z][a-zA-Z0-9]*$/.test(camel(v)) ? camel(v) : `'${v}'`;
      return `        ${key}: "${cls}",`;
    })
    .filter(Boolean)
    .join('\n');
  const unknownVariants = buttonVariants.filter((v) => !BUTTON_VARIANT_CLASSES[v]);
  const sizeEntries = buttonSizes
    .map((s) => (BUTTON_SIZE_CLASSES[s] ? `        ${s}: "${BUTTON_SIZE_CLASSES[s]}",` : null))
    .filter(Boolean)
    .join('\n');

  let buttonContent;
  if (brief.button.loading && brief.button.icons) {
    buttonContent = [
      '          {loading ? <Loader2 className="motion-safe:animate-spin" aria-hidden /> : leftIcon}',
      '          {children}',
      '          {!loading && rightIcon}',
    ].join('\n');
  } else if (brief.button.loading) {
    buttonContent = [
      '          {loading && <Loader2 className="motion-safe:animate-spin" aria-hidden />}',
      '          {children}',
    ].join('\n');
  } else if (brief.button.icons) {
    buttonContent = ['          {leftIcon}', '          {children}', '          {rightIcon}'].join('\n');
  } else {
    buttonContent = '          {children}';
  }

  // ── Input ─────────────────────────────────────────────────────────────────
  const hasLabel = brief.input.features.includes('label');
  const hasDesc = brief.input.features.includes('helper') || brief.input.features.includes('error');
  const inputBorder = brief.shape.border === 'none' ? 'border-0' : brief.shape.border === 'bold' ? 'border-2' : 'border';

  // ── Card ──────────────────────────────────────────────────────────────────
  const cardVariants = [...new Set(['default', ...brief.card.variants])];
  const hasMedia = cardVariants.includes('media');
  const padding = brief.card.padding;
  const cardGap = CARD_GAP[padding] ?? '6';
  const cardStyle = CARD_STYLE_CLASSES[brief.card.style] ?? CARD_STYLE_CLASSES.outline;
  const shadowClass = brief.shape.shadow === 'none' ? ''
    : brief.shape.shadow === 'strong' ? ' shadow-lg'
      : brief.shape.shadow === 'colored' ? ' shadow-brand'
        : ' shadow-sm';
  const cardVariantEntries = cardVariants
    .map((v) => {
      if (v === 'default') return `        default: "${cardStyle}${shadowClass}",`;
      if (v === 'interactive') {
        return '        interactive:\n          "border bg-card cursor-pointer motion-safe:transition-all hover:shadow-md hover:border-primary/40 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",';
      }
      if (v === 'featured') return '        featured: "border-2 border-primary bg-card shadow-lg ring-4 ring-primary/10",';
      if (v === 'media') return '        media: "overflow-hidden border bg-card p-0 gap-0",';
      if (v === 'ghost') return '        ghost: "bg-transparent",';
      return null;
    })
    .filter(Boolean)
    .join('\n');

  const cardPaddingV4 = {
    compact: 'py-4 [--card-px:--spacing(4)] [--card-py:--spacing(4)]',
    normal: 'py-6 [--card-px:--spacing(6)] [--card-py:--spacing(6)]',
    spacious: 'py-8 [--card-px:--spacing(8)] [--card-py:--spacing(8)]',
  };
  const cardPaddingV3 = {
    compact: 'py-4 px-4',
    normal: 'py-6 px-6',
    spacious: 'py-8 px-8',
  };
  const px = PADDING_PX[padding] ?? 6;

  // ── Showcase ──────────────────────────────────────────────────────────────
  const showcaseButtonVariants = buttonVariants
    .map((v) => `          <Button variant="${v}">${CAP(v)}</Button>`)
    .join('\n');
  const sizeLabels = { sm: 'Small', md: 'Medium', lg: 'Large', xl: 'XL', icon: 'Icon' };
  const showcaseButtonSizes = buttonSizes
    .map((s) => (s === 'icon'
      ? '          <Button size="icon" aria-label="Написать"><Mail /></Button>'
      : `          <Button size="${s}">${sizeLabels[s] ?? CAP(s)}</Button>`))
    .concat(brief.button.loading ? ['          <Button loading>Загрузка</Button>'] : [])
    .concat(['          <Button disabled>Disabled</Button>'])
    .join('\n');

  const showcaseCardVariants = cardVariants
    .filter((v) => v !== 'default')
    .map((v) => {
      const label = { interactive: 'Интерактивная', featured: 'Выделенная', media: 'Медиа', ghost: 'Прозрачная' }[v] ?? CAP(v);
      if (v === 'media') {
        return `          <Card variant="media">\n            <CardMedia className="aspect-video bg-gradient-to-br from-brand-200 to-brand-500" />\n            <div className="p-6">\n              <CardTitle>Медиа-карточка</CardTitle>\n            </div>\n          </Card>`;
      }
      return `          <Card variant="${v}"${v === 'interactive' ? ' tabIndex={0}' : ''}>\n            <CardHeader>\n              <CardTitle>${label}</CardTitle>\n              <CardDescription>Вариант «${v}»</CardDescription>\n            </CardHeader>\n          </Card>`;
    })
    .join('\n');

  // ── Экспорты ──────────────────────────────────────────────────────────────
  const extraFiles = new Set();
  for (const c of brief.extraComponents ?? []) {
    const file = EXTRA_COMPONENT_FILES[c.toLowerCase()];
    if (file) extraFiles.add(file);
  }
  for (const f of brief.input.extraFields ?? []) {
    const file = EXTRA_COMPONENT_FILES[f.toLowerCase()];
    if (file) extraFiles.add(file);
  }
  const extraExports = [...extraFiles]
    .filter((f) => !['button', 'input', 'card', 'badge', 'typography', 'color-palette'].includes(f))
    .map((f) => `export * from "./${f}"`)
    .join('\n');

  const ctx = {
    brand: {
      name: escapeJsxText(brief.brand.name || 'Brand'),
      description: escapeJsxText(brief.brand.description || 'Дизайн-система бренда'),
      nameJson: JSON.stringify(brief.brand.name || ''),
      descriptionJson: JSON.stringify(brief.brand.description || ''),
    },
    color: {
      primary: brief.color.primary,
      secondary: brief.color.secondary ? JSON.stringify(brief.color.secondary) : 'null',
      accent: brief.color.accent ? JSON.stringify(brief.color.accent) : 'null',
    },
    shape: {
      radius: brief.shape.radius,
      radiusStyle: brief.shape.radiusStyle,
      borderWidth: brief.shape.border === 'none' ? '0px' : brief.shape.border === 'bold' ? '2px' : '1px',
      shadow: brief.shape.shadow,
      spacingStep: brief.shape.spacingStep,
    },
    typography: {
      heading: brief.typography.heading,
      body: brief.typography.body,
      mono: brief.typography.mono,
      baseSize: brief.typography.baseSize,
      density: brief.typography.density,
      headingWeight: brief.typography.headingWeight,
      tracking: brief.typography.tracking === 'wide' ? 'wide' : 'tight',
      uppercaseClass: brief.typography.headingTransform === 'uppercase' ? 'uppercase' : '',
      leading,
      lineHeight,
      bodyStack,
      headingStack,
      monoStack,
      headingSlug: fontSlug(brief.typography.heading),
      bodySlug: fontSlug(brief.typography.body),
      monoSlug: fontSlug(brief.typography.mono),
      headingTailwind: `"${brief.typography.heading}", "ui-sans-serif", "system-ui", "sans-serif"`,
      bodyTailwind: `"${brief.typography.body}", "ui-sans-serif", "system-ui", "sans-serif"`,
      monoTailwind: `"${brief.typography.mono}", "ui-monospace", "monospace"`,
    },
    button: {
      variants: buttonVariants,
      variantsList: buttonVariants.join(', '),
      variantsQuoted: buttonVariants.map((v) => `"${v}"`).join(', '),
      sizes: buttonSizes,
      sizesList: buttonSizes.join(', '),
      sizesQuoted: buttonSizes.map((s) => `"${s}"`).join(', '),
      variantEntries,
      sizeEntries,
      motionClass: BUTTON_MOTION[brief.button.motion] ?? BUTTON_MOTION.darken,
      content: buttonContent,
      loading: brief.button.loading,
      icons: brief.button.icons,
      fullWidth: brief.button.fullWidth,
      motion: brief.button.motion,
    },
    input: {
      style: brief.input.style,
      features: brief.input.features,
      hasLabel,
      hasDesc,
      borderWidth: inputBorder,
      textSize: brief.typography.baseSize >= 18 ? 'base' : 'base',
    },
    card: {
      variants: cardVariants,
      variantsList: cardVariants.join(', '),
      variantsQuoted: cardVariants.map((v) => `"${v}"`).join(', '),
      variantEntries: cardVariantEntries,
      style: brief.card.style,
      padding,
      gap: cardGap,
      hasMedia,
      headerPx: v4 ? 'px-(--card-px)' : `px-${px}`,
      footerPad: v4 ? 'px-(--card-px) [.border-t]:pt-6' : `px-${px} [.border-t]:pt-6`,
      headerLayout: v4
        ? 'has-data-[slot=card-action]:grid-cols-[1fr_auto]'
        : 'has-[[data-slot=card-action]]:grid-cols-[1fr_auto]',
      mediaMargin: v4
        ? '[margin-inline:calc(var(--card-px)*-1)] [margin-top:calc(var(--card-py)*-1)]'
        : `-mx-${px} -mt-${px}`,
      paddingClasses: v4 ? cardPaddingV4[padding] ?? cardPaddingV4.normal : cardPaddingV3[padding] ?? cardPaddingV3.normal,
      paddingCompact: v4 ? cardPaddingV4.compact : cardPaddingV3.compact,
      paddingNormal: v4 ? cardPaddingV4.normal : cardPaddingV3.normal,
      paddingSpacious: v4 ? cardPaddingV4.spacious : cardPaddingV3.spacious,
    },
    showcase: {
      buttonVariants: showcaseButtonVariants,
      buttonSizes: showcaseButtonSizes,
      cardVariants: showcaseCardVariants,
    },
    tokens: {
      brandScale: scaleLines(theme.scales.primary, 'brand'),
      secondaryScale: theme.scales.secondary ? scaleLines(theme.scales.secondary, 'secondary') : '',
      accentScale: theme.scales.accent ? scaleLines(theme.scales.accent, 'accent') : '',
      light: Object.entries(theme.light).map(([k, v]) => `  --${k}: ${v.css};`).join('\n'),
      dark: theme.dark
        ? Object.entries(theme.dark)
          .filter(([k]) => !k.startsWith('_'))
          .map(([k, v]) => `  --${k}: ${v.css};`)
          .join('\n')
        : '',
      shadows: shadows.lines,
      themeColors: [
        ...THEME_COLOR_TOKENS.map((t) => `  --color-${t}: var(--${t});`),
        '',
        ...[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
          (step) => `  --color-brand-${step}: var(--brand-${step});`,
        ),
        ...(theme.scales.secondary
          ? [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
            (step) => `  --color-secondary-${step}: var(--secondary-${step});`,
          )
          : []),
        ...(theme.scales.accent
          ? [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(
            (step) => `  --color-accent-${step}: var(--accent-${step});`,
          )
          : []),
      ].join('\n'),
      themeShadows: brief.shape.shadow === 'colored'
        ? ['  --shadow-sm: ' + shadows.sm + ';', '  --shadow-md: ' + shadows.md + ';', '  --shadow-lg: ' + shadows.lg + ';', '  --shadow-brand: 0 8px 24px ' + oklchToRgbString({ ...parseColor(brief.color.primary), a: 0.25 }) + ';'].join('\n')
        : ['  --shadow-sm: ' + shadows.sm + ';', '  --shadow-md: ' + shadows.md + ';', '  --shadow-lg: ' + shadows.lg + ';'].join('\n'),
      brandTailwindColors: tailwindBrandColors(theme.scales.primary),
      tsPrimaryScale: tsScaleLines(theme.scales.primary),
      tsSecondaryScale: theme.scales.secondary ? tsScaleLines(theme.scales.secondary) : '',
      tsAccentScale: theme.scales.accent ? tsScaleLines(theme.scales.accent) : '',
      tsNeutralScale: tsScaleLines(theme.scales.neutral),
      tsSemantic: ['success', 'warning', 'destructive', 'info']
        .map((k) => `      ${k}: "${theme.light[k].css}",`)
        .join('\n'),
    },
    shadow: { sm: shadows.sm, md: shadows.md, lg: shadows.lg },
    darkMode: {
      active: brief.color.darkMode !== 'none',
      isDefault: brief.color.darkMode === 'default',
    },
    darkSelector: '.dark,\n[data-theme="dark"]',
    tech: tw,
    a11y: brief.a11y,
    motion: brief.motion,
    icons: brief.icons,
    extraComponents: brief.extraComponents,
    extraExports,
    _meta: brief._meta,
    warningsList: theme.warnings,
  };

  return { ctx, theme };
}

// ────────────────────────────────────────────────────────────────────────────
// Карта файлов
// ────────────────────────────────────────────────────────────────────────────

function templatePath(rel) {
  return path.join(TPL, rel);
}

function buildFileMap(brief) {
  const { ctx, theme } = buildContext(brief);
  const tpl = (rel) => fs.readFileSync(templatePath(rel), 'utf8');
  const files = [];

  const add = (rel, content, tplRel) => files.push({ rel, content, tplRel });

  const globalsTpl = brief.tech.tailwind === 4
    ? 'base/globals.tailwind4.css.tpl'
    : 'base/globals.tailwind3.css.tpl';

  add('src/styles/globals.css', render(tpl(globalsTpl), ctx), globalsTpl);
  add('src/lib/utils.ts', tpl('base/utils.ts'), 'base/utils.ts');

  const comp = (name, ext = 'tsx') => {
    const t = `components/${name}.${ext}.tpl`;
    return render(tpl(t), ctx);
  };

  add('src/components/ui/button.tsx', comp('button'), 'components/button.tsx.tpl');
  add('src/components/ui/input.tsx', comp('input'), 'components/input.tsx.tpl');
  add('src/components/ui/label.tsx', render(tpl('components/label.tsx'), ctx), 'components/label.tsx');
  add('src/components/ui/field.tsx', comp('field'), 'components/field.tsx.tpl');
  add('src/components/ui/card.tsx', comp('card'), 'components/card.tsx.tpl');
  add('src/components/ui/badge.tsx', comp('badge'), 'components/badge.tsx.tpl');
  add('src/components/ui/typography.tsx', comp('typography'), 'components/typography.tsx.tpl');
  add('src/components/ui/color-palette.tsx', comp('color-palette'), 'components/color-palette.tsx.tpl');
  add('src/components/ui/index.ts', comp('index', 'ts'), 'components/index.ts.tpl');

  add('src/design-system/tokens.ts', render(tpl('base/tokens.ts.tpl'), ctx), 'base/tokens.ts.tpl');
  if (brief.tech.showcase) {
    add(
      'src/design-system/showcase.tsx',
      render(tpl('components/showcase.tsx.tpl'), ctx),
      'components/showcase.tsx.tpl',
    );
  }
  add(
    'docs/design-system.md',
    render(tpl('base/README.design-system.md.tpl'), {
      ...ctx,
      installCmd: installCommand(brief, brief.tech.pm ?? 'npm'),
      warningsList: theme.warnings,
    }),
    'base/README.design-system.md.tpl',
  );

  if (brief.tech.tailwind === 3) {
    add('tailwind.config.ts', render(tpl('base/tailwind.config.ts.tpl'), ctx), 'base/tailwind.config.ts.tpl');
  }

  if (brief.tech.framework === 'next') {
    add(
      'app/design-system/page.tsx',
      [
        'import DesignSystemShowcase from "@/design-system/showcase"',
        '',
        'export const metadata = { title: "Design System" }',
        '',
        'export default function DesignSystemPage() {',
        '  return <DesignSystemShowcase />',
        '}',
        '',
      ].join('\n'),
    );
  }

  if (brief.tech.storybook) {
    add(
      'src/components/ui/stories/button.stories.tsx',
      render(tpl('components/stories/button.stories.tsx.tpl'), {
        ...ctx,
        button: { ...ctx.button, variants: ctx.button.variants.map((v) => ({ value: v, capitalized: CAP(v) })) },
      }),
      'components/stories/button.stories.tsx.tpl',
    );
    add(
      'src/components/ui/stories/card.stories.tsx',
      render(tpl('components/stories/card.stories.tsx.tpl'), ctx),
      'components/stories/card.stories.tsx.tpl',
    );
  }

  if (brief.tech.prefix) {
    const dir = fontSlug(brief.tech.prefix);
    add(
      `src/components/${dir}/index.ts`,
      [
        `export { Button as ${brief.tech.prefix}Button } from "@/components/ui/button"`,
        `export { Input as ${brief.tech.prefix}Input } from "@/components/ui/input"`,
        `export { Field as ${brief.tech.prefix}Field } from "@/components/ui/field"`,
        `export { Card as ${brief.tech.prefix}Card } from "@/components/ui/card"`,
        `export { Badge as ${brief.tech.prefix}Badge } from "@/components/ui/badge"`,
        `export { Typography as ${brief.tech.prefix}Typography } from "@/components/ui/typography"`,
        '',
      ].join('\n'),
    );
  }

  return { files, ctx, theme };
}

// ────────────────────────────────────────────────────────────────────────────
// Установка зависимостей / шрифты
// ────────────────────────────────────────────────────────────────────────────

function fontPackages(brief) {
  const fonts = [brief.typography.heading, brief.typography.body, brief.typography.mono];
  const out = [];
  for (const f of fonts) {
    if (!f || RESERVED_STACKS.test(f)) continue;
    const slug = fontSlug(f);
    if (FONTSOURCE_KNOWN.has(slug)) out.push(`@fontsource-variable/${slug}`);
  }
  return [...new Set(out)];
}

function installCommand(brief, pm = 'npm') {
  const deps = [
    'class-variance-authority', 'clsx', 'tailwind-merge', 'lucide-react',
    '@radix-ui/react-slot', '@radix-ui/react-label',
    ...fontPackages(brief),
  ];
  const devDeps = brief.tech.tailwind === 4
    ? ['tailwindcss', 'tw-animate-css']
    : ['tailwindcss@3', 'postcss', 'autoprefixer', 'tailwindcss-animate'];
  const verb = { npm: 'npm i', pnpm: 'pnpm add', bun: 'bun add', yarn: 'yarn add' }[pm] ?? 'npm i';
  const devVerb = { npm: 'npm i -D', pnpm: 'pnpm add -D', bun: 'bun add -d', yarn: 'yarn add -D' }[pm] ?? 'npm i -D';
  return `${verb} ${deps.join(' ')}\n${devVerb} ${devDeps.join(' ')}`;
}

// ────────────────────────────────────────────────────────────────────────────
// Запись с защитой правок
// ────────────────────────────────────────────────────────────────────────────

const hash = (text) => crypto.createHash('sha256').update(text).digest('hex').slice(0, 16);

function manifestPath(root) {
  return path.join(root, '.brandbook', 'manifest.json');
}

function backupFile(root, rel, content) {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const dest = path.join(root, '.brandbook', 'backup', stamp, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, content, 'utf8');
  return path.relative(root, dest);
}

/**
 * generate({ root, force, dryRun })
 * Возвращает отчёт: созданные/обновлённые/сохранённые файлы.
 */
function generate({ root = process.cwd(), force = false, dryRun = false } = {}) {
  const lock = acquireLock(root);
  if (!lock.ok && !force) {
    return {
      ok: false,
      error: 'Генерация уже идёт (файл .brandbook/generate.lock). Если это ошибка — удалите его или используйте --force.',
    };
  }

  try {
    const state = loadState(root);
    if (!state || state.phase === 'INIT') {
      return {
        ok: false,
        error: 'Интервью ещё не начато. Сначала: brandbook init и вопросы (brandbook next).',
      };
    }
    if (state.phase === 'INTERVIEW') {
      return {
        ok: false,
        error: 'Интервью не завершено. Генерация разрешена только после стоп-фразы «всё хватит». Сначала: brandbook stop.',
      };
    }

    const brief = loadBrief(root);
    const { files, theme, ctx } = buildFileMap(brief);
    const manifest = readJson(manifestPath(root), { files: {} }) ?? { files: {} };

    const report = {
      ok: true,
      files: [],
      warnings: [...theme.warnings],
      install: installCommand(brief, brief.tech.pm ?? 'npm'),
      dryRun,
    };

    for (const file of files) {
      const abs = path.join(root, file.rel);
      const oldHash = manifest.files?.[file.rel];
      const exists = fs.existsSync(abs);
      const current = exists ? fs.readFileSync(abs, 'utf8') : null;
      const nextHash = hash(file.content);

      let action = 'created';
      const generatedUnchanged = oldHash && oldHash === nextHash;
      if (exists) {
        if (current === file.content) action = 'unchanged';
        else if (force || !oldHash || hash(current) === oldHash) action = 'updated';
        else if (generatedUnchanged) action = 'backed-up';
        else action = 'backed-up';
      }

      if (!dryRun) {
        if (exists && action !== 'unchanged' && current !== file.content) {
          backupFile(root, file.rel, current);
        }
        if (action !== 'unchanged') {
          fs.mkdirSync(path.dirname(abs), { recursive: true });
          fs.writeFileSync(abs, file.content, 'utf8');
          manifest.files[file.rel] = nextHash;
        }
      }
      report.files.push({ path: file.rel, action });
    }

    if (!dryRun) {
      writeJson(manifestPath(root), manifest);
      const leftover = files.flatMap((f) => findPlaceholders(f.content).map((p) => `${f.rel}: ${p}`));
      if (leftover.length) {
        report.warnings.push(`Остались незаполненные плейсхолдеры: ${leftover.slice(0, 10).join('; ')}`);
      }
      require('./state').saveState(root, { phase: 'DONE' });
    }

    return report;
  } finally {
    releaseLock(root);
  }
}

/** Синхронизация шаблонов пакета в кэш (для офлайн-использования CLI). */
function syncTemplates() {
  const dir = cacheDir('templates');
  const { copyDir } = require('./fsutil');
  copyDir(TPL, dir);
  return dir;
}

module.exports = {
  buildContext,
  buildFileMap,
  generate,
  installCommand,
  fontPackages,
  syncTemplates,
  shadowsFor,
  FONTSOURCE_KNOWN,
  fontSlug,
};
