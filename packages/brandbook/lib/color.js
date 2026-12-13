/**
 * color.js — цветовая математика дизайн-системы (без зависимостей).
 *
 * - парсинг HEX / rgb() / hsl() / oklch() в sRGB;
 * - конверсии sRGB <-> oklch (через OKLab);
 * - шкала 50–950: 11 этапов, L фиксирован, хрома гасится к краям, H фиксирован;
 * - WCAG 2.x контраст и выбор foreground;
 * - токены светлой/тёмной темы (семантический контракт shadcn).
 */

const SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

/** Эталонные L для шкалы: 50 → 950. 600 — «средний» шаг, на нём живёт primary. */
const SCALE_L = {
  50: 0.971, 100: 0.941, 200: 0.885, 300: 0.808, 400: 0.71,
  500: 0.61, 600: 0.52, 700: 0.44, 800: 0.37, 900: 0.31, 950: 0.24,
};
/** Множитель хромы относительно исходного цвета. */
const SCALE_C = {
  50: 0.16, 100: 0.3, 200: 0.55, 300: 0.8, 400: 0.95,
  500: 1, 600: 0.98, 700: 0.9, 800: 0.8, 900: 0.7, 950: 0.6,
};

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const round = (v, digits = 4) => {
  const m = 10 ** digits;
  return Math.round(v * m) / m;
};

// ─── sRGB ────────────────────────────────────────────────────────────────────

function hexToRgb(hex) {
  let h = hex.trim().replace(/^#/, '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (h.length === 4) h = h.slice(0, 3).split('').map((c) => c + c).join('');
  if (h.length === 8) h = h.slice(0, 6);
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`Некорректный HEX: ${hex}`);
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255,
  };
}

