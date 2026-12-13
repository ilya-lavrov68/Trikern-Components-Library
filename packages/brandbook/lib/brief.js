/**
 * brief.js — схема брифа, значения по умолчанию, нормализация и diff.
 *
 * Бриф — единственный источник правды для генерации. Интервью только
 * дописывает поля в `brief`; генератор только читает `brief`.
 */

const DEFAULT_BRIEF = {
  brand: { name: '', description: '', audience: '', traits: [], references: { like: [], dislike: [] } },
  color: {
    primary: '#2563EB',
    secondary: null,
    accent: null,
    neutral: 'cool',
    semantic: { success: null, warning: null, destructive: null, info: null },
    darkMode: 'optional',
  },
  typography: {
    display: null, // если задан — заголовки берут его, иначе heading
    heading: 'Inter',
    ui: null,      // интерфейс (кнопки, меню); null → body
    body: 'Inter',
    mono: 'JetBrains Mono',
    baseSize: 16,
    density: 'normal',
    headingWeight: 600,
    headingTransform: 'none',
    tracking: 'normal',
  },
  shape: { radius: '0.5rem', radiusStyle: 'moderate', spacingStep: 4, shadow: 'soft', border: 'thin' },
  button: { variants: ['default', 'secondary', 'outline', 'ghost', 'link', 'destructive'], sizes: ['sm', 'md', 'lg', 'icon'], loading: true, icons: true, fullWidth: true, motion: 'darken' },
  input: { style: 'outline', features: ['label', 'helper', 'error', 'icons'], extraFields: [] },
  card: { style: 'outline', variants: ['default', 'interactive', 'featured'], padding: 'normal' },
  motion: { level: 'moderate', reducedMotion: true },
  a11y: { level: 'AA' },
  icons: 'lucide-react',
  tech: { framework: 'vite', typescript: true, tailwind: 4, prefix: null, showcase: true, storybook: false, pm: 'npm' },
  extraComponents: [],
  _meta: { assumed: [], skipped: [], warnings: [], answered: [], currentBlock: null, currentQuestion: null, mode: 'single', updatedAt: null },
};

/** Какие поля бриф обязан содержать (иначе verify ругается). */
const ENUMS = {
  'color.neutral': ['cool', 'warm', 'pure'],
  'color.darkMode': ['none', 'optional', 'default'],
  'typography.density': ['compact', 'normal', 'airy'],
  'typography.headingWeight': [300, 400, 500, 600, 700, 800, 900],
  'typography.headingTransform': ['none', 'uppercase'],
  'shape.shadow': ['none', 'soft', 'strong', 'colored'],
  'shape.border': ['none', 'thin', 'bold', 'thin-1', 'bold-2', '1px', '2px'],
  'shape.radiusStyle': ['sharp', 'moderate', 'soft', 'pill'],
  'button.motion': ['darken', 'lift', 'none', 'shift'],
  'input.style': ['outline', 'filled', 'underline'],
  'card.style': ['outline', 'shadow', 'filled', 'glass'],
  'card.padding': ['compact', 'normal', 'spacious'],
  'motion.level': ['minimal', 'moderate', 'expressive'],
  'a11y.level': ['AA', 'AAA'],
  'tech.framework': ['next', 'vite'],
  'tech.tailwind': [4, 3],
  'tech.pm': ['npm', 'pnpm', 'bun', 'yarn'],
};

const RADIUS_BY_STYLE = {
  sharp: '0.125rem',
  moderate: '0.5rem',
  soft: '0.875rem',
  pill: '1.5rem',
};

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

/** Глубокое слияние: patch поверх base (массивы заменяются целиком). */
function deepMerge(base, patch) {
  if (!isPlainObject(patch)) return patch === undefined ? base : patch;
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) continue;
    out[key] = isPlainObject(value) && isPlainObject(base?.[key]) ? deepMerge(base[key], value) : value;
  }
  return out;
}

