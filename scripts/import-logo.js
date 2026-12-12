#!/usr/bin/env node
/**
 * import-logo — приём готовых SVG-логотипов от дизайнера.
 *
 * Логотип НЕ перерисовывается: SVG копируется байт в байт в пакет и на
 * витрину. Цвета, геометрия и обводки в исходниках верны — трогать их нельзя.
 *
 *   npm run logo:import
 *
 * Источник: brand/logo/*.svg. Имя файла даёт имя варианта:
 *   WavidenceOriginal.svg → original
 *   Wavidence Black.svg   → black
 *   Wavidence White.svg   → white
 *
 * Результат:
 *   brand/logo.json                              промежуточные данные (не в Git)
 *   packages/ui/src/design-system/logo-data.ts   JSX для BrandMark
 *   site/assets/logo-<вариант>.svg               точная копия
 *   packages/ui-demo/public/logo-<вариант>.svg   точная копия
 *   site/assets/favicon.svg                      копия основного варианта
 */

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
/** Исходники дизайнера. Копируются отсюда без единой правки. */
const SRC_DIR = path.join(ROOT, 'brand/logo');
/** Промежуточные данные (в Git не попадает). */
const OUT = path.join(ROOT, 'brand/logo.json');
/** Модуль внутри пакета: импорт не должен уходить за пределы dist. */
const DATA_MODULE = path.join(ROOT, 'packages/ui/src/design-system/logo-data.ts');
/** Куда кладутся побайтовые копии (README, витрина). */
const COPY_DIRS = [path.join(ROOT, 'site/assets'), path.join(ROOT, 'packages/ui-demo/public')];
/** Основной вариант: с него же делается favicon. */
const PRIMARY = 'original';

// ── Разбор SVG ──────────────────────────────────────────────────────────────

class LogoError extends Error {}