function rgbToHex({ r, g, b }) {
  const c = (v) => Math.round(clamp(v) * 255).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`;
}

function parseAlpha(raw) {
  if (raw === undefined || raw === null || raw === '') return 1;
  const s = String(raw).trim();
  if (s.endsWith('%')) return clamp(parseFloat(s) / 100);
  return clamp(parseFloat(s));
}

/** Разбор числового канала: проценты (0–100%) или 0–1. */
function parseUnit(raw) {
  const s = String(raw).trim();
  if (s.endsWith('%')) return clamp(parseFloat(s) / 100);
  return clamp(parseFloat(s));
}

/** rgb(255 0 0 / .5), rgb(255,0,0) */
function parseRgbFn(input) {
  const body = input.replace(/^rgba?\(/i, '').replace(/\)$/, '').trim();
  const [channels, alpha] = body.split('/');
  const nums = (channels.includes(',') ? channels.split(',') : channels.trim().split(/\s+/))
    .map((s) => s.trim())
    .filter(Boolean);
  if (nums.length < 3) throw new Error(`Некорректный rgb(): ${input}`);
  const conv = (s) => (s.endsWith('%') ? clamp(parseFloat(s) / 100) : clamp(parseFloat(s) / 255));
  return { r: conv(nums[0]), g: conv(nums[1]), b: conv(nums[2]), a: parseAlpha(alpha) };
}

/** hsl(210 40% 20% / .5), hsl(210,40%,20%) */
function parseHslFn(input) {
  const body = input.replace(/^hsla?\(/i, '').replace(/\)$/, '').trim();
  const [channels, alpha] = body.split('/');
  const nums = (channels.includes(',') ? channels.split(',') : channels.trim().split(/\s+/))
    .map((s) => s.trim())
    .filter(Boolean);
  if (nums.length < 3) throw new Error(`Некорректный hsl(): ${input}`);
  const h = parseFloat(nums[0]);
  const s = clamp(parseFloat(nums[1]) / 100);
  const l = clamp(parseFloat(nums[2]) / 100);
  return { ...hslToRgb(h, s, l), a: parseAlpha(alpha) };
}

function hueToRgb(p, q, t) {
  let tt = t;
  if (tt < 0) tt += 1;
  if (tt > 1) tt -= 1;
  if (tt < 1 / 6) return p + (q - p) * 6 * tt;
  if (tt < 1 / 2) return q;
  if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
  return p;
}

function hslToRgb(h, s, l) {
  const hh = ((h % 360) + 360) % 360 / 360;
  if (s === 0) return { r: l, g: l, b: l };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return { r: hueToRgb(p, q, hh + 1 / 3), g: hueToRgb(p, q, hh), b: hueToRgb(p, q, hh - 1 / 3) };
}

function rgbToHsl({ r, g, b }) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s, l };
}

// ─── OKLab / oklch ───────────────────────────────────────────────────────────

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function linearToSrgb(c) {
  return c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;
}

function rgbToOklab({ r, g, b }) {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);
  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;
  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);
  return {
    L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  };
}

function oklabToRgb({ L, a, b }) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  return {
    r: linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    g: linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    b: linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  };
}

function rgbToOklch(rgb) {
  const { L, a, b } = rgbToOklab(rgb);
  const C = Math.sqrt(a * a + b * b);
  let H = (Math.atan2(b, a) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L, C, h: H, a: rgb.a ?? 1 };
}

function oklchToRgb({ L, C, h, a = 1 }) {
  const rad = (h * Math.PI) / 180;
  return { ...oklabToRgb({ L, a: C * Math.cos(rad), b: C * Math.sin(rad) }), a };
}

function inGamut({ r, g, b }) {
  const eps = 0.00001;
  return r >= -eps && r <= 1 + eps && g >= -eps && g <= 1 + eps && b >= -eps && b <= 1 + eps;
}

/**
 * oklch -> sRGB строкой, с chroma reduction, если цвет вне gamut.
 * Результат: { rgb, css } — css вида "oklch(0.52 0.19 250)" или "oklch(... / 50%)".
 */
function oklchToCssRaw({ L, C, h, a = 1 }) {
  let c = clamp(C, 0, 0.4);
  let rgb = oklchToRgb({ L: clamp(L), C: c, h, a });
  if (!inGamut(rgb)) {
    let lo = 0;
    let hi = c;
    for (let i = 0; i < 28; i += 1) {
      const mid = (lo + hi) / 2;
      const test = oklchToRgb({ L: clamp(L), C: mid, h, a });
      if (inGamut(test)) lo = mid;
      else hi = mid;
    }
    c = lo;
    rgb = oklchToRgb({ L: clamp(L), C: c, h, a });
  }
  const rgbClamped = { r: clamp(rgb.r), g: clamp(rgb.g), b: clamp(rgb.b), a };
  const alphaPart = a >= 0.999 ? '' : ` / ${round(a * 100, 1)}%`;
  return {
    rgb: rgbClamped,
    css: `oklch(${round(clamp(L))} ${round(c)} ${round(h, 2)}${alphaPart})`,
  };
}

/** oklch -> hex (alpha < 1 отбрасывается в пользу 6-значного hex). */
function oklchToHex({ L, C, h }) {
  const { rgb } = oklchToCssRaw({ L, C, h });
  return rgbToHex(rgb);
}

/** oklch -> rgb(...) / rgba(...) для мест, где нужен классический синтаксис. */
function oklchToRgbString({ L, C, h, a = 1 }) {
  const { rgb } = oklchToCssRaw({ L, C, h, a });
  const c = (v) => Math.round(clamp(v) * 255);
  return a >= 0.999
    ? `rgb(${c(rgb.r)} ${c(rgb.g)} ${c(rgb.b)})`
    : `rgb(${c(rgb.r)} ${c(rgb.g)} ${c(rgb.b)} / ${round(a * 100, 1)}%)`;
}

// ─── Парсинг любого ввода ────────────────────────────────────────────────────

/** Приводит любой цветовой ввод к { L, C, h, a } + сохраняет исходник. */
function parseColor(input) {
  if (typeof input !== 'string' || !input.trim()) {
    throw new Error('Пустой цвет: укажите HEX, rgb(), hsl() или oklch()');
  }
  const s = input.trim();
  let rgba;
  if (s.startsWith('#')) rgba = hexToRgb(s);
  else if (/^rgba?\(/i.test(s)) rgba = parseRgbFn(s);
  else if (/^hsla?\(/i.test(s)) rgba = parseHslFn(s);
  else if (/^oklch\(/i.test(s)) {
    const body = s.replace(/^oklch\(/i, '').replace(/\)$/, '').trim();
    const [channels, alpha] = body.split('/');
    const nums = channels.trim().split(/\s+/).filter(Boolean);
    if (nums.length < 3) throw new Error(`Некорректный oklch(): ${input}`);
    return {
      source: s,
      L: clamp(parseFloat(nums[0])),
      C: clamp(parseFloat(nums[1])),
      h: ((parseFloat(nums[2]) % 360) + 360) % 360,
      a: parseAlpha(alpha),
    };
  } else {
    const named = NAMED_COLORS[s.toLowerCase()];
    if (named) rgba = hexToRgb(named);
    else throw new Error(`Не распознан цвет: ${s}. Поддерживаются HEX, rgb(), hsl(), oklch() или базовые имена`);
  }
  const oklch = rgbToOklch(rgba);
  return { source: s, ...oklch, a: rgba.a ?? 1 };
}

const NAMED_COLORS = {
  white: '#ffffff',
  black: '#000000',
  red: '#ff0000',
  green: '#008000',
  blue: '#0000ff',
  yellow: '#ffff00',
  orange: '#ffa500',
  purple: '#800080',
  pink: '#ffc0cb',
  gray: '#808080',
  grey: '#808080',
  silver: '#c0c0c0',
  navy: '#000080',
  teal: '#008080',
};

// ─── Контраст ────────────────────────────────────────────────────────────────

function relativeLuminance(rgb) {
  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(srgbToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2.x контраст двух CSS-цветов. Возвращает число (например 4.62). */
function contrast(colorA, colorB) {
  const a = typeof colorA === 'string' ? parseColor(colorA) : colorA;
  const b = typeof colorB === 'string' ? parseColor(colorB) : colorB;
  const la = relativeLuminance(oklchToRgb(a));
  const lb = relativeLuminance(oklchToRgb(b));
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return round((hi + 0.05) / (lo + 0.05), 2);
}

const WHITE = { L: 0.985, C: 0, h: 0, a: 1, source: 'oklch(0.985 0 0)' };
const INK = { L: 0.205, C: 0, h: 0, a: 1, source: 'oklch(0.205 0 0)' };

/**
 * Выбирает foreground (белый / почти-чёрный / исходный светлый) под фон,
 * так чтобы контраст был >= level. Возвращает спецификацию для toCss.
 *
 * spec — либо строка (цвет), либо объект из scale()/parseColor().
 */
function pickOnColor(spec, level = 4.5) {
  const candidates = [
    { kind: 'white', c: WHITE },
    { kind: 'ink', c: INK },
  ];
  // Светлые оттенки самого цвета тоже годятся как текст на тёмном фоне.
  const base = typeof spec === 'string' ? parseColor(spec) : spec;
  for (const L of [0.93, 0.88, 0.82]) {
    if (base.C === 0) break;
    candidates.push({ kind: 'tint', c: { L, C: Math.min(base.C * 0.35, 0.06), h: base.h, a: 1 }, L });
  }
  let fallback = candidates[0];
  let best = null;
  for (const cand of candidates) {
    const ratio = contrast(base, cand.c);
    if (!fallback || ratio > contrast(base, fallback.c)) fallback = cand;
    if (ratio >= level && !best) best = cand;
  }
  return best ?? fallback;
}

// ─── Шкала и semantic-токены ─────────────────────────────────────────────────

/**
 * Строит шкалу 50–950 для цвета.
 * Хрома гасится к краям; H фиксирован; L эталонные. Если исходная хрома
 * меньше 0.01 (серый) — шкала остаётся нейтральной (C = 0).
 */
function scale(spec) {
  const base = typeof spec === 'string' ? parseColor(spec) : spec;
  const maxC = base.C;
  const h = base.h;
  const out = {};
  for (const step of SCALE_STEPS) {
    const C = maxC < 0.01 ? 0 : maxC * SCALE_C[step];
    const raw = oklchToCssRaw({ L: SCALE_L[step], C, h });
    out[step] = {
      step,
      L: SCALE_L[step],
      C: round(Math.min(C, 0.4)),
      h: round(h, 2),
      css: raw.css,
      hex: rgbToHex(raw.rgb),
    };
  }
  return out;
}

/** Нейтральная шкала с лёгким оттенком бренда (cool/warm/pure). */
function neutralScale(temperature = 'cool', brandHue = null) {
  const presets = {
    cool: { h: 250, C: 0.008 },
    warm: { h: 60, C: 0.008 },
    pure: { h: 0, C: 0 },
  };
  const preset = presets[temperature] ?? presets.cool;
  const h = preset.C === 0 ? 0 : (brandHue === null ? preset.h : preset.h);
  return scale({ L: 0.5, C: preset.C, h, a: 1 });
}

/** Проверка пары «фон / текст» с уровнем AA/AAA. */
function checkPair(bgSpec, fgSpec, { level = 'AA', large = false } = {}) {
  const required = level === 'AAA' ? (large ? 4.5 : 7) : large ? 3 : 4.5;
  const ratio = contrast(bgSpec, fgSpec);
  return { ratio, required, pass: ratio >= required, level, large };
}

/**
 * Собирает полный набор semantic-токенов для светлой и/или тёмной темы.
 *
 * input:
 *   primary, secondary, accent, destructive, success, warning, info — любые CSS-цвета
 *     (secondary/accent/semantic могут быть null -> дефолты)
 *   neutral: 'cool' | 'warm' | 'pure'
 *   darkMode: 'none' | 'optional' | 'default'
 *   a11yLevel: 'AA' | 'AAA'
 *   brandHue — оттенок primary для нейтралей (необязателен)
 *
 * Возвращает { scales, light, dark, warnings, json } где light/dark — карты
 * токенов: имя -> { css, hex, source, contrast? }.
 */
function buildTheme(input) {
  const {
    primary,
    secondary = null,
    accent = null,
    neutral = 'cool',
    darkMode = 'optional',
    a11yLevel = 'AA',
    contrastTarget = null,
    lightOverrides = null,
    // Финальный акцент брендбука: --primary остаётся ровно этим цветом,
    // шкала вокруг него строится для остальных оттенков.
    exactPrimary = false,
  } = input;

  const warnings = [];
  const primarySpec = parseColor(primary);
  const primaryScale = scale(primarySpec);

  const wanted = a11yLevel === 'AAA' ? 7 : contrastTarget ?? 4.5;
  // Шаг 600 — рабочий primary; если не проходит с лучшим foreground — идём в 700.
  let primaryStep = 600;
  let onPrimary = pickOnColor(primaryScale[600], a11yLevel === 'AAA' ? 7 : 4.5);
  let onPrimaryCheck = checkPair(primaryScale[600], onPrimary.c, {
    level: a11yLevel,
  });
  if (!onPrimaryCheck.pass) {
    onPrimary = pickOnColor(primaryScale[700], a11yLevel === 'AAA' ? 7 : 4.5);
    onPrimaryCheck = checkPair(primaryScale[700], onPrimary.c, { level: a11yLevel });
    primaryStep = 700;
    warnings.push(
      `Primary на шаге 600 не проходит ${a11yLevel} (${onPrimaryCheck.ratio}:1 с ${onPrimary.kind}); взят шаг 700 — проверьте оттенок.`,
    );
  }
  if (!onPrimaryCheck.pass) {
    warnings.push(
      `Даже шаг 700 primary не проходит ${a11yLevel}: максимум ${onPrimaryCheck.ratio}:1. Стоит выбрать цвет темнее или принять AA.`,
    );
  }

  const neutral_ = neutralScale(neutral, primarySpec.h);
  const black = { L: 0.145, C: 0, h: 0, a: 1 };
  const white = { L: 0.985, C: 0, h: 0, a: 1 };

  // secondary / accent: производные от бренда, если не заданы.
  const secondarySpec = secondary ? parseColor(secondary) : null;
  const accentSpec = accent ? parseColor(accent) : null;
  const secondaryScale = secondarySpec ? scale(secondarySpec) : null;
  const accentScale = accentSpec ? scale(accentSpec) : null;

  const semanticDefaults = {
    success: '#16A34A',
    warning: '#D97706',
    destructive: '#DC2626',
    info: '#0284C7',
  };
  const semantic = {};
  for (const [name, fallback] of Object.entries(semanticDefaults)) {
    const raw = input[name] ?? fallback;
    const spec = parseColor(raw);
    const sc = scale(spec);
    semantic[name] = {
      source: raw,
      scale: sc,
      // рабочий шаг для светлой темы
      value: sc[600].css,
      on: pickOnColor(sc[600]).c,
      onKind: pickOnColor(sc[600]).kind,
    };
  }

  const neutralText = (step) => neutral_[step].css;
  // Рабочий primary: либо шаг шкалы, либо ровно исходный цвет бренда
  const primaryToken = exactPrimary
    ? { css: primarySpec.source ?? primary, hex: primary }
    : primaryScale[primaryStep];
  const primaryHoverToken = exactPrimary ? primaryToken : primaryScale[primaryStep - 100] ?? primaryToken;
  const token = (css, hex, extra = {}) => ({ css, hex, ...extra });
  // Явные hex-токены из брендбука (светлая тема): сохраняем как есть.
  const ink = (hex, fallbackCss, fallbackHex) => (hex ? token(hex, hex) : token(fallbackCss, fallbackHex));

  // ─── Светлая тема ──────────────────────────────────────────────────────────
  const lo = lightOverrides ?? {};
  const light = {
    background: ink(lo.background, 'oklch(1 0 0)', '#ffffff'),
    foreground: ink(lo.foreground, neutralText(950), neutral_[950].hex),
    card: ink(lo.card, 'oklch(1 0 0)', '#ffffff'),
    'card-foreground': ink(lo.foreground, neutralText(950), neutral_[950].hex),
    popover: ink(lo.card, 'oklch(1 0 0)', '#ffffff'),
    'popover-foreground': ink(lo.foreground, neutralText(950), neutral_[950].hex),
    primary: token(primaryToken.css, primaryToken.hex),
    'primary-foreground': token(
      oklchToCssRaw(onPrimary.c).css,
      oklchToHex(onPrimary.c),
      { contrast: onPrimaryCheck.ratio },
    ),
    secondary: ink(lo.muted, neutralText(100), neutral_[100].hex),
    'secondary-foreground': token(neutralText(800), neutral_[800].hex),
    muted: ink(lo.muted, neutralText(100), neutral_[100].hex),
    'muted-foreground': token(neutralText(600), neutral_[600].hex),
    accent: token(
      accentSpec ? accentScale[100].css : neutralText(100),
      accentSpec ? accentScale[100].hex : neutral_[100].hex,
    ),
    'accent-foreground': token(
      accentSpec ? accentScale[800].css : neutralText(800),
      accentSpec ? accentScale[800].hex : neutral_[800].hex,
    ),
    // ActiveBrandAccent из брендбука: нажатое/выбранное состояние акцента.
    // Если не задан — совпадает с primary (нейтральный фолбэк).
    'accent-active': input.accentActive
      ? ink(input.accentActive, primaryToken.css, primaryToken.hex)
      : token(primaryToken.css, primaryToken.hex),
    destructive: token(semantic.destructive.value, semantic.destructive.scale[600].hex),
    'destructive-foreground': token(
      oklchToCssRaw(semantic.destructive.on).css,
      oklchToHex(semantic.destructive.on),
    ),
    success: token(semantic.success.value, semantic.success.scale[600].hex),
    'success-foreground': token(oklchToCssRaw(semantic.success.on).css, oklchToHex(semantic.success.on)),
    warning: token(semantic.warning.value, semantic.warning.scale[600].hex),
    'warning-foreground': token(oklchToCssRaw(semantic.warning.on).css, oklchToHex(semantic.warning.on)),
    info: token(semantic.info.value, semantic.info.scale[600].hex),
    'info-foreground': token(oklchToCssRaw(semantic.info.on).css, oklchToHex(semantic.info.on)),
    border: token(neutralText(200), neutral_[200].hex),
    input: token(neutralText(200), neutral_[200].hex),
    ring: token(primaryScale[500].css, primaryScale[500].hex),
  };

  // ─── Тёмная тема ───────────────────────────────────────────────────────────
  let dark = null;
  if (darkMode !== 'none') {
    const darkBg = { L: 0.145, C: neutral === 'pure' ? 0 : 0.004, h: 0 };
    const darkCard = { L: 0.205, C: darkBg.C, h: 0 };
    const darkMuted = { L: 0.269, C: darkBg.C, h: 0 };
    // exactPrimary: акцент один и тот же в обеих темах — это решение бренда
    const darkPrimary = exactPrimary ? primaryToken : primaryScale[400];
    const onDarkPrimary = exactPrimary ? pickOnColor(primarySpec) : pickOnColor(darkPrimary);
    const primaryFgSource = primarySpec.L < 0.6 ? primaryScale[900].css : darkPrimary.css;
    dark = {
      background: token(oklchToCssRaw(darkBg).css, oklchToHex(darkBg)),
      foreground: token(oklchToCssRaw(white).css, oklchToHex(white)),
      card: token(oklchToCssRaw(darkCard).css, oklchToHex(darkCard)),
      'card-foreground': token(oklchToCssRaw(white).css, oklchToHex(white)),
      popover: token(oklchToCssRaw(darkCard).css, oklchToHex(darkCard)),
      'popover-foreground': token(oklchToCssRaw(white).css, oklchToHex(white)),
      primary: token(darkPrimary.css, darkPrimary.hex),
      'primary-foreground': token(
        oklchToCssRaw(onDarkPrimary.c).css,
        oklchToHex(onDarkPrimary.c),
        { contrast: contrast(darkPrimary, onDarkPrimary.c) },
      ),
      secondary: token(oklchToCssRaw(darkMuted).css, oklchToHex(darkMuted)),
      'secondary-foreground': token(oklchToCssRaw(white).css, oklchToHex(white)),
      muted: token(oklchToCssRaw(darkMuted).css, oklchToHex(darkMuted)),
      'muted-foreground': token(neutral_[400].css, neutral_[400].hex),
      accent: token(oklchToCssRaw(darkMuted).css, oklchToHex(darkMuted)),
      'accent-foreground': token(oklchToCssRaw(white).css, oklchToHex(white)),
      destructive: token(semantic.destructive.scale[500].css, semantic.destructive.scale[500].hex),
      'destructive-foreground': token(
        oklchToCssRaw(pickOnColor(semantic.destructive.scale[600]).c).css,
        oklchToHex(pickOnColor(semantic.destructive.scale[600]).c),
      ),
      success: token(semantic.success.scale[500].css, semantic.success.scale[500].hex),
      'success-foreground': token(
        oklchToCssRaw(pickOnColor(semantic.success.scale[600]).c).css,
        oklchToHex(pickOnColor(semantic.success.scale[600]).c),
      ),
      warning: token(semantic.warning.scale[500].css, semantic.warning.scale[500].hex),
      'warning-foreground': token(
        oklchToCssRaw(pickOnColor(semantic.warning.scale[600]).c).css,
        oklchToHex(pickOnColor(semantic.warning.scale[600]).c),
      ),
      info: token(semantic.info.scale[500].css, semantic.info.scale[500].hex),
      'info-foreground': token(
        oklchToCssRaw(pickOnColor(semantic.info.scale[600]).c).css,
        oklchToHex(pickOnColor(semantic.info.scale[600]).c),
      ),
      border: token('oklch(1 0 0 / 10%)', '#ffffff1a'),
      input: token('oklch(1 0 0 / 15%)', '#ffffff26'),
      ring: token(darkPrimary.css, darkPrimary.hex),
      _primaryFgSource: primaryFgSource,
    };
  }

  // ─── Проверка предупреждений AA/AAA на ключевых парах ──────────────────────
  const pairs = [
    ['foreground / background', light.foreground, light.background],
    ['primary-foreground / primary', light['primary-foreground'], light.primary],
    ['muted-foreground / background', light['muted-foreground'], light.background],
    ['destructive-foreground / destructive', light['destructive-foreground'], light.destructive],
  ];
  if (dark) {
    pairs.push(
      ['dark: foreground / background', dark.foreground, dark.background],
      ['dark: primary-foreground / primary', dark['primary-foreground'], dark.primary],
      ['dark: muted-foreground / background', dark['muted-foreground'], dark.background],
    );
  }
  const checks = pairs.map(([name, fg, bg]) => {
    const ratio = contrast(parseColor(fg.css), parseColor(bg.css));
    const required = a11yLevel === 'AAA' ? 7 : 4.5;
    const pass = ratio >= required;
    if (!pass) {
      warnings.push(`${name}: ${ratio}:1 < ${required}:1 (${a11yLevel}).`);
    }
    return { pair: name, ratio, required, pass };
  });

  const scales = {
    primary: primaryScale,
    secondary: secondaryScale,
    accent: accentScale,
    neutral: neutral_,
    semantic: Object.fromEntries(
      Object.entries(semantic).map(([k, v]) => [k, v.scale]),
    ),
  };

  return { scales, light, dark, warnings, checks, primaryStep, onPrimary: { kind: onPrimary.kind, contrast: onPrimaryCheck.ratio } };
}

/** Карта токенов -> строка `--name: value;` */
function tokensToCssLines(map) {
  return Object.entries(map)
    .filter(([name]) => !name.startsWith('_'))
    .map(([name, t]) => `  --${name}: ${t.css};`)
    .join('\n');
}

module.exports = {
  SCALE_STEPS,
  parseColor,
  hexToRgb,
  rgbToHex,
  rgbToHsl,
  hslToRgb,
  rgbToOklch,
  oklchToRgb,
  oklchToCssRaw,
  oklchToHex,
  oklchToRgbString,
  contrast,
  relativeLuminance,
  pickOnColor,
  scale,
  neutralScale,
  checkPair,
  buildTheme,
  tokensToCssLines,
  NAMED_COLORS,
};
