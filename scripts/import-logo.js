#!/usr/bin/env node
/**
 * import-logo — приём готовых SVG-логотипов от дизайнера.
 *
 * Задача: не перерисовывать логотип, а встроить файл как есть. Скрипт
 * проверяет SVG, переводит его в JSX (атрибуты SVG — через дефис, в JSX
 * camelCase) и складывает результат в brand/logo.json, откуда его берёт
 * генератор.
 *
 *   node scripts/import-logo.js .arena/logo-upload
 *
 * Имя файла = имя варианта: brand.svg → variant="brand".
 * Пропуски (нет dark.svg) — не ошибка, вариант просто не появится.
 */

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'brand/logo.json');
// Модуль внутри пакета: импорт не должен уходить за пределы dist — brand/
// в тарболл не входит, и у потребителя такой импорт сломался бы.
const DATA_MODULE = path.join(ROOT, 'packages/ui/src/design-system/logo-data.ts');

// ── Разбор SVG ──────────────────────────────────────────────────────────────

/** Что делать с проблемой: error останавливает импорт, warn — печатается. */
class LogoError extends Error {}

function checkSvg(source, name) {
  const errors = [];
  const warnings = [];

  if (!/^\s*<svg\b/i.test(source) && !source.includes('<svg')) {
    errors.push('корневой элемент <svg> не найден');
  }
  // Активный код внутри картинки — недопустим в компоненте
  if (/<script\b/i.test(source)) errors.push('внутри есть <script> — уберите его');
  if (/\bon\w+\s*=/i.test(source)) errors.push('inline-обработчики событий (onclick=…) недопустимы');
  // Внешние ссылки ломают автономность пакета
  const external = source.match(/(?:xlink:)?href\s*=\s*["'](?:https?:)?\/\//gi);
  if (external) errors.push(`внешняя ссылка (${external[0]}) — встройте ресурс или удалите`);

  if (/<style\b/i.test(source)) {
    warnings.push('<style> внутри SVG: стили станут глобальными. Лучше развернуть в атрибуты или обвести в контуры');
  }
  if (/<text\b/i.test(source)) {
    warnings.push('есть <text>: зависит от шрифта у потребителя. Для логотипа надёжнее контуры (outline в Figma)');
  }
  if (/<image\b/i.test(source)) {
    warnings.push('есть <image>: растровая вставка внутри векторного логотипа');
  }
  if (!/viewBox\s*=/i.test(source)) {
    warnings.push('нет viewBox — масштабирование будет неточным');
  }
  if (/<filter\b/i.test(source) || /mask\s*=\s*["']url/i.test(source)) {
    warnings.push('фильтры/маски: работают в SVG, но могут различаться при печати и в старых движках');
  }

  if (errors.length) throw new LogoError(`[${name}] ${errors.join('; ')}`);
  return warnings;
}

/** Строка стилей → объект для JSX: "fill:#fff;stroke-width:2" → { fill: "#fff", ... } */
function styleToObject(style) {
  const pairs = style
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((decl) => {
      const i = decl.indexOf(':');
      if (i === -1) return null;
      const key = decl.slice(0, i).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      return `${JSON.stringify(key)}: ${JSON.stringify(decl.slice(i + 1).trim())}`;
    })
    .filter(Boolean);
  return `{{ ${pairs.join(', ')} }}`;
}

const ATTR_ALIASES = {
  class: 'className',
  for: 'htmlFor',
  'xlink:href': 'xlinkHref',
  'xmlns:xlink': 'xmlnsXlink',
  'xml:space': 'xmlSpace',
};

/** SVG-атрибут → JSX-атрибут: stroke-width → strokeWidth, clip-path → clipPath. */
function toJsxAttribute(name) {
  const lower = name.toLowerCase();
  if (ATTR_ALIASES[name]) return ATTR_ALIASES[name];
  if (/^xmlns$/.test(name)) return name;
  // Служебные атрибуты редакторов (inkscape:label, sodipodi:nodetypes) не нужны в компоненте
  if (/^(inkscape|sodipodi|figma|vector-effect-):/i.test(name)) return null;
  return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

/**
 * SVG → JSX-фрагмент без внешнего <svg> (его рисует компонент).
 * Работает на регулярном уровне: SVG — это XML, а не HTML, вложенность
 * сохраняем как есть, меняем только имена атрибутов и закрывающие слэши.
 */
function svgToJsx(source, name) {
  // Внутренности <svg …> … </svg>
  const openMatch = source.match(/<svg\b([^>]*)>/i);
  if (!openMatch) throw new LogoError(`[${name}] не удалось разобрать открывающий тег <svg>`);
  const openAttrs = openMatch[1];
  const innerStart = openMatch.index + openMatch[0].length;
  const innerEnd = source.lastIndexOf('</svg>');
  if (innerEnd === -1) throw new LogoError(`[${name}] SVG не закрыт (нет </svg>)`);

  let inner = source.slice(innerStart, innerEnd);

  // Комментарии внутри не нужны
  inner = inner.replace(/<!--[\s\S]*?-->/g, '');
  // <?xml …?> и <!DOCTYPE …> уже вне <svg>, но на случай вложенности
  inner = inner.replace(/<\?xml[\s\S]*?\?>/g, '');
  // <title>/<desc> — это не рисунок; компонент даёт свой aria-label
  inner = inner.replace(/<title\b[\s\S]*?<\/title>/gi, '');
  inner = inner.replace(/<desc\b[\s\S]*?<\/desc>/gi, '');

  // Разбор атрибутов: name="value" | name='value'
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)')/g;

  inner = inner.replace(/<([a-zA-Z][-a-zA-Z0-9:.]*)((?:[^<>"']|"[^"]*"|'[^']*')*?)(\/?)>/g, (whole, tag, attrs, selfClose) => {
    const parts = [];
    let m;
    attrRe.lastIndex = 0;
    while ((m = attrRe.exec(attrs))) {
      const rawName = m[1];
      const value = m[3] !== undefined ? m[3] : m[4];
      const jsxName = toJsxAttribute(rawName);
      if (!jsxName) continue;

      if (jsxName === 'style') {
        parts.push(`style=${styleToObject(value)}`);
        continue;
      }
      // JSX требует фигурные скобки для чисел, но строки в кавычках — норма.
      parts.push(`${jsxName}=${JSON.stringify(value)}`);
    }
    const jsxTag = tag.replace(/^svg:/, 'svg:');
    return `<${jsxTag}${parts.length ? ' ' + parts.join(' ') : ''}${selfClose ? ' /' : ''}>`;
  });

  const viewBox = (openAttrs.match(/viewBox\s*=\s*["']([^"']+)["']/i) || [])[1] || null;
  const width = (openAttrs.match(/\bwidth\s*=\s*["']([^"']+)["']/i) || [])[1] || null;
  const height = (openAttrs.match(/\bheight\s*=\s*["']([^"']+)["']/i) || [])[1] || null;

  return { inner: inner.trim(), viewBox, width, height };
}

/** Найденные цвета — чтобы понять, где заливка бренда, а где фон. */
function collectedColors(inner) {
  const set = new Set();
  for (const m of inner.matchAll(/(?:fill|stroke|stop-color)\s*=\s*["']([^"']+)["']/gi)) {
    const v = m[1].trim();
    if (v && v !== 'none' && v !== 'currentColor') set.add(v);
  }
  return [...set];
}

/**
 * Имя файла → имя варианта.
 *   WavidenceOriginal.svg → original
 *   Wavidence Black.svg   → black
 *   wavidence-white       → white
 * Дизайнерские имена не должны протекать в API компонента.
 */
function variantName(file) {
  return path
    .basename(file, path.extname(file))
    .replace(/^wavidence[\s_-]*/i, '')
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'original';
}

function convert(file) {
  const name = variantName(file);
  const source = fs.readFileSync(file, 'utf8');
  const warnings = checkSvg(source, name);
  const parsed = svgToJsx(source, name);
  if (!parsed.inner) throw new LogoError(`[${name}] внутри <svg> пусто`);
  return {
    name,
    warnings,
    data: {
      viewBox: parsed.viewBox || (parsed.width && parsed.height ? `0 0 ${parseFloat(parsed.width)} ${parseFloat(parsed.height)}` : '0 0 100 100'),
      width: parsed.width,
      height: parsed.height,
      colors: collectedColors(parsed.inner),
      jsx: parsed.inner,
      bytes: Buffer.byteLength(source),
    },
  };
}

// ── CLI ─────────────────────────────────────────────────────────────────────

function main() {
  const dir = process.argv[2];
  if (!dir) {
    console.error('Использование: node scripts/import-logo.js <папка с *.svg>');
    process.exit(2);
  }
  const abs = path.resolve(dir);
  if (!fs.existsSync(abs)) {
    console.error(`Папка не найдена: ${abs}`);
    process.exit(2);
  }

  // Рекурсивно: дизайнер может положить всё в подпапку (например, logo/Wavidence…)
  const files = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.toLowerCase().endsWith('.svg')) files.push(full);
    }
  };
  walk(abs);
  files.sort();

  if (!files.length) {
    console.error(`В ${abs} нет SVG. Имя файла = имя варианта (brand.svg → variant="brand").`);
    process.exit(2);
  }

  const variants = {};
  const report = [];
  let failed = 0;

  for (const f of files) {
    try {
      const { name, data, warnings } = convert(f);
      variants[name] = data;
      const file = f.startsWith(abs) ? path.relative(abs, f) : path.basename(f);
      report.push({ name, file, ok: true, colors: data.colors, viewBox: data.viewBox, kb: (data.bytes / 1024).toFixed(1), warnings });
    } catch (e) {
      failed += 1;
      report.push({ name: path.basename(f, '.svg'), ok: false, error: e.message });
    }
  }

  console.log('\nИмпорт логотипов\n');
  for (const r of report) {
    if (!r.ok) {
      console.log(`  ✗ ${r.name.padEnd(10)} ${r.error}`);
      continue;
    }
    console.log(`  ✓ ${r.name.padEnd(10)} ← ${String(r.file).padEnd(28)} ${r.kb.padStart(6)} kB   цвета: ${r.colors.join(' ') || '—'}`);
    for (const w of r.warnings) console.log(`      ! ${w}`);
  }

  if (failed) {
    console.log(`\n${failed} файлов не приняты — ничего не записано.`);
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  // Имена исходных файлов сохраняем: при обновлении логотипа видно, что откуда.
  const origin = {};
  for (const r of report) if (r.ok) origin[r.name] = r.file;
  fs.writeFileSync(OUT, `${JSON.stringify({ generatedFrom: path.relative(ROOT, abs), origin, variants }, null, 2)}\n`, 'utf8');
  console.log(`\nЗаписано: ${path.relative(ROOT, OUT)} (${Object.keys(variants).join(', ')})`);

  // Тот же набор — как TS-модуль внутри пакета. Иначе импорт уходит за
  // пределы dist и у потребителя ломается (brand/logo.json в тарболл не входит).
  fs.mkdirSync(path.dirname(DATA_MODULE), { recursive: true });
  const asTs = `// СГЕНЕРИРОВАНО scripts/import-logo.js — не править руками.
// Исходники дизайнера: ${path.basename(abs)}. Обновить: npm run logo:import.
import type { LogoSourceMap } from "./logo-types"

export const LOGO_SOURCE: LogoSourceMap = ${JSON.stringify(variants, null, 2)}

export const LOGO_ORIGIN: Record<string, string> = ${JSON.stringify(origin, null, 2)}
`;
  fs.writeFileSync(DATA_MODULE, asTs, 'utf8');
  console.log(`Записано: ${path.relative(ROOT, DATA_MODULE)} (модуль внутри пакета)`);
  console.log('Дальше: npm run ui:build — компонент возьмёт эти варианты.');
}

if (require.main === module) main();

module.exports = { svgToJsx, toJsxAttribute, styleToObject, checkSvg, collectedColors };
