/**
 * validate.js — валидация ответов на вопросы интервью.
 *
 * Правило скилла: агент не гадает. Каждый ответ проходит через validateAnswer,
 * результат — { ok, patch?, question?, error?, hint? }.
 */

const { parseColor, contrast, pickOnColor } = require('./color');
const { getQuestion } = require('./catalog');

const FONT_PRESETS = {
  inter: 'Inter',
  manrope: 'Manrope',
  'geist sans': 'Geist',
  geist: 'Geist',
  'dm sans': 'DM Sans',
  'plus jakarta sans': 'Plus Jakarta Sans',
  'space grotesk': 'Space Grotesk',
  rubik: 'Rubik',
  montserrat: 'Montserrat',
  poppins: 'Poppins',
  nunito: 'Nunito',
  roboto: 'Roboto',
  lato: 'Lato',
  'open sans': 'Open Sans',
  'source sans 3': 'Source Sans 3',
  'ibm plex sans': 'IBM Plex Sans',
  'ibm plex mono': 'IBM Plex Mono',
  'jetbrains mono': 'JetBrains Mono',
  'fira code': 'Fira Code',
  'fira sans': 'Fira Sans',
  'sf pro': 'SF Pro',
  'georgia': 'Georgia',
  'merriweather': 'Merriweather',
  'playfair display': 'Playfair Display',
  'libre baskerville': 'Libre Baskerville',
  'bitter': 'Bitter',
  'cormorant garamond': 'Cormorant Garamond',
  'helvetica': null,
};

