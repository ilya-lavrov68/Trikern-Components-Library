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
  // Mono и интерфейсные семейства, которые реально встречаются в брендбуках
  'geist', 'geist-mono', 'ibm-plex-mono', 'source-code-pro', 'space-mono',
  'roboto-mono', 'ubuntu-mono', 'inconsolata', 'fragment-mono',
]);

const fontSlug = (name) =>
  String(name ?? '')
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

const RESERVED_STACKS = /ui-sans-serif|ui-serif|ui-monospace|system-ui|sans-serif/;

/**
 * Стек для одного семейства.
 *
 * После имени идёт вариант «… Variable»: @fontsource-variable регистрирует
 * шрифт под этим именем, а не под «голым». Без него браузер не находит
 * семейство и молча падает в системный шрифт — визуально «шрифт не применился».
 */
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
  return `"${n} Variable", "${n}", ${fallback}`;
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
  'accent-active',
  // Brand surfaces (M3 dark roles) + ink/on-dark из брендбука
  'surface', 'surface-container-low', 'surface-container', 'surface-container-high', 'surface-error',
  'ink', 'on-dark',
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
  'dropdown-menu': 'dropdown-menu',
  accordion: 'accordion',
  skeleton: 'skeleton',
  progress: 'progress',
  separator: 'separator',
  sheet: 'sheet',
  table: 'table',
  textarea: 'textarea',
  'radio-group': 'radio-group',
  'calendar': 'calendar',
  'date-picker': 'date-picker',
  'chart': 'chart',
  'data-table': 'data-table',
  'bubble': 'bubble',
  'message': 'message',
  'attachment': 'attachment',
  'marker': 'marker',
  'code-block': 'code-block',
  'message-scroller': 'message-scroller',
  'questionnaire': 'questionnaire',
  'trace': 'trace',
  pagination: 'pagination',
  resizable: 'resizable',
  sidebar: 'sidebar',
  'alert-dialog': 'alert-dialog',
  'aspect-ratio': 'aspect-ratio',
  breadcrumb: 'breadcrumb',
  'button-group': 'button-group',
  carousel: 'carousel',
  collapsible: 'collapsible',
  combobox: 'combobox',
  command: 'command',
  'context-menu': 'context-menu',
  direction: 'direction',
  drawer: 'drawer',
  empty: 'empty',
  'hover-card': 'hover-card',
  'input-otp': 'input-otp',
  item: 'item',
  kbd: 'kbd',
  menubar: 'menubar',
  'native-select': 'native-select',
  'navigation-menu': 'navigation-menu',
  'scroll-area': 'scroll-area',
  slider: 'slider',
  spinner: 'spinner',
  toggle: 'toggle',
  'toggle-group': 'toggle-group',
};

/**
 * Внутренние зависимости: компонент A импортирует компонент B.
 * Такой B должен попасть в генерацию, даже если пользователь его не выбрал —
 * иначе сгенерированный проект не соберётся (TS2307).
 */
const COMPONENT_DEPENDS_ON = {
  combobox: ['popover', 'command'],
  'date-picker': ['calendar', 'popover'],
  'data-table': ['table', 'input'],
  message: ['avatar', 'bubble'],
  questionnaire: ['progress'],
  'toggle-group': ['toggle'],

  table: ['skeleton'],
};

/**
 * npm-пакеты компонентов, которые не строятся на Radix.
 * Popover/dropdown-menu — Radix (см. COMPONENT_RADIX), sonner — свой пакет.
 */
const COMPONENT_NPM = {
  sonner: ['sonner'],
};

/**
 * Транзитивное замыкание зависимостей: выбранные + всё, что им нужно.
 * Возвращает { components, autoAdded } — autoAdded для предупреждения в отчёте.
 */
function resolveComponentDependencies(selected) {
  const chosen = new Set(selected);
  const queue = [...selected];
  const autoAdded = new Set();
  while (queue.length) {
    const name = queue.shift();
    for (const dep of COMPONENT_DEPENDS_ON[name] ?? []) {
      if (!chosen.has(dep)) {
        chosen.add(dep);
        autoAdded.add(dep);
        queue.push(dep);
      }
    }
  }
  return { components: [...chosen], autoAdded: [...autoAdded] };
}