/** Отказы (файл не принимается целиком) и предупреждения (принимается). */
function checkSvg(source, name) {
  const errors = [];
  const warnings = [];

  if (!/<svg\b/i.test(source)) errors.push('корневой элемент <svg> не найден');
  if (/<script\b/i.test(source)) errors.push('внутри есть <script> — уберите его');
  if (/\bon\w+\s*=/i.test(source)) errors.push('inline-обработчики событий (onclick=…) недопустимы');
  const external = source.match(/(?:xlink:)?href\s*=\s*["'](?:https?:)?\/\//gi);
  if (external) errors.push(`внешняя ссылка (${external[0]}) — встройте ресурс или удалите`);

  if (/<style\b/i.test(source)) warnings.push('<style>: стили станут глобальными, лучше развернуть в атрибуты');
  if (/<text\b/i.test(source)) warnings.push('<text>: нужен ваш шрифт — перед экспортом сделайте Outline Stroke');
  if (/<image\b/i.test(source)) warnings.push('<image>: растровая вставка внутри векторного логотипа');
  if (!/viewBox\s*=/i.test(source)) warnings.push('нет viewBox — масштабирование будет неточным');
  if (/<filter\b/i.test(source) || /mask\s*=\s*["']url/i.test(source)) {
    warnings.push('фильтры/маски: могут отличаться при печати и в старых движках');
  }

  if (errors.length) throw new LogoError(`[${name}] ${errors.join('; ')}`);
  return warnings;
}

/** Имя файла → имя варианта: "Wavidence Black" → "black". */
function variantName(file) {
  const base = path.basename(file, path.extname(file));
  return (
    base
      .replace(/^wavidence[\s_-]*/i, '')
      .trim()
      .toLowerCase()
      .replace(/[\s_]+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'original'
  );
}

const ATTR_ALIASES = {
  class: 'className',
  for: 'htmlFor',
  'xlink:href': 'xlinkHref',
  'xmlns:xlink': 'xmlnsXlink',
  'xml:space': 'xmlSpace',
};

/** stroke-width → strokeWidth; служебные атрибуты редакторов отбрасываются. */
function toJsxAttribute(name) {
  if (ATTR_ALIASES[name]) return ATTR_ALIASES[name];
  if (/^xmlns$/.test(name)) return name;
  if (/^(inkscape|sodipodi|figma|vector-effect-):/i.test(name)) return null;
  return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

/** style="fill:#fff" → {{ fill: "#fff" }} */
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

/**
 * SVG → JSX-фрагмент без внешнего <svg>.
 * Значения атрибутов переносятся как есть: цвета не нормализуются.
 */
function svgToJsx(source, name) {
  const openMatch = source.match(/<svg\b([^>]*)>/i);
  if (!openMatch) throw new LogoError(`[${name}] не удалось разобрать <svg>`);
  const innerStart = openMatch.index + openMatch[0].length;
  const innerEnd = source.lastIndexOf('</svg>');
  if (innerEnd === -1) throw new LogoError(`[${name}] SVG не закрыт`);

  let inner = source.slice(innerStart, innerEnd);
  inner = inner.replace(/<!--[\s\S]*?-->/g, '');
  inner = inner.replace(/<\?xml[\s\S]*?\?>/g, '');
  inner = inner.replace(/<title\b[\s\S]*?<\/title>/gi, '');
  inner = inner.replace(/<desc\b[\s\S]*?<\/desc>/gi, '');

  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)')/g;

  inner = inner.replace(
    /<([a-zA-Z][-a-zA-Z0-9:.]*)((?:[^<>"']|"[^"]*"|'[^']*')*?)(\/?)>/g,
    (whole, tag, attrs, selfClose) => {
      const parts = [];
      let m;
      attrRe.lastIndex = 0;
      while ((m = attrRe.exec(attrs))) {
        const jsxName = toJsxAttribute(m[1]);
        if (!jsxName) continue;
        const value = m[3] !== undefined ? m[3] : m[4];
        if (jsxName === 'style') {
          parts.push(`style=${styleToObject(value)}`);
          continue;
        }
        // Значение переносится как есть — никакой нормализации цветов.
        parts.push(`${jsxName}=${JSON.stringify(value)}`);
      }
      return `<${tag}${parts.length ? ' ' + parts.join(' ') : ''}${selfClose ? ' /' : ''}>`;
    },
  );

  const attrs = openMatch[1];
  const viewBox = (attrs.match(/viewBox\s*=\s*["']([^"']+)["']/i) || [])[1] || null;
  const width = (attrs.match(/\bwidth\s*=\s*["']([^"']+)["']/i) || [])[1] || null;
  const height = (attrs.match(/\bheight\s*=\s*["']([^"']+)["']/i) || [])[1] || null;

  return { inner: inner.trim(), viewBox, width, height };
}

/** Цвета для отчёта — только чтобы видеть, что в файле. Не меняются. */
function collectedColors(inner) {
  const set = new Set();
  for (const m of inner.matchAll(/(?:fill|stroke|stop-color)\s*=\s*["']([^"']+)["']/gi)) {
    const v = m[1].trim();
    if (v && v !== 'none' && v !== 'currentColor') set.add(v);
  }
  return [...set];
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
    source,
    data: {
      viewBox:
        parsed.viewBox ||
        (parsed.width && parsed.height
          ? `0 0 ${parseFloat(parsed.width)} ${parseFloat(parsed.height)}`
          : '0 0 100 100'),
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
  const dir = process.argv[2] ? path.resolve(process.argv[2]) : SRC_DIR;

  if (!fs.existsSync(dir)) {
    console.error(`\nПапка не найдена: ${path.relative(ROOT, dir)}`);
    console.error('Положите туда SVG дизайнера и запустите снова.');
    process.exit(2);
  }

  const files = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.toLowerCase().endsWith('.svg')) files.push(full);
    }
  };
  walk(dir);
  files.sort();

  if (!files.length) {
    console.error(`\nВ ${path.relative(ROOT, dir)} нет SVG. Имя файла = имя варианта.`);
    process.exit(2);
  }

  const variants = {};
  const sources = {};
  const report = [];
  let failed = 0;

  for (const f of files) {
    try {
      const { name, data, warnings, source } = convert(f);
      variants[name] = data;
      sources[name] = source;
      report.push({
        name,
        file: path.relative(dir, f),
        ok: true,
        colors: data.colors,
        viewBox: data.viewBox,
        kb: (data.bytes / 1024).toFixed(1),
        warnings,
      });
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
    console.log(
      `  ✓ ${r.name.padEnd(10)} ← ${String(r.file).padEnd(26)} ${r.kb.padStart(6)} kB   цвета: ${r.colors.join(' ') || '—'}`,
    );
    for (const w of r.warnings) console.log(`      ! ${w}`);
  }

  if (failed) {
    console.log(`\n${failed} файлов не приняты — ничего не записано.`);
    process.exit(1);
  }

  // --dry: только проверка, файлы не трогаем. Нужен тестам и CI, чтобы
  // прогон на временной папке не перезаписывал logo-data/копии в репозитории.
  if (process.argv.includes('--dry')) {
    console.log('\n--dry: ничего не записано.');
    return;
  }

  // 1. Промежуточные данные
  const origin = {};
  for (const r of report) if (r.ok) origin[r.name] = r.file;
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(
    OUT,
    `${JSON.stringify({ generatedFrom: path.relative(ROOT, dir), origin, variants }, null, 2)}\n`,
    'utf8',
  );
  console.log(`\nДанные: ${path.relative(ROOT, OUT)} (${Object.keys(variants).join(', ')})`);

  // 2. TS-модуль внутри пакета
  fs.mkdirSync(path.dirname(DATA_MODULE), { recursive: true });
  const asTs = `// СГЕНЕРИРОВАНО scripts/import-logo.js — не править руками.
// Исходники дизайнера: ${path.relative(ROOT, dir)}. Обновить: npm run logo:import.
// Цвета и геометрия перенесены из SVG без изменений.
import type { LogoSourceMap } from "./logo-types"

export const LOGO_SOURCE: LogoSourceMap = ${JSON.stringify(variants, null, 2)}

export const LOGO_ORIGIN: Record<string, string> = ${JSON.stringify(origin, null, 2)}
`;
  fs.writeFileSync(DATA_MODULE, asTs, 'utf8');
  console.log(`Модуль: ${path.relative(ROOT, DATA_MODULE)}`);

  // 3. Побайтовые копии для README и витрины
  let copied = 0;
  for (const target of COPY_DIRS) {
    fs.mkdirSync(target, { recursive: true });
    for (const [name, svg] of Object.entries(sources)) {
      fs.writeFileSync(path.join(target, `logo-${name}.svg`), svg, 'utf8');
      copied += 1;
    }
    // favicon — копия основного варианта
    const primary = sources[PRIMARY] ?? Object.values(sources)[0];
    if (primary) {
      fs.writeFileSync(path.join(target, 'favicon.svg'), primary, 'utf8');
      copied += 1;
    }
  }
  console.log(`Копии: ${copied} файлов в ${COPY_DIRS.map((d) => path.relative(ROOT, d)).join(', ')}`);

  // 4. Проверка: копии идентичны исходникам побайтово
  let mismatch = 0;
  for (const target of COPY_DIRS) {
    for (const [name, svg] of Object.entries(sources)) {
      const copy = fs.readFileSync(path.join(target, `logo-${name}.svg`), 'utf8');
      if (copy !== svg) mismatch += 1;
    }
  }
  if (mismatch) {
    console.error(`\n✗ ${mismatch} копий отличаются от исходников — цвета были изменены.`);
    process.exit(1);
  }
  console.log('Проверка: копии побайтово совпадают с исходниками.');

  console.log('\nДальше: npm run ui:build — BrandMark возьмёт эти варианты.');
}

if (require.main === module) main();

module.exports = { svgToJsx, toJsxAttribute, styleToObject, checkSvg, collectedColors, variantName };