const SYSTEM_STACKS = {
  system: 'ui-sans-serif, system-ui, sans-serif',
  serif: 'ui-serif, Georgia, serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

const isHex = (s) => /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(String(s).trim());
const isCssColor = (s) => /^(rgba?|hsla?|oklch)\(/i.test(String(s).trim());

/** Извлекает цвета из свободного текста: '#fff, #000' -> ['#fff','#000'] */
function extractColors(text) {
  const found = [];
  const re = /#[0-9a-f]{3,8}\b|(?:rgba?|hsla?|oklch)\([^)]*\)/gi;
  const matches = String(text).match(re) ?? [];
  for (const m of matches) {
    try {
      parseColor(m);
      found.push(m);
    } catch {
      /* пропускаем мусор */
    }
  }
  return [...new Set(found)];
}

function extractFontName(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return null;
  const lower = raw.toLowerCase().replace(/^шрифт\s+/u, '').trim();
  if (FONT_PRESETS[lower] !== undefined) return FONT_PRESETS[lower] ?? raw;
  if (Object.keys(SYSTEM_STACKS).some((k) => lower.includes(k))) return raw;
  // Название шрифта: одно-четыре слова латиницей, может содержать цифру.
  if (/^[a-z0-9 ]{2,40}$/i.test(raw) && raw.split(' ').length <= 4) {
    return raw
      .split(' ')
      .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
      .join(' ');
  }
  return null;
}

const YES = ['да', 'нужен', 'нужны', 'yes', 'y', 'ок', 'конечно', '+'];
const NO = ['нет', 'no', 'n', 'не нужен', 'не нужны', 'ничего', '-'];

const yesNo = (text) => {
  const t = String(text ?? '').trim().toLowerCase();
  if (YES.includes(t)) return true;
  if (NO.includes(t)) return false;
  return null;
};

function arr(text, divider = /[,;/]|\s+и\s+/i) {
  return String(text ?? '')
    .split(divider)
    .map((s) => s.trim())
    .filter(Boolean);
}

const VALIDATORS = {
  'B1.1'(text) {
    const raw = String(text ?? '').trim();
    if (raw.length < 2) return { ok: false, error: 'Слишком коротко: нужно название бренда.' };
    const [name, ...rest] = raw.split(/[—–:.\n]/);
    return {
      ok: true,
      patch: {
        brand: { name: name.trim().slice(0, 120), description: rest.join(' ').trim() },
      },
    };
  },
  'B1.2'(text) {
    return { ok: String(text).trim().length > 0, patch: { brand: { audience: String(text).trim() } } };
  },
  'B1.3'(text) {
    const traits = arr(text);
    return { ok: traits.length > 0, patch: { brand: { traits } }, assumed: [] };
  },
  'B1.4'(text) {
    const raw = String(text ?? '').trim();
    if (/^(нет|no|—|-)$/i.test(raw)) return { ok: true, patch: { brand: { references: { like: [], dislike: [] } } } };
    const parts = raw.split(/не\s+(?:хочется|нравится|нужно)| dislike |в отличие/i);
    return {
      ok: true,
      patch: {
        brand: {
          references: {
            like: arr(parts[0] ?? ''),
            dislike: arr(parts[1] ?? ''),
          },
        },
      },
    };
  },
  'B2.1'(text) {
    const colors = extractColors(text);
    if (!colors.length) return { ok: false, error: 'Пришлите цвет как HEX (#2563EB), rgb(), hsl() или oklch().' };
    const primary = colors[0];
    try {
      parseColor(primary);
    } catch (e) {
      return { ok: false, error: e.message };
    }
    const extra = colors.slice(1);
    const warnings = [];
    const on = pickOnColor(primary);
    const ratio = contrast(primary, on.c);
    if (ratio < 4.5) warnings.push(`Контраст primary с ${on.kind === 'white' ? 'белым' : 'чёрным'} текстом ${ratio}:1 — ниже AA. Добавлю предупреждение.`);
    return {
      ok: true,
      patch: { color: { primary, ...(extra[0] ? { secondary: extra[0] } : {}), ...(extra[1] ? { accent: extra[1] } : {}) } },
      note: `${primary}${extra.length ? ` (+ ${extra.length} доп.)` : ''}; контраст ${ratio}:1`,
      warnings,
    };
  },
  'B2.2'(text) {
    if (/^(нет|no|—|-)$/i.test(String(text ?? '').trim())) {
      return { ok: true, patch: { color: { secondary: null, accent: null } } };
    }
    const colors = extractColors(text);
    if (!colors.length) return { ok: false, error: 'Нужны HEX-коды или «нет».' };
    for (const c of colors) {
      try {
        parseColor(c);
      } catch (e) {
        return { ok: false, error: e.message };
      }
    }
    return { ok: true, patch: { color: { secondary: colors[0] ?? null, accent: colors[1] ?? colors[0] ?? null } } };
  },
  'B2.3'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/холод|cool|синеват|slate|zinc/.test(t)) return { ok: true, patch: { color: { neutral: 'cool' } } };
    if (/тёпл|тепл|warm|бежев|коричнев|stone/.test(t)) return { ok: true, patch: { color: { neutral: 'warm' } } };
    if (/чист|pure|neutral|нейтральн|серый|grey|gray/.test(t)) return { ok: true, patch: { color: { neutral: 'pure' } } };
    return { ok: false, error: 'Выберите: холодные, тёплые или чистые нейтральные.' };
  },
  'B2.4'(text) {
    if (/^(стандарт|default|обычн|нет|no|—|-)$/i.test(String(text ?? '').trim())) {
      return { ok: true, patch: { color: { semantic: { success: null, warning: null, destructive: null, info: null } } } };
    }
    const colors = extractColors(text);
    const patch = {};
    const named = /success\s*[:=]?\s*(#[0-9a-f]{3,8})/gi;
    const named2 = /warning\s*[:=]?\s*(#[0-9a-f]{3,8})/gi;
    const named3 = /destructive|error|danger\s*[:=]?\s*(#[0-9a-f]{3,8})/gi;
    const named4 = /info\s*[:=]?\s*(#[0-9a-f]{3,8})/gi;
    const grab = (re) => {
      const m = [...String(text).matchAll(re)];
      return m.length ? m[m.length - 1][1] : null;
    };
    patch.success = grab(named);
    patch.warning = grab(named2);
    patch.destructive = grab(named3);
    patch.info = grab(named4);
    const empty = Object.values(patch).every((v) => v === null);
    if (empty && colors.length >= 3) {
      [patch.success, patch.warning, patch.destructive, patch.info] = [colors[0], colors[1], colors[2], colors[3] ?? null];
    }
    return { ok: true, patch: { color: { semantic: patch } } };
  },
  'B2.5'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/^(нет|no|не нужна|—|-)$/.test(t.trim())) return { ok: true, patch: { color: { darkMode: 'none' } } };
    if (/опци|переключ|optional|как опция/.test(t)) return { ok: true, patch: { color: { darkMode: 'optional' } } };
    if (/по умолч|default|default.*тёмн|тёмн.*default/.test(t)) return { ok: true, patch: { color: { darkMode: 'default' } } };
    return { ok: false, error: 'Выберите: не нужна, как опция или по умолчанию.' };
  },
  'B3.1'(text) {
    const font = extractFontName(text);
    if (!font) return { ok: false, error: 'Не узнал шрифт. Напишите название (Inter, Manrope, Playfair Display) или «системный».' };
    return { ok: true, patch: { typography: { heading: font } } };
  },
  'B3.2'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/как заголовок|тот же|same|совпад/.test(t)) return { ok: true, patch: {}, hint: 'body = heading' };
    const font = extractFontName(text);
    if (!font) return { ok: false, error: 'Не узнал шрифт. Напишите название или «как в заголовках».' };
    return { ok: true, patch: { typography: { body: font } } };
  },
  'B3.3'(text) {
    if (/^(нет|no|не нужен|—|-)$/i.test(String(text ?? '').trim())) {
      return { ok: true, patch: { typography: { mono: 'JetBrains Mono' } } };
    }
    const font = extractFontName(text);
    if (!font) return { ok: false, error: 'Напишите название моноширинного шрифта или «нет».' };
    return { ok: true, patch: { typography: { mono: font } } };
  },
  'B3.4'(text) {
    const t = String(text ?? '').toLowerCase();
    const size = Number((t.match(/\b(12|13|14|15|16|17|18|20)\b/) ?? [])[1]) || null;
    let density = null;
    if (/компакт|compact|плотн/.test(t)) density = 'compact';
    else if (/воздушн|airy|простор/.test(t)) density = 'airy';
    else if (/обычн|normal|стандарт/.test(t)) density = 'normal';
    if (!size && !density) return { ok: false, error: 'Укажите размер (14/16/18) и плотность.' };
    return {
      ok: true,
      patch: { typography: { ...(size ? { baseSize: size } : {}), ...(density ? { density } : {}) } },
    };
  },
  'B3.5'(text) {
    const t = String(text ?? '').toLowerCase();
    const weight = t.includes('жирн') || t.includes('bold') ? 700
      : t.includes('полужирн') || t.includes('semibold') ? 600
        : null;
    const transform = /uppercase|капсом|заглавн/.test(t) ? 'uppercase' : 'none';
    const tracking = /трекинг|tracking|разрядк/.test(t) ? 'wide' : 'normal';
    return {
      ok: true,
      patch: { typography: { ...(weight ? { headingWeight: weight } : {}), headingTransform: transform, tracking } },
    };
  },
  'B4.1'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/остр|sharp|0|1|2px|минимальн/.test(t)) return { ok: true, patch: { shape: { radiusStyle: 'sharp', radius: '0.125rem' } } };
    if (/пилюл|pill|кругл|full|скругл.*макс/.test(t)) return { ok: true, patch: { shape: { radiusStyle: 'pill', radius: '1.5rem' } } };
    if (/мягк|soft|12|14|16/.test(t)) return { ok: true, patch: { shape: { radiusStyle: 'soft', radius: '0.875rem' } } };
    if (/умерен|moderate|6|8/.test(t)) return { ok: true, patch: { shape: { radiusStyle: 'moderate', radius: '0.5rem' } } };
    return { ok: false, error: 'Выберите: острые, умеренные, мягкие или пилюли.' };
  },
  'B4.2'(text) {
    const n = Number((String(text ?? '').match(/(?:^|\D)([48])(?:\D|$)/) ?? [])[1]);
    if (![4, 8].includes(n)) return { ok: false, error: 'Шаг сетки — 4 или 8 px.' };
    return { ok: true, patch: { shape: { spacingStep: n } } };
  },
  'B4.3'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/нет|без тен|none/.test(t)) return { ok: true, patch: { shape: { shadow: 'none' } } };
    if (/выраж|strong|сильн/.test(t)) return { ok: true, patch: { shape: { shadow: 'strong' } } };
    if (/цветн|colored|branded/.test(t)) return { ok: true, patch: { shape: { shadow: 'colored' } } };
    if (/лёгк|легк|soft|тонк/.test(t)) return { ok: true, patch: { shape: { shadow: 'soft' } } };
    return { ok: false, error: 'Выберите: без теней, лёгкие, выраженные или цветные.' };
  },
  'B4.4'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/нет|без обвод|none/.test(t)) return { ok: true, patch: { shape: { border: 'none' } } };
    if (/2|заметн|bold|толст/.test(t)) return { ok: true, patch: { shape: { border: 'bold' } } };
    if (/1|тонк|thin|стандарт/.test(t)) return { ok: true, patch: { shape: { border: 'thin' } } };
    return { ok: false, error: 'Выберите: тонкие 1px, без обводок или 2px.' };
  },
  'B5.1'(text) {
    const known = ['default', 'secondary', 'outline', 'ghost', 'link', 'destructive'];
    const t = String(text ?? '').toLowerCase();
    if (/^(все|all|стандарт|default)$/.test(t.trim())) return { ok: true, patch: { button: { variants: known } } };
    const found = known.filter((v) => t.includes(v));
    const custom = arr(text).filter((v) => /^[a-z][a-z0-9-]*$/i.test(v) && !known.includes(v.toLowerCase()));
    if (!found.length && !custom.length) return { ok: false, error: 'Перечислите варианты: default, secondary, outline, ghost, link, destructive или свои.' };
    return { ok: true, patch: { button: { variants: [...found, ...custom.map((c) => c.toLowerCase())] } } };
  },
  'B5.2'(text) {
    const t = String(text ?? '').toLowerCase();
    const sizes = ['sm', 'md', 'lg', 'icon'].filter((s) => t.includes(s));
    if (t.includes('xl')) sizes.splice(3, 0, 'xl');
    if (!sizes.length) return { ok: false, error: 'Укажите размеры: sm, md, lg, icon (и xl, если нужен).' };
    return { ok: true, patch: { button: { sizes } } };
  },
  'B5.3'(text) {
    const t = String(text ?? '').toLowerCase();
    const yes = yesNo(text);
    return {
      ok: true,
      patch: {
        button: {
          loading: yes === false ? false : /загруз|спиннер|loading/.test(t) || yes === true,
          icons: yes === false ? false : /иконк|icon/.test(t) || yes === true,
          fullWidth: /ширин|full/.test(t) || yes === true,
        },
      },
    };
  },
  'B5.4'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/без анимац|none|нет/.test(t)) return { ok: true, patch: { button: { motion: 'none' } } };
    if (/подъём|подъем|lift|тень/.test(t)) return { ok: true, patch: { button: { motion: 'lift' } } };
    if (/сдвиг|shift|перемещ/.test(t)) return { ok: true, patch: { button: { motion: 'shift' } } };
    if (/затемн|darken|темн/.test(t)) return { ok: true, patch: { button: { motion: 'darken' } } };
    return { ok: false, error: 'Выберите: затемнение, подъём, сдвиг или без анимаций.' };
  },
  'B6.1'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/заливк|filled|фон/.test(t)) return { ok: true, patch: { input: { style: 'filled' } } };
    if (/нижн|underline|лини/.test(t)) return { ok: true, patch: { input: { style: 'underline' } } };
    if (/обводк|outline|рамк|border/.test(t)) return { ok: true, patch: { input: { style: 'outline' } } };
    return { ok: false, error: 'Выберите: обводка, заливка или нижняя линия.' };
  },
  'B6.2'(text) {
    const t = String(text ?? '').toLowerCase();
    const features = [];
    if (/label|лейбл|подпис/.test(t)) features.push('label');
    if (/helper|подсказк|хинт/.test(t)) features.push('helper');
    if (/ошибк|error/.test(t)) features.push('error');
    if (/иконк|icon|префикс|prefix/.test(t)) features.push('icons');
    if (/счётчик|счетчик|counter|символ/.test(t)) features.push('counter');
    if (!features.length) {
      const yes = yesNo(text);
      if (yes === false) return { ok: true, patch: { input: { features: [] } } };
      if (yes === true) return { ok: true, patch: { input: { features: ['label', 'helper', 'error', 'icons'] } } };
      return { ok: false, error: 'Перечислите, что нужно: label, helper, error, иконки, счётчик. Или «нет».' };
    }
    return { ok: true, patch: { input: { features } } };
  },
  'B6.3'(text) {
    const known = ['textarea', 'select', 'checkbox', 'switch', 'radio'];
    const t = String(text ?? '').toLowerCase();
    if (/^(нет|no|—|-)$/.test(t.trim())) return { ok: true, patch: { input: { extraFields: [] } } };
    const found = known.filter((k) => t.includes(k));
    return { ok: true, patch: { input: { extraFields: found } } };
  },
  'B7.1'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/стекл|glass|блюр|blur/.test(t)) return { ok: true, patch: { card: { style: 'glass' } } };
    if (/тень|shadow/.test(t)) return { ok: true, patch: { card: { style: 'shadow' } } };
    if (/заливк|filled|фон/.test(t)) return { ok: true, patch: { card: { style: 'filled' } } };
    if (/обводк|outline|рамк|border/.test(t)) return { ok: true, patch: { card: { style: 'outline' } } };
    return { ok: false, error: 'Выберите: обводка, тень, заливка или стекло.' };
  },
  'B7.2'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/^(все|all|стандарт)$/.test(t.trim())) return { ok: true, patch: { card: { variants: ['default', 'interactive', 'featured', 'media'] } } };
    const variants = ['default'];
    if (/интеракт|interactive|hover/.test(t)) variants.push('interactive');
    if (/выделен|featured|акцент/.test(t)) variants.push('featured');
    if (/медиа|media|картинк|изображен/.test(t)) variants.push('media');
    return { ok: true, patch: { card: { variants } } };
  },
  'B7.3'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/компакт|compact|мал/.test(t)) return { ok: true, patch: { card: { padding: 'compact' } } };
    if (/простор|spacious|больш/.test(t)) return { ok: true, patch: { card: { padding: 'spacious' } } };
    if (/обычн|normal|стандарт/.test(t)) return { ok: true, patch: { card: { padding: 'normal' } } };
    return { ok: false, error: 'Выберите: компактные, обычные, просторные.' };
  },
  'B8.1'(text) {
    const t = String(text ?? '').toLowerCase();
    const level = /выразит|expressive|много/.test(t) ? 'expressive'
      : /минимал|minimal|мало|без/.test(t) ? 'minimal' : 'moderate';
    return { ok: true, patch: { motion: { level, reducedMotion: true } } };
  },
  'B8.2'(text) {
    const t = String(text ?? '').toUpperCase();
    if (t.includes('AAA')) return { ok: true, patch: { a11y: { level: 'AAA' } } };
    return { ok: true, patch: { a11y: { level: 'AA' } } };
  },
  'B8.3'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/свой|кастом|custom/.test(t)) return { ok: true, patch: { icons: String(text).trim() } };
    return { ok: true, patch: { icons: 'lucide-react' } };
  },
  'B9.1'(text) {
    const t = String(text ?? '').toLowerCase();
    if (/next/.test(t)) return { ok: true, patch: { tech: { framework: 'next' } } };
    return { ok: true, patch: { tech: { framework: 'vite' } } };
  },
  'B9.2'(text) {
    const n = Number((String(text ?? '').match(/\b(3|4)\b/) ?? [])[1]);
    return { ok: true, patch: { tech: { tailwind: n === 3 ? 3 : 4 } } };
  },
  'B9.3'(text) {
    const raw = String(text ?? '').trim();
    if (/^(нет|no|—|-|стандарт)/i.test(raw)) return { ok: true, patch: { tech: { prefix: null } } };
    const prefix = raw.replace(/[^a-zA-Z0-9]/g, '');
    if (!prefix || prefix.length > 20) return { ok: false, error: 'Префикс — латиница без пробелов, до 20 символов. Или «нет».' };
    return { ok: true, patch: { tech: { prefix: prefix[0].toUpperCase() + prefix.slice(1) } } };
  },
  'B9.4'(text) {
    const t = String(text ?? '').toLowerCase();
    const no = /^(нет|no|—|-)$/.test(t.trim());
    return {
      ok: true,
      patch: { tech: { showcase: no ? false : true, storybook: /storybook|истори/.test(t) } },
    };
  },
  'R.1'(text) {
    // Канонические имена — как в lib/generate.js (EXTRA_COMPONENT_FILES).
    // Важно: дефис внутри имени (radio-group, dropdown-menu) не должен
    // рвать токен, поэтому список известных имён проверяется точно.
    const known = [
      'badge', 'alert', 'dialog', 'tabs', 'toast', 'sonner', 'avatar', 'select',
      'checkbox', 'switch', 'tooltip', 'popover', 'dropdown-menu', 'accordion',
      'skeleton', 'progress', 'separator', 'sheet', 'table', 'textarea',
      'radio-group',
    ];
    // синонимы из человеческой речи -> каноническое имя
    const aliases = {
      dropdown: 'dropdown-menu',
      dropdownmenu: 'dropdown-menu',
      radio: 'radio-group',
      radiogroup: 'radio-group',
      меню: 'dropdown-menu',
      радио: 'radio-group',
      радиокнопки: 'radio-group',
      таблица: 'table',
      аккордеон: 'accordion',
      прогресс: 'progress',
      скелетон: 'skeleton',
      скелет: 'skeleton',
      разделитель: 'separator',
      панель: 'sheet',
      шторка: 'sheet',
      всплывашка: 'popover',
      поповер: 'popover',
    };
    const t = String(text ?? '').toLowerCase();
    if (/^(нет|no|—|-|ничего)$/.test(t.trim())) return { ok: true, patch: { extraComponents: [] } };

    // Разбиваем по запятым/точкам с запятой/слэшу/«и» и пробелам,
    // но сохраняем дефис внутри токена.
    const tokens = t
      .split(/[,;/|\n]+|\s+и\s+/)
      .map((x) => x.trim().replace(/[.。]+$/, ''))
      .filter(Boolean);

    const found = new Set();
    for (const token of tokens) {
      const bare = token.replace(/^[-–—\s]+/, '');
      if (known.includes(bare)) {
        found.add(bare);
        continue;
      }
      if (aliases[bare]) {
        found.add(aliases[bare]);
        continue;
      }
      // внутри фразы («нужны table и ещё progress») ищем известные имена
      for (const name of known) {
        if (bare.includes(name)) found.add(name);
      }
      for (const [alias, canonical] of Object.entries(aliases)) {
        if (alias.length > 3 && bare.includes(alias)) found.add(canonical);
      }
    }

    if (!found.size) return { ok: false, error: 'Перечислите компоненты или напишите «нет».' };
    return { ok: true, patch: { extraComponents: [...found] } };
  },
  'R.2'(text) {
    return { ok: true, patch: { brand: { notes: String(text ?? '').trim() } } };
  },
};