/** Radix-пакеты, нужные конкретному компоненту. */
const COMPONENT_RADIX = {
  dialog: ['@radix-ui/react-dialog'],
  tabs: ['@radix-ui/react-tabs'],
  toast: ['@radix-ui/react-toast'],
  select: ['@radix-ui/react-select'],
  checkbox: ['@radix-ui/react-checkbox'],
  switch: ['@radix-ui/react-switch'],
  tooltip: ['@radix-ui/react-tooltip'],
  separator: ['@radix-ui/react-separator'],
  popover: ['@radix-ui/react-popover'],
  'dropdown-menu': ['@radix-ui/react-dropdown-menu'],
  accordion: ['@radix-ui/react-accordion'],
  sheet: ['@radix-ui/react-dialog'],
  'radio-group': ['@radix-ui/react-radio-group'],
  'alert-dialog': ['@radix-ui/react-alert-dialog'],
  'aspect-ratio': ['@radix-ui/react-aspect-ratio'],
  'context-menu': ['@radix-ui/react-context-menu'],
  collapsible: ['@radix-ui/react-collapsible'],
  direction: ['@radix-ui/react-direction'],
  'hover-card': ['@radix-ui/react-hover-card'],
  menubar: ['@radix-ui/react-menubar'],
  'navigation-menu': ['@radix-ui/react-navigation-menu'],
  'scroll-area': ['@radix-ui/react-scroll-area'],
  slider: ['@radix-ui/react-slider'],
  toggle: ['@radix-ui/react-toggle'],
  'toggle-group': ['@radix-ui/react-toggle-group'],
  command: ['cmdk'],
  drawer: ['vaul'],
  carousel: ['embla-carousel-react'],
  'input-otp': ['input-otp'],
  resizable: ['react-resizable-panels'],
  sidebar: ['@radix-ui/react-slot'],
};

/**
 * Компоненты, шаблоны которых реально есть в templates/components/.
 * extraExports строится только по этому списку — иначе index.ts ссылался бы
 * на несуществующие файлы (и проект не собирался).
 */
const COMPONENT_TEMPLATES = new Set([
  'alert', 'dialog', 'tabs', 'toast', 'avatar', 'select', 'checkbox',
  'switch', 'tooltip', 'skeleton', 'separator', 'textarea',
  'table', 'progress', 'radio-group', 'accordion', 'sheet',
  'popover', 'dropdown-menu', 'sonner',
  'alert-dialog', 'aspect-ratio', 'breadcrumb', 'button-group', 'carousel',
  'collapsible', 'combobox', 'command', 'context-menu', 'direction',
  'drawer', 'empty', 'hover-card', 'input-otp', 'item',
  'kbd', 'menubar', 'native-select', 'navigation-menu', 'scroll-area',
  'slider', 'spinner', 'toggle', 'toggle-group',
  'pagination',
  'resizable',
  'sidebar',
  'calendar',
  'date-picker',
  'chart',
  'data-table',
  'bubble',
  'message',
  'attachment',
  'marker',
  'code-block',
  'message-scroller',
  'questionnaire',
  'trace',
]);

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