/** Применяет partial-brief к дефолтам; собирает список полей, взятых по умолчанию. */
function normalizeBrief(partial = {}) {
  const merged = deepMerge(DEFAULT_BRIEF, partial ?? {});
  const assumed = new Set(merged._meta?.assumed ?? []);
  const skipped = new Set(merged._meta?.skipped ?? []);
  const warnings = new Set(merged._meta?.warnings ?? []);

  const walk = (def, provided, path, mark) => {
    for (const key of Object.keys(def)) {
      if (key === '_meta') continue;
      const nextPath = path ? `${path}.${key}` : key;
      const d = def[key];
      const v = provided?.[key];
      if (isPlainObject(d)) {
        walk(d, v ?? {}, nextPath, mark);
      } else if (v === undefined || v === null || v === '') {
        mark(nextPath);
      }
    }
  };
  walk(DEFAULT_BRIEF, partial ?? {}, '', (path) => assumed.add(path));

  for (const [path, allowed] of Object.entries(ENUMS)) {
    const raw = getPath(merged, path);
    if (raw === undefined || raw === null) continue;
    const value = raw;
    const match = allowed.find((a) => String(a).toLowerCase() === String(value).toLowerCase());
    if (match === undefined) {
      warnings.add(`${path}: недопустимое значение «${value}», оставлено «${getPath(DEFAULT_BRIEF, path)}».`);
      setPath(merged, path, getPath(DEFAULT_BRIEF, path));
    } else if (match !== value) {
      setPath(merged, path, match);
    }
  }

  // Нормализация радиуса: если задан радиус без стиля — выводим стиль.
  if (merged.shape?.radius && !partial?.shape?.radiusStyle) {
    const r = String(merged.shape.radius);
    if (r === 'full' || r.includes('9999')) {
      merged.shape.radiusStyle = 'pill';
      merged.shape.radius = RADIUS_BY_STYLE.pill;
      warnings.add('radius: «full» несовместим с формулой shadcn (calc(var(--radius) - 4px)); заменён на 1.5rem (pill). Используйте rounded-full точечно.');
    }
  } else if (!partial?.shape?.radius && partial?.shape?.radiusStyle) {
    merged.shape.radius = RADIUS_BY_STYLE[merged.shape.radiusStyle] ?? RADIUS_BY_STYLE.moderate;
  }
  if (merged.shape?.radiusStyle && RADIUS_BY_STYLE[merged.shape.radiusStyle]) {
    const expected = RADIUS_BY_STYLE[merged.shape.radiusStyle];
    if (!partial?.shape?.radius && merged.shape.radius !== expected) merged.shape.radius = expected;
  }

  // border: приводим к css-пикселям.
  const borderMap = { '1px': 'thin', '2px': 'bold', thin: 'thin', bold: 'bold', none: 'none', 'thin-1': 'thin', 'bold-2': 'bold' };
  if (merged.shape?.border) merged.shape.border = borderMap[merged.shape.border] ?? 'thin';

  // baseSize: если пользователь задал 18px — фиксируем в токенах, но шкала spacing
  // остаётся 4px; font-size ставим на body, не на html (см. шаблон).
  merged._meta = {
    ...DEFAULT_BRIEF._meta,
    ...merged._meta,
    assumed: [...assumed].sort(),
    skipped: [...skipped].sort(),
    warnings: [...warnings],
    updatedAt: new Date().toISOString(),
  };
  return merged;
}

function getPath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

function setPath(obj, path, value) {
  const keys = path.split('.');
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i += 1) {
    if (!isPlainObject(cur[keys[i]]) && !Array.isArray(cur[keys[i]])) cur[keys[i]] = {};
    cur = cur[keys[i]];
  }
  cur[keys[keys.length - 1]] = value;
}

/** Простой diff двух объектов (для `brief diff`). */
function diffBrief(prev, next, path = '') {
  const out = [];
  const keys = new Set([...Object.keys(prev ?? {}), ...Object.keys(next ?? {})]);
  for (const key of keys) {
    if (key === '_meta') continue;
    const p = path ? `${path}.${key}` : key;
    const a = prev?.[key];
    const b = next?.[key];
    if (isPlainObject(a) && isPlainObject(b)) out.push(...diffBrief(a, b, p));
    else if (JSON.stringify(a) !== JSON.stringify(b)) out.push({ path: p, from: a, to: b });
  }
  return out;
}

/** Человекочитаемая таблица брифа — для шага SUMMARY. */
function briefToMarkdown(brief) {
  const rows = [];
  const push = (group, key, value) => rows.push(`| ${group} | ${key} | ${formatValue(value)} |`);
  push('Бренд', 'Название', brief.brand.name || '—');
  push('Бренд', 'Описание', brief.brand.description || '—');
  push('Цвет', 'Primary', brief.color.primary);
  push('Цвет', 'Secondary', brief.color.secondary ?? '—');
  push('Цвет', 'Accent', brief.color.accent ?? '—');
  push('Цвет', 'Нейтрали', brief.color.neutral);
  push('Цвет', 'Тёмная тема', brief.color.darkMode);
  push('Типографика', 'Заголовки', brief.typography.heading);
  push('Типографика', 'Текст', brief.typography.body);
  push('Типографика', 'Mono', brief.typography.mono);
  push('Типографика', 'База / плотность', `${brief.typography.baseSize}px / ${brief.typography.density}`);
  push('Форма', 'Радиус', `${brief.shape.radius} (${brief.shape.radiusStyle})`);
  push('Форма', 'Тени', brief.shape.shadow);
  push('Кнопки', 'Варианты', brief.button.variants.join(', '));
  push('Кнопки', 'Размеры', brief.button.sizes.join(', '));
  push('Поля', 'Стиль', brief.input.style);
  push('Карточки', 'Стиль', brief.card.style);
  push('Доступность', 'Уровень', brief.a11y.level);
  push('Техника', 'Стек', `${brief.tech.framework}, Tailwind v${brief.tech.tailwind}, TS: ${brief.tech.typescript ? 'да' : 'нет'}`);
  push('Техника', 'Витрина / Storybook', `${brief.tech.showcase ? 'да' : 'нет'} / ${brief.tech.storybook ? 'да' : 'нет'}`);
  const header = '| Группа | Поле | Значение |\n|---|---|---|\n';
  const body = rows.join('\n');
  const assumed = brief._meta.assumed?.length
    ? `\n\n**Значения по умолчанию (assumed):** ${brief._meta.assumed.join(', ')}`
    : '';
  const warnings = brief._meta.warnings?.length
    ? `\n\n**Предупреждения:** ${brief._meta.warnings.join('; ')}`
    : '';
  return header + body + assumed + warnings;
}

function formatValue(value) {
  if (value === null || value === undefined) return '—';
  if (Array.isArray(value)) return value.length ? value.join(', ') : '—';
  return String(value);
}

module.exports = {
  DEFAULT_BRIEF,
  ENUMS,
  RADIUS_BY_STYLE,
  deepMerge,
  normalizeBrief,
  diffBrief,
  briefToMarkdown,
  getPath,
  setPath,
};