/**
 * Главная валидация: строка ответа + id вопроса -> patch брифа.
 * skip=true означает «не знаю»: применяем дефолт и помечаем assumed.
 */
function validateAnswer(questionId, text) {
  const q = getQuestion(questionId);
  if (!q) return { ok: false, error: `Неизвестный вопрос ${questionId}` };
  const raw = String(text ?? '').trim();
  if (/^(не знаю|не уверен|на ваше усмотрение|на твоё усмотрение|пропусти|скип|skip|давай дефолт)/i.test(raw)) {
    return {
      ok: true,
      skipped: true,
      patch: {},
      assumed: q.skip ? [q.skip] : [],
      note: 'пропущено, применены значения по умолчанию',
    };
  }
  if (!raw) return { ok: false, error: 'Пустой ответ.' };
  const validator = VALIDATORS[questionId];
  if (!validator) return { ok: true, patch: {}, note: 'сохранено как заметка' };
  try {
    const result = validator(raw);
    return result;
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

/** Валидация ад-хок значения по типу поля (для подробных ответов). */
function validateField(path, value) {
  const colorFields = ['color.primary', 'color.secondary', 'color.accent'];
  if (colorFields.includes(path)) {
    try {
      parseColor(value);
      return { ok: true };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }
  if (/^color\.semantic\./.test(path)) {
    if (!isHex(value) && !isCssColor(value)) return { ok: false, error: 'Нужен HEX/rgb/hsl/oklch.' };
    return { ok: true };
  }
  if (/^typography\.(heading|body|mono)$/.test(path)) {
    const font = extractFontName(value);
    return font ? { ok: true, value: font } : { ok: false, error: 'Не узнал название шрифта.' };
  }
  if (path === 'shape.radius') {
    const raw = String(value).trim();
    if (/^\d+(\.\d+)?(px|rem|em)$/.test(raw) || /^full$/i.test(raw)) return { ok: true };
    return { ok: false, error: 'Радиус — в px/rem или full.' };
  }
  return { ok: true };
}

module.exports = {
  validateAnswer,
  validateField,
  extractColors,
  extractFontName,
  isHex,
  isCssColor,
  FONT_PRESETS,
  SYSTEM_STACKS,
};