const RADIUS_ROLES = { micro: '4px', control: '8px', item: '12px', panel: '20px', pill: '9999px' };
const RADIUS_VALUE = { micro: '0.25rem', control: '0.5rem', item: '0.75rem', panel: '1.25rem', pill: '9999px' };
const radiusRole = (roles, key) => {
  const role = roles?.[key] ?? key;
  return RADIUS_VALUE[role] ?? RADIUS_VALUE.item;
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
    lightOverrides: brief.color?.light ?? null,
    // Брендбук может зафиксировать акцент: тогда --primary не подменяется шкалой
    exactPrimary: Boolean(brief.color?.exactPrimary),
    accentActive: brief.color?.accentActive ?? null,
    success: brief.color.semantic?.success,
    warning: brief.color.semantic?.warning,
    destructive: brief.color.semantic?.destructive,
    info: brief.color.semantic?.info,
  });

  const v4 = brief.tech.tailwind === 4;
  const tw = { ...brief.tech, tailwind: brief.tech.tailwind };
  const shadows = shadowsFor(brief.shape.shadow, brief.color.primary);

  /**
   * Четыре роли типографики вместо трёх:
   *
   *   display — витринные заголовки (опционально; падает в heading)
   *   heading — заголовки (падает в display, если он есть)
   *   ui      — интерфейс: кнопки, меню, бейджи (падает в body)
   *   body    — основной текст
   *
   * Разделение нужно, потому что дисплейный шрифт на 12px в кнопке
   * выглядит иначе, чем на 64px в заголовке. Бренд с одним шрифтом
   * просто оставляет display/ui пустыми — получится один стек.
   */
  const ty = brief.typography;
  const displayName = ty.display || ty.heading;
  const uiName = ty.ui || ty.body;

  const sans = 'ui-sans-serif, system-ui, sans-serif';
  const displayStack = displayName === ty.body ? 'var(--font-sans)'
    : fontStack(displayName, sans);
  const headingStack = ty.heading === ty.body ? 'var(--font-sans)'
    : fontStack(ty.heading, sans);
  const uiStack = uiName === ty.body ? 'var(--font-sans)'
    : fontStack(uiName, sans);
  const bodyStack = fontStack(ty.body, sans);
  const monoStack = fontStack(ty.mono, 'ui-monospace, SFMono-Regular, Menlo, monospace');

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
  // Генерируем только те компоненты, для которых есть шаблон.
  const BASIC_COMPONENTS = ['button', 'input', 'card', 'badge', 'typography', 'color-palette'];
  const supported = [...extraFiles].filter((f) => COMPONENT_TEMPLATES.has(f));
  const { components: generatedComponents, autoAdded: autoAddedComponents } =
    resolveComponentDependencies(supported);
  const unsupportedComponents = [...extraFiles].filter(
    (f) => !COMPONENT_TEMPLATES.has(f) && !BASIC_COMPONENTS.includes(f),
  );

  // ── Витрина дополнительных компонентов ────────────────────────────────────
  const showcaseBlocks = {
    alert: `      <section className="space-y-4">
        <Typography variant="h2">Уведомления</Typography>
        <div className="grid max-w-3xl gap-3">
          <Alert>
            <AlertTitle>По умолчанию</AlertTitle>
            <AlertDescription>Нейтральное сообщение интерфейса.</AlertDescription>
          </Alert>
          <Alert variant="info">
            <AlertTitle>Информация</AlertTitle>
            <AlertDescription>Появились новые правила публикации.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertTitle>Готово</AlertTitle>
            <AlertDescription>Изменения сохранены.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTitle>Внимание</AlertTitle>
            <AlertDescription>Сессия истекает через 5 минут.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>Ошибка</AlertTitle>
            <AlertDescription>Не удалось загрузить файл. Попробуйте ещё раз.</AlertDescription>
          </Alert>
        </div>
      </section>`,

    dialog: `      <section className="space-y-4">
        <Typography variant="h2">Диалог</Typography>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Открыть диалог</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Удалить проект?</DialogTitle>
              <DialogDescription>
                Действие необратимо: все файлы проекта будут удалены безвозвратно.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Отмена</Button>
              </DialogClose>
              <Button variant="destructive">Удалить</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>`,

    tabs: `      <section className="space-y-4">
        <Typography variant="h2">Вкладки</Typography>
        <Tabs defaultValue="overview" className="max-w-xl">
          <TabsList>
            <TabsTrigger value="overview">Обзор</TabsTrigger>
            <TabsTrigger value="activity">Активность</TabsTrigger>
            <TabsTrigger value="settings">Настройки</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Typography variant="muted">Сводка по проекту и ключевые метрики.</Typography>
          </TabsContent>
          <TabsContent value="activity">
            <Typography variant="muted">Лента изменений команды.</Typography>
          </TabsContent>
          <TabsContent value="settings">
            <Typography variant="muted">Параметры доступа и интеграций.</Typography>
          </TabsContent>
        </Tabs>
      </section>`,

    toast: `      <section className="space-y-4">
        <Typography variant="h2">Тост</Typography>
        <ToastDemo />
      </section>`,

    avatar: `      <section className="space-y-4">
        <Typography variant="h2">Аватары</Typography>
        <div className="flex items-end gap-4">
          <Avatar size="xs"><AvatarFallback name="Trikern Team" /></Avatar>
          <Avatar size="sm"><AvatarFallback name="Илья Лавров" /></Avatar>
          <Avatar><AvatarFallback name="Анна Смирнова" /></Avatar>
          <Avatar size="lg"><AvatarFallback name="Geist" /></Avatar>
        </div>
      </section>`,

    select: `      <section className="space-y-4">
        <Typography variant="h2">Выбор</Typography>
        <div className="max-w-xs">
          <Select defaultValue="product">
            <SelectTrigger aria-label="Тип аккаунта">
              <SelectValue placeholder="Выберите тип" />
            </SelectTrigger>
            <SelectContent>
              <SelectLabel>Аккаунт</SelectLabel>
              <SelectItem value="personal">Личный</SelectItem>
              <SelectItem value="product">Продуктовый</SelectItem>
              <SelectItem value="enterprise">Корпоративный</SelectItem>
              <SelectSeparator />
              <SelectItem value="demo" disabled>Демо (недоступно)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>`,

    checkbox: `      <section className="space-y-4">
        <Typography variant="h2">Флажки</Typography>
        <div className="grid gap-3">
          <div className="flex items-center gap-2">
            <Checkbox id="c-1" defaultChecked />
            <Label htmlFor="c-1">Согласен с условиями</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="c-2" checked="indeterminate" />
            <Label htmlFor="c-2">Выбрано частично</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="c-3" disabled />
            <Label htmlFor="c-3">Недоступно</Label>
          </div>
        </div>
      </section>`,

    switch: `      <section className="space-y-4">
        <Typography variant="h2">Переключатели</Typography>
        <div className="grid gap-3">
          <div className="flex items-center gap-2">
            <Switch id="s-1" defaultChecked />
            <Label htmlFor="s-1">Уведомления включены</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="s-2" />
            <Label htmlFor="s-2">Тёмная тема</Label>
          </div>
        </div>
      </section>`,

    tooltip: `      <section className="space-y-4">
        <Typography variant="h2">Подсказка</Typography>
        <TooltipProvider delayDuration={150}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Информация">
                <Search />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Поиск по документации</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </section>`,

    skeleton: `      <section className="space-y-4">
        <Typography variant="h2">Скелетон</Typography>
        <SkeletonGroup className="grid max-w-md gap-3">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-1/3" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
          <Skeleton className="h-24 w-full" />
        </SkeletonGroup>
      </section>`,

    separator: `      <section className="space-y-4">
        <Typography variant="h2">Разделитель</Typography>
        <div className="max-w-md space-y-3">
          <Typography variant="small">Блок до разделителя</Typography>
          <Separator />
          <div className="flex h-12 items-center gap-3 text-sm">
            <span>Слева</span>
            <Separator orientation="vertical" />
            <span>Справа</span>
          </div>
        </div>
      </section>`,

    textarea: `      <section className="space-y-4">
        <Typography variant="h2">Многострочное поле</Typography>
        <div className="max-w-lg">
          <Field label="Комментарий" helperText="До 500 символов">
            <Textarea placeholder="Расскажите, что улучшить…" />
          </Field>
        </div>
      </section>`,

    table: `      <section className="space-y-4">
        <Typography variant="h2">Таблица</Typography>
        <div className="max-w-2xl space-y-6">
          <Table>
            <TableCaption>Команда проекта · 3 участника</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Имя</TableHead>
                <TableHead>Роль</TableHead>
                <TableHead className="text-right">Задачи</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-bold">Анна Смирнова</TableCell>
                <TableCell>Дизайнер</TableCell>
                <TableCell className="text-right tabular-nums">12</TableCell>
              </TableRow>
              <TableRow data-state="selected">
                <TableCell className="font-bold">Илья Лавров</TableCell>
                <TableCell>Разработчик</TableCell>
                <TableCell className="text-right tabular-nums">8</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold">Пётр Ким</TableCell>
                <TableCell>Аналитик</TableCell>
                <TableCell className="text-right tabular-nums">5</TableCell>
              </TableRow>
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2}>Всего</TableCell>
                <TableCell className="text-right tabular-nums">25</TableCell>
              </TableRow>
            </TableFooter>
          </Table>

          <div>
            <Typography variant="small" className="mb-2 text-muted-foreground">Состояние загрузки</Typography>
            <SkeletonGroup>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Имя</TableHead>
                    <TableHead>Роль</TableHead>
                  </TableRow>
                </TableHeader>
                <TableLoading columns={2} rows={2} />
              </Table>
            </SkeletonGroup>
          </div>

          <div>
            <Typography variant="small" className="mb-2 text-muted-foreground">Пустое состояние</Typography>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Проект</TableHead>
                  <TableHead>Статус</TableHead>
                </TableRow>
              </TableHeader>
              <TableEmpty
                colSpan={2}
                title="Проектов пока нет"
                description="Создайте первый проект, чтобы он появился в этом списке."
              >
                <Button size="sm">Создать проект</Button>
              </TableEmpty>
            </Table>
          </div>
        </div>
      </section>`,

    progress: `      <section className="space-y-4">
        <Typography variant="h2">Прогресс</Typography>
        <div className="max-w-md space-y-4">
          <Progress value={64} label="Загрузка файла" showValue />
          <Progress value={28} label="Квота" showValue />
          <div className="space-y-2">
            <Typography variant="small" className="text-muted-foreground">Неопределённое состояние</Typography>
            <Progress value={null} label="Подготовка данных" />
          </div>
        </div>
      </section>`,

    'radio-group': `      <section className="space-y-4">
        <Typography variant="h2">Радиокнопки</Typography>
        <RadioGroup defaultValue="monthly" className="max-w-sm">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="monthly" id="r-monthly" />
            <Label htmlFor="r-monthly">Ежемесячно — 990 ₽</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="yearly" id="r-yearly" />
            <Label htmlFor="r-yearly">Ежегодно — 9 900 ₽ (два месяца в подарок)</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="custom" id="r-custom" disabled />
            <Label htmlFor="r-custom" className="opacity-50">Свой тариф — скоро</Label>
          </div>
        </RadioGroup>
      </section>`,

    accordion: `      <section className="space-y-4">
        <Typography variant="h2">Аккордеон</Typography>
        <Accordion type="single" collapsible defaultValue="q1" className="max-w-xl">
          <AccordionItem value="q1">
            <AccordionTrigger>Что входит в брендовый пакет?</AccordionTrigger>
            <AccordionContent>
              Токены цвета и типографики, логотип в пяти вариантах, живой шейдер и все компоненты интерфейса.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q2">
            <AccordionTrigger>Можно ли изменить акцентный цвет?</AccordionTrigger>
            <AccordionContent>
              Акцент #1957FB зафиксирован брендбуком. Остальная палитра собирается из него автоматически.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q3">
            <AccordionTrigger>Как обновлять компоненты?</AccordionTrigger>
            <AccordionContent>
              Ручные правки сохраняются: повторная генерация не перезаписывает файлы с изменённым хэшем.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>`,

    sheet: `      <section className="space-y-4">
        <Typography variant="h2">Выезжающая панель</Typography>
        <div className="flex flex-wrap gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Справа</Button>
            </SheetTrigger>
            <SheetContent side="right" size="default">
              <SheetHeader>
                <SheetTitle>Фильтры</SheetTitle>
                <SheetDescription>Уточните выборку по команде и статусу.</SheetDescription>
              </SheetHeader>
              <div className="grid gap-3">
                <Field label="Команда">
                  <Input placeholder="Например, Дизайн" />
                </Field>
                <Field label="Статус" helperText="Можно оставить пустым">
                  <Input placeholder="Активные" />
                </Field>
              </div>
              <SheetFooter>
                <SheetClose asChild>
                  <Button variant="ghost">Сбросить</Button>
                </SheetClose>
                <Button>Применить</Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Слева</Button>
            </SheetTrigger>
            <SheetContent side="left" size="compact">
              <SheetHeader>
                <SheetTitle>Навигация</SheetTitle>
              </SheetHeader>
              <nav className="grid gap-1 text-sm">
                <a className="rounded-[var(--radius-item)] px-3 py-2 hover:bg-secondary" href="#">Обзор</a>
                <a className="rounded-[var(--radius-item)] px-3 py-2 hover:bg-secondary" href="#">Проекты</a>
                <a className="rounded-[var(--radius-item)] px-3 py-2 hover:bg-secondary" href="#">Команда</a>
              </nav>
            </SheetContent>
          </Sheet>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Снизу</Button>
            </SheetTrigger>
            <SheetContent side="bottom" size="compact">
              <SheetHeader>
                <SheetTitle>Быстрые действия</SheetTitle>
                <SheetDescription>Открывается с нижней кромки — удобно на мобильных.</SheetDescription>
              </SheetHeader>
              <div className="flex flex-wrap gap-2">
                <Button size="sm">Загрузить файл</Button>
                <Button size="sm" variant="secondary">Пригласить</Button>
              </div>
            </SheetContent>
          </Sheet>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Сверху</Button>
            </SheetTrigger>
            <SheetContent side="top" size="compact">
              <SheetHeader>
                <SheetTitle>Поиск</SheetTitle>
              </SheetHeader>
              <Input placeholder="Что найти?" />
            </SheetContent>
          </Sheet>
        </div>
      </section>`,
    'dropdown-menu': `      <section className="space-y-4">
        <Typography variant="h2">Выпадающее меню</Typography>
        <div className="flex flex-wrap gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Действия</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Проект</DropdownMenuLabel>
              <DropdownMenuItem>
                Открыть
                <DropdownMenuShortcut>⌘O</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                Переименовать
                <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Поделиться</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Ссылкой</DropdownMenuItem>
                  <DropdownMenuItem>Пригласить по почте</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Удалить</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Вид</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Показать</DropdownMenuLabel>
              <DropdownMenuCheckboxItem defaultChecked>Сетка</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Список</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked="indeterminate">Мини-панель</DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Плотность</DropdownMenuLabel>
              <DropdownMenuRadioGroup defaultValue="normal">
                <DropdownMenuRadioItem value="compact">Компактно</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="normal">Обычно</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="spacious">Просторно</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>`,

    popover: `      <section className="space-y-4">
        <Typography variant="h2">Поповер</Typography>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Настроить размер</Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-80">
            <div className="space-y-3">
              <div className="space-y-1">
                <Typography variant="small" className="font-bold">Ширина панели</Typography>
                <Typography variant="small" className="text-muted-foreground">
                  Применяется ко всем таблицам проекта.
                </Typography>
              </div>
              <Field label="Значение" helperText="В пикселях, 240–960">
                <Input defaultValue="640" inputMode="numeric" />
              </Field>
              <div className="flex justify-end gap-2">
                <Button size="sm" variant="ghost">Отмена</Button>
                <Button size="sm">Сохранить</Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </section>`,

    sonner: `      <section className="space-y-4">
        <Typography variant="h2">Тосты (sonner)</Typography>
        <Typography variant="muted">
          Вызов из любого места кода: очередь рисует один <code>&lt;Toaster /&gt;</code>.
        </Typography>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => toast("Событие записано")}>
            Нейтральный
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.success("Сохранено", { description: "Изменения применены." })}
          >
            Успех
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.error("Не удалось", { description: "Проверьте подключение." })}
          >
            Ошибка
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.promise(new Promise((r) => setTimeout(r, 1500)), {
              loading: "Отправляем…",
              success: "Отправлено",
              error: "Не отправлено",
            })}
          >
            С загрузкой
          </Button>
        </div>
        <Toaster />
      </section>`,
  };

  const showcaseOrder = [
    'alert', 'dialog', 'tabs', 'toast', 'avatar', 'select',
    'checkbox', 'switch', 'tooltip', 'skeleton', 'separator', 'textarea',
    'table', 'progress', 'radio-group', 'accordion', 'sheet',
    'dropdown-menu', 'popover', 'sonner',
  ];
  const extraShowcase = showcaseOrder
    .filter((name) => generatedComponents.includes(name))
    .map((name) => showcaseBlocks[name])
    .filter(Boolean)
    .join('\n\n');

  const extraImports = [
    generatedComponents.includes('alert') && 'Alert, AlertTitle, AlertDescription',
    generatedComponents.includes('dialog') && 'Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose',
    generatedComponents.includes('tabs') && 'Tabs, TabsContent, TabsList, TabsTrigger',
    generatedComponents.includes('avatar') && 'Avatar, AvatarFallback',
    generatedComponents.includes('select') && 'Select, SelectContent, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue',
    generatedComponents.includes('checkbox') && 'Checkbox',
    generatedComponents.includes('switch') && 'Switch',
    generatedComponents.includes('tooltip') && 'Tooltip, TooltipContent, TooltipProvider, TooltipTrigger',
    // SkeletonGroup нужен и витрине таблицы — импортируем при наличии файла
    generatedComponents.includes('skeleton') && 'Skeleton, SkeletonGroup',
    generatedComponents.includes('separator') && 'Separator',
    generatedComponents.includes('textarea') && 'Textarea',
    generatedComponents.includes('table') && 'Table, TableBody, TableCaption, TableCell, TableEmpty, TableFooter, TableHead, TableHeader, TableLoading, TableRow',
    generatedComponents.includes('progress') && 'Progress',
    generatedComponents.includes('radio-group') && 'RadioGroup, RadioGroupItem',
    generatedComponents.includes('accordion') && 'Accordion, AccordionContent, AccordionItem, AccordionTrigger',
    generatedComponents.includes('sheet') && 'Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger',
    generatedComponents.includes('dropdown-menu') && 'DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger',
    generatedComponents.includes('popover') && 'Popover, PopoverContent, PopoverTrigger',
    generatedComponents.includes('sonner') && 'Toaster, toast',
  ].filter(Boolean);

  const extraExports = generatedComponents.map((f) => `export * from "./${f}"`).join('\n');

  const brandLogo = brief.brand?.logo ?? { enabled: true, bg: '#1957FB', fg: '#F4F4F4' };
  const brandShader = brief.brand?.shader ?? { enabled: true, start: brief.color.accent ?? brief.color.primary, highlight: '#8EADFF', stripes: 5, stripeWidth: 65, speed: 0.42 };
  const hexToRgbCss = (hex) => {
    const h = String(hex).replace('#', '');
    const f = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    const n = parseInt(f, 16);
    return `rgb(${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255})`;
  };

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
      roles: brief.shape.radiusRoles ?? RADIUS_ROLES,
      micro: (brief.shape.radiusRoles?.micro ?? '4px'),
      control: (brief.shape.radiusRoles?.control ?? '8px'),
      item: (brief.shape.radiusRoles?.item ?? '12px'),
      panel: (brief.shape.radiusRoles?.panel ?? '20px'),
      pill: (brief.shape.radiusRoles?.pill ?? '9999px'),
      buttonRole: radiusRole(brief.shape.radiusRoles, 'button'),
      inputRole: radiusRole(brief.shape.radiusRoles, 'input'),
      cardRole: radiusRole(brief.shape.radiusRoles, 'card'),
      badgeRole: radiusRole(brief.shape.radiusRoles, 'badge'),
      borderWidth: brief.shape.border === 'none' ? '0px' : brief.shape.border === 'bold' ? '2px' : '1px',
      shadow: brief.shape.shadow,
      spacingStep: brief.shape.spacingStep,
    },
    typography: {
      display: displayName,
      heading: brief.typography.heading,
      ui: uiName,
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
      uiStack,
      displayStack,
      monoStack,
      headingSlug: fontSlug(ty.heading),
      bodySlug: fontSlug(ty.body),
      monoSlug: fontSlug(ty.mono),
      uiSlug: fontSlug(uiName),
      displaySlug: fontSlug(displayName),
      headingTailwind: `"${ty.heading}", "ui-sans-serif", "system-ui", "sans-serif"`,
      bodyTailwind: `"${ty.body}", "ui-sans-serif", "system-ui", "sans-serif"`,
      uiTailwind: `"${uiName}", "ui-sans-serif", "system-ui", "sans-serif"`,
      displayTailwind: `"${displayName}", "ui-sans-serif", "system-ui", "sans-serif"`,
      monoTailwind: `"${ty.mono}", "ui-monospace", "monospace"`,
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
    extraUi: {
      blocks: extraShowcase,
      imports: extraImports.map((line) => `  ${line},`).join('\n'),
      hasToast: generatedComponents.includes('toast'),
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
    theme: {
      defaultDark: brief.color.darkMode === 'default',
      hasLight: true,
    },
    shader: {
      enabled: Boolean(brandShader.enabled),
      startRgb: hexToRgbCss(brandShader.start ?? brief.color.primary),
      highlightRgb: hexToRgbCss(brandShader.highlight ?? '#8EADFF'),
      stripeWidth: brandShader.stripeWidth ?? 65,
      stripes: brandShader.stripes ?? 5,
      speed: brandShader.speed ?? 0.42,
    },
    logo: {
      enabled: Boolean(brandLogo.enabled),
      bg: brandLogo.bg ?? brief.color.primary,
      fg: brandLogo.fg ?? '#F4F4F4',
    },
    darkSelector: '.dark,\n[data-theme="dark"]',
    tech: tw,
    a11y: brief.a11y,
    motion: brief.motion,
    icons: brief.icons,
    extraComponents: brief.extraComponents,
    extraExports,
    generatedComponents,
    autoAddedComponents,
    unsupportedComponents,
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
  add('src/components/ui/brand-mark.tsx', comp('brand-mark'), 'components/brand-mark.tsx.tpl');
  add('src/components/ui/brand-shader.tsx', comp('brand-shader'), 'components/brand-shader.tsx.tpl');
  add('src/components/ui/brand-section.tsx', comp('brand-section'), 'components/brand-section.tsx.tpl');
  // Дополнительные компоненты: только при наличии шаблона.
  for (const name of ctx.generatedComponents ?? []) {
    add(`src/components/ui/${name}.tsx`, comp(name), `components/${name}.tsx.tpl`);
  }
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
  const ty = brief.typography;
  const fonts = [
    ty.display || ty.heading,
    ty.heading,
    ty.ui || ty.body,
    ty.body,
    ty.mono,
  ];
  const out = [];
  for (const f of fonts) {
    if (!f || RESERVED_STACKS.test(f)) continue;
    const slug = fontSlug(f);
    if (FONTSOURCE_KNOWN.has(slug)) out.push(`@fontsource-variable/${slug}`);
  }
  return [...new Set(out)];
}

function installCommand(brief, pm = 'npm') {
  const { ctx } = buildContext(brief);
  const radix = new Set(['@radix-ui/react-slot', '@radix-ui/react-label']);
  for (const name of ctx.generatedComponents) {
    for (const pkg of COMPONENT_RADIX[name] ?? []) radix.add(pkg);
    for (const pkg of COMPONENT_NPM[name] ?? []) radix.add(pkg);
  }
  const deps = [
    'class-variance-authority', 'clsx', 'tailwind-merge', 'lucide-react',
    ...radix,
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
      const skipped = ctx.unsupportedComponents ?? [];
      if (skipped.length) {
        report.warnings.push(
          `Пропущены компоненты без шаблона: ${skipped.join(', ')}. ` +
            'Они указаны в брифе (extraComponents), но ещё не реализованы в этой версии пакета — ' +
            'файлы для них не созданы. Уберите их из брифа или добавьте шаблоны в templates/components/.',
        );
        report.skippedComponents = skipped;
      }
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
