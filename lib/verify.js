/**
 * verify.js — проверка сгенерированной дизайн-системы.
 *
 * Проверяет:
 *  - нет незаполненных плейсхолдеров {{...}};
 *  - нет HEX-цветов в компонентах (только токены);
 *  - пары X / X-foreground проходят выбранный уровень контраста;
 *  - структура файлов на месте (по брифу);
 *  - «use client» есть там, где используются хуки;
 *  - в globals.css нет самоссылочных теней.
 */

const fs = require('node:fs');
const path = require('node:path');

const { loadBrief, loadState } = require('./state');
const { buildContext } = require('./generate');
const { contrast, parseColor } = require('./color');

const REQUIRED_GLOB = 'src/styles/globals.css';

function verify({ root = process.cwd() } = {}) {
  const brief = loadBrief(root);
  const state = loadState(root);
  const { theme, ctx } = buildContext(brief);
  const errors = [];
  const warnings = [];
  const info = [];

  if (!state) {
    errors.push('Нет .brandbook/state.json — сгенерированное состояние потеряно.');
  } else if (state.phase !== 'DONE') {
    warnings.push(`Фаза "${state.phase}" — генерация ещё не выполнялась или не завершена.`);
  }

  const read = (rel) => {
    const p = path.join(root, rel);
    return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
  };

  // ── 1. Плейсхолдеры ─────────────────────────────────────────────────────
  const files = walk(root, ['src', 'app', 'tailwind.config.ts', 'docs']);
  for (const rel of files) {
    if (!/\.(tsx?|css|md)$/.test(rel)) continue;
    const content = read(rel);
    if (!content) continue;
    // Плейсхолдер шаблона — {{идентификатор}}. Объекты JSX ({{ __html: … }},
    // {{ icon: <svg/> }}) — это код компонента, а не незаполненный пропуск.
    const leftovers = content.match(/\{\{\s*[\w.$@-]+\s*\}\}/g);
    if (leftovers) errors.push(`Плейсхолдеры не заменены: ${rel} → ${[...new Set(leftovers)].slice(0, 5).join(', ')}`);
  }

  // ── 2. HEX в компонентах ────────────────────────────────────────────────
  for (const rel of files.filter((f) => f.startsWith('src/components') && f.endsWith('.tsx'))) {
    const content = read(rel) ?? '';
    const hexes = content.match(/#[0-9a-fA-F]{3,8}\b/g) ?? [];
    const whitelist = ['#ffffff', '#fff', '#000000', '#000'];
    const bad = hexes.filter((h) => !whitelist.includes(h.toLowerCase()));
    if (bad.length) errors.push(`HEX-цвета в компоненте ${rel}: ${[...new Set(bad)].join(', ')} (используйте токены)`);
  }

  // ── 3. Контраст ─────────────────────────────────────────────────────────
  const level = brief.a11y.level === 'AAA' ? 7 : 4.5;
  const pairs = [
    ['light: primary-foreground / primary', theme.light['primary-foreground'], theme.light.primary],
    ['light: foreground / background', theme.light.foreground, theme.light.background],
    ['light: muted-foreground / muted', theme.light['muted-foreground'], theme.light.muted],
    ['light: destructive-foreground / destructive', theme.light['destructive-foreground'], theme.light.destructive],
  ];
  if (theme.dark) {
    pairs.push(
      ['dark: primary-foreground / primary', theme.dark['primary-foreground'], theme.dark.primary],
      ['dark: foreground / background', theme.dark.foreground, theme.dark.background],
    );
  }
  for (const [name, fg, bg] of pairs) {
    const ratio = contrast(parseColor(fg.css), parseColor(bg.css));
    if (ratio < level) {
      const text = `${name}: ${ratio}:1 < ${level}:1 (${brief.a11y.level})`;
      if (name.startsWith('light: primary') || name.startsWith('dark: primary')) errors.push(text);
      else warnings.push(text);
    } else {
      info.push(`${name}: ${ratio}:1 ✓`);
    }
  }
  for (const w of theme.warnings) warnings.push(w);

  // ── 4. Структура ────────────────────────────────────────────────────────
  const expected = [
    'src/styles/globals.css',
    'src/lib/utils.ts',
    'src/components/ui/button.tsx',
    'src/components/ui/input.tsx',
    'src/components/ui/field.tsx',
    'src/components/ui/card.tsx',
    'src/components/ui/badge.tsx',
    'src/components/ui/typography.tsx',
    'src/components/ui/color-palette.tsx',
    'src/components/ui/index.ts',
    'src/design-system/tokens.ts',
  ];
  if (brief.tech.showcase) expected.push('src/design-system/showcase.tsx');
  if (brief.tech.tailwind === 3) expected.push('tailwind.config.ts');
  if (brief.tech.storybook) expected.push('src/components/ui/stories/button.stories.tsx');
  if (brief.tech.framework === 'next') expected.push('app/design-system/page.tsx');

  for (const rel of expected) {
    if (!fs.existsSync(path.join(root, rel))) errors.push(`Нет файла: ${rel}`);
  }

  // ── 5. «use client» рядом с хуками ─────────────────────────────────────
  for (const rel of files.filter((f) => f.startsWith('src/') && f.endsWith('.tsx'))) {
    const content = read(rel) ?? '';
    const usesHooks = /\buse(State|Effect|Id|Memo|Ref|Reducer|LayoutEffect|MutationObserver|Callback)\b/.test(content)
      || /MutationObserver/.test(content);
    const hasDirective = /^["']use client["']/m.test(content.split('\n').slice(0, 3).join('\n'));
    if (usesHooks && !hasDirective && !rel.includes('design-system/tokens')) {
      if (brief.tech.framework === 'next') errors.push(`${rel}: используются хуки без "use client" — Next.js App Router упадёт при сборке.`);
      else warnings.push(`${rel}: хуки без "use client" (для Vite не критично).`);
    }
  }

  // ── 6. Самоссылочные тени в globals.css ────────────────────────────────
  const globals = read(REQUIRED_GLOB);
  if (globals) {
    const loops = [...globals.matchAll(/--shadow-(sm|md|lg):\s*var\(--shadow-\1\)/g)].map((m) => m[0]);
    if (loops.length) errors.push(`globals.css: самоссылочные тени (${loops.join('; ')}) — невалидный CSS.`);
    if (brief.tech.tailwind === 4 && !globals.includes('--color-primary')) {
      warnings.push('globals.css: нет маппинга `--color-primary` — утилиты bg-primary не заработают.');
    }
    if (brief.tech.tailwind === 3) {
      const twConfig = read('tailwind.config.ts') ?? '';
      if (!twConfig.includes('--primary')) {
        errors.push('tailwind.config.ts: цвета не замаплены на CSS-переменные (--primary…).');
      }
    }
    if (brief.tech.tailwind === 4 && !globals.includes('@theme')) {
      errors.push('globals.css: для Tailwind v4 отсутствует @theme inline.');
    }
    if (brief.tech.tailwind === 4 && /@apply\s+[^;]*\b(bg|text|border)-(brand|primary)/.test(globals)) {
      warnings.push('globals.css: @apply с цветами внутри @layer base может рекурсивно зависеть от @theme.');
    }
    const globalsNoComments = globals.replace(/\/\*[\s\S]*?\*\//g, '');
    if (/html\s*\{[^}]*font-size\s*:/.test(globalsNoComments)) {
      errors.push('globals.css: font-size на html ломает 4px-сетку Tailwind (перенесите на body).');
    }
  }

  // ── 7. Соответствие брифу ──────────────────────────────────────────────
  const button = read('src/components/ui/button.tsx') ?? '';
  for (const v of brief.button.variants) {
    if (!button.includes(`${v}:`) && !button.includes(`"${v}":`)) {
      errors.push(`button.tsx: нет варианта «${v}» из брифа.`);
    }
  }
  for (const s of brief.button.sizes) {
    if (!new RegExp(`\\bsize\\b[\\s\\S]*?\\b${s}:`).test(button) && !new RegExp(`${s}:\\s*"`).test(button)) {
      errors.push(`button.tsx: нет размера «${s}» из брифа.`);
    }
  }
  const index = read('src/components/ui/index.ts') ?? '';
  if (!/input/.test(index)) errors.push('index.ts: не экспортирует input.');
  if (brief.card.variants.includes('media')) {
    const card = read('src/components/ui/card.tsx') ?? '';
    if (!card.includes('CardMedia')) errors.push('card.tsx: в брифе есть медиа-карточка, но CardMedia отсутствует.');
  }

  const ok = errors.length === 0;
  return { ok, errors, warnings, info, context: { kitName: ctx.brand.name, level: brief.a11y.level } };
}

function walk(root, entries) {
  const out = [];
  const visit = (abs, rel, depth) => {
    if (depth > 40) return;
    if (!fs.existsSync(abs)) return;
    const stat = fs.statSync(abs);
    if (stat.isFile()) {
      out.push(rel);
      return;
    }
    for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
      if (['node_modules', '.git', '.brandbook', 'dist', 'build'].includes(entry.name)) continue;
      visit(path.join(abs, entry.name), rel ? `${rel}/${entry.name}` : entry.name, depth + 1);
    }
  };
  for (const entry of entries) {
    const rel = entry.replace(/^\.\//, '');
    visit(path.join(root, rel), rel, 0);
  }
  return out.sort();
}

module.exports = { verify, walk };
