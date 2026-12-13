#!/usr/bin/env node
/**
 * scripts/build-ui-package.js
 *
 * Собирает пакет `@trikern/ui` из шаблонов brandbook.
 *
 * Зачем: `lib/generate.js` — генератор для проекта пользователя, а пакет
 * должен импортироваться (`import { Button } from "@trikern/ui"`). Между
 * ними прослойка: тот же движок рендерит файлы в packages/ui/src, но с
 * локальными путями вместо алиаса `@/`.
 *
 * Запуск: node scripts/build-ui-package.js
 * Проверка без записи: node scripts/build-ui-package.js --check
 */
const fs = require('node:fs');
const path = require('node:path');

// Скрипт живёт в packages/brandbook и синхронизирует библиотеку:
//   packages/brandbook/{lib,templates,brand}  →  packages/ui/src
// Поэтому «дом» генератора — собственный каталог, а библиотека — на уровень выше.
const GEN = __dirname;
const ROOT = path.resolve(__dirname, '..', '..');
const PKG = path.join(ROOT, 'packages', 'ui');
const OUT = path.join(PKG, 'src');

const { normalizeBrief } = require(path.join(GEN, 'lib', 'brief'));
const { buildFileMap } = require(path.join(GEN, 'lib', 'generate'));

const checkOnly = process.argv.includes('--check');
const finalizeOnly = process.argv.includes('--finalize');

// ────────────────────────────────────────────────────────────────────────────
// Генерация
// ────────────────────────────────────────────────────────────────────────────

const brief = normalizeBrief(JSON.parse(fs.readFileSync(path.join(GEN, 'brand', 'trikern.json'), 'utf8')));
const { files, ctx } = buildFileMap(brief);

if (ctx.unsupportedComponents.length) {
  console.error(`✗ В брифе компоненты без шаблонов: ${ctx.unsupportedComponents.join(', ')}`);
  process.exit(1);
}

/**
 * Пакет не должен зависеть от алиаса `@/`: он задаётся в tsconfig
 * потребителя и может отсутствовать. Поэтому переводим на относительные пути.
 *   components/ui/x.tsx  -> "@/lib/utils"        => "../../lib/utils"
 *   components/ui/x.tsx  -> "@/components/ui/y"  => "./y"
 *   lib/utils.ts         (сам себя не импортирует)
 */
function rewriteImports(content, rel) {
  const fromUi = rel.startsWith('components/ui/');
  // 1. Частые случаи: lib/utils и соседние компоненты.
  const rewritten = content.replace(/from "@\/(lib|components\/ui)\/([\w-]+)"/g, (whole, area, name) => {
    if (area === 'lib') {
      return fromUi ? 'from "../../lib/utils"' : 'from "../lib/utils"';
    }
    // components/ui/<name>
    return fromUi ? `from "./${name}"` : `from "../components/ui/${name}"`;
  });
  // 2. Остальные внутренние модули (design-system/*, hooks/* и т.п.) —
  //    общим правилом. Иначе `@/` утекает в dist и падает у потребителя:
  //    у него такого алиаса нет.
  return rewritten.replace(/from "@\/([\w./-]+)"/g, (whole, rest) => {
    // components/ui/x.tsx → src/: два уровня вверх (ui → components → src)
    const relPath = fromUi ? `../../${rest}` : `../${rest}`;
    return `from "${relPath}"`;
  });
}

/** Убираем из globals то, что относится к приложению, а не к библиотеке. */
function splitCss(css) {
  // @import tailwindcss и @layer base — забота потребителя.
  // Пакет отдаёт токены, @theme (утилиты Tailwind), кейфреймы и варианты.
  const lines = css.split('\n');
  const drop = new Set();
  lines.forEach((line, i) => {
    if (/^@import "tailwindcss";/.test(line)) drop.add(i);
    if (/^@import "tw-animate-css";/.test(line)) drop.add(i);
  });
  // @layer base { … } целиком: body/html — это приложение
  const start = lines.findIndex((l) => l.startsWith('@layer base {'));
  if (start !== -1) {
    let depth = 0;
    for (let i = start; i < lines.length; i += 1) {
      depth += (lines[i].match(/{/g) ?? []).length;
      depth -= (lines[i].match(/}/g) ?? []).length;
      drop.add(i);
      if (depth === 0) break;
    }
  }
  return lines
    .filter((_, i) => !drop.has(i))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const outFiles = [];

for (const file of files) {
  if (!file.rel.startsWith('src/')) continue;
  if (file.rel.includes('/stories/')) continue; // истории — отдельно, не в сборке
  if (file.rel === 'src/design-system/showcase.tsx') continue;

  // Пути относительно packages/ui/src — префикс "src/" из генератора снимаем
  let rel = file.rel.replace(/^src\//, '');
  let content = file.content;

  if (rel === 'styles/globals.css') {
    rel = 'styles.css';
    // В шапке генератора — время сборки. Для пакета это шум: файл «меняется»
    // на каждом прогоне, и `--check` всегда показывает устаревшим. Заменяем
    // на стабильную строку с реальным источником.
    // В пакете «паспорт» файла — не дата прогона, а источник шаблонов:
    // иначе styles.css «меняется» на каждой синхронизации.
    content = content.replace(
      /Сгенерировано brandbook из \.brandbook\/brief\.json \([^)]*\)\.?/,
      'Источник: packages/brandbook (шаблоны + бриф). Синхронизация: npm run sync.',
    );
    content = splitCss(content);
    // Tailwind v4 по умолчанию НЕ сканирует node_modules — классы из вариантов
    // Button/Badge/Card (bg-primary, h-10, …) остались бы без CSS. @source
    // указывает сканеру на собранный код пакета; путь относителен этому файлу
    // (dist/styles.css → dist/esm + dist/cjs).
    const sourceDirective =
      '@source "./esm/**/*.js";\n@source "./cjs/**/*.js";\n\n';
    // Потребитель подключает Tailwind и tw-animate-css у себя; пакет даёт переменные
    content = `/* @trikern/ui — токены и утилиты Trikern.\n   Подключение: import "@trikern/ui/styles.css"\n   Требует Tailwind v4 у потребителя (поставьте @import "tailwindcss" в свой CSS до этого файла). */\n\n${sourceDirective}${content}\n`;
  }

  if (rel === 'lib/utils.ts') {
    // cn() — публичный хелпер, оставляем
  }

  if (rel === 'components/ui/index.ts') {
    // Экспорт из корня пакета делает packages/ui/src/index.ts — этот файл не нужен
    continue;
  }

  content = rewriteImports(content, rel);

  // Плейсхолдер шаблона — это {{идентификатор}}, а не объект JSX {{ … }}.
  // Внутри допустимы только буквы, цифры, точка, дефис, подчёркивание.
  const leftovers = [...content.matchAll(/\{\{([\w.$@-]+)\}\}/g)].map((m) => m[0]);
  if (leftovers.length) {
    console.error(`✗ Плейсхолдеры в ${rel}: ${leftovers.slice(0, 3).join(', ')}`);
    process.exit(1);
  }

  outFiles.push({ rel, content });
}

// Реэкспорт компонентов: src/index.ts
const uiIndex = files.find((f) => f.rel === 'src/components/ui/index.ts').content;
const exported = [...uiIndex.matchAll(/export \* from "\.\/([\w-]+)"/g)].map((m) => m[1]);
const rootIndex = [
  '// @trikern/ui — компоненты Trikern. Сгенерировано scripts/build-ui-package.js',
  '',
  ...exported.map((name) => `export * from "./components/ui/${name}"`),
  'export { cn } from "./lib/utils"',
  'export * from "./design-system/tokens"',
  '',
].join('\n');

outFiles.push({ rel: 'index.ts', content: rootIndex });

// ────────────────────────────────────────────────────────────────────────────
// Запись
// ────────────────────────────────────────────────────────────────────────────

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? listFiles(p) : [p];
  });
}

if (finalizeOnly) {
  const distDir = path.join(PKG, 'dist');
  const esmDir = path.join(distDir, 'esm');
  const stylesSrc = path.join(OUT, 'styles.css');
  if (fs.existsSync(stylesSrc) && fs.existsSync(distDir)) {
    fs.copyFileSync(stylesSrc, path.join(distDir, 'styles.css'));
  }
  if (fs.existsSync(esmDir)) {
    const fixed = addJsExtensions(esmDir);
    console.log(`ESM: .js дописан в ${fixed} файлах dist/esm`);
  }
  writeCjsPackageJson(distDir);
  // CJS-типы (dist/cjs/*.d.ts) пишет tsc из tsconfig.cjs; их ссылки ведут к
  // ./x (файл x.d.ts рядом), а TypeScript ищет ./x.d.ts → ошибка резолва.
  const cjsDir = path.join(distDir, 'cjs');
  if (fs.existsSync(cjsDir)) {
    const typed = addJsExtensions(cjsDir);
    if (typed) console.log(`CJS: типы поправлены в ${typed} файлах dist/cjs`);
  }
  const maps = stripSourceMaps(path.join(distDir, 'esm')) + stripSourceMaps(path.join(distDir, 'cjs'));
  if (maps) console.log(`Карты исходников убраны из dist: ${maps} файлов (пути вели в ../../src)`);
  console.log('dist готов: esm + cjs + styles.css');
  process.exit(0);
}

const relPaths = new Set(outFiles.map((f) => f.rel));
let added = 0;
let updated = 0;
let unchanged = 0;

if (!checkOnly) {
  // Чистим только то, что генерируем сами: src/components, src/lib, src/design-system.
  // Исключение — logo-data.ts / logo-types.ts: их пишет `npm run logo:import`,
  // генератор про них не знает и не должен стирать.
  const KEEP = new Set(['logo-data.ts', 'logo-types.ts']);
  for (const dir of ['components', 'lib', 'design-system']) {
    const abs = path.join(OUT, dir);
    if (!fs.existsSync(abs)) continue;
    for (const entry of fs.readdirSync(abs)) {
      if (dir === 'design-system' && KEEP.has(entry)) continue;
      fs.rmSync(path.join(abs, entry), { recursive: true, force: true });
    }
  }
  // dist собирают tsc-конфиги, но старый вывод может содержать удалённые файлы
  for (const dir of [path.join(PKG, 'dist', 'esm'), path.join(PKG, 'dist', 'cjs')]) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

for (const file of outFiles) {
  const abs = path.join(OUT, file.rel);
  const prev = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null;
  if (prev === file.content) {
    unchanged += 1;
    continue;
  }
  if (checkOnly) {
    console.error(`✗ Устарел: ${file.rel}`);
    continue;
  }
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, file.content, 'utf8');
  if (prev === null) added += 1;
  else updated += 1;
}

// Удаляем файлы, которых больше нет в генерации (только внутри src, кроме корневых)
let removed = 0;
if (!checkOnly) {
  for (const abs of listFiles(OUT)) {
    const rel = path.relative(OUT, abs).split(path.sep).join('/');
    if (rel === 'index.ts' || rel === 'styles.css') continue;
    // logo-data/logo-types пишет `npm run logo:import` — генератор их не знает,
    // поэтому «нет в генерации» ≠ «устарел».
    if (/^design-system\/logo-(data|types)\.ts$/.test(rel)) continue;
    if (!relPaths.has(rel)) {
      fs.rmSync(abs, { force: true });
      removed += 1;
    }
  }
}

// ── CJS: package.json с type=commonjs внутри dist/cjs ───────────────────────
// Корневой пакет — type=module, поэтому .js в dist/cjs иначе трактуются как ESM.
function writeCjsPackageJson(distDir) {
  const cjsDir = path.join(distDir, 'cjs');
  if (!fs.existsSync(cjsDir)) return;
  fs.writeFileSync(path.join(cjsDir, 'package.json'), '{ "type": "commonjs" }\n', 'utf8');
}

// ── ESM: дописываем .js в относительные импорты dist ────────────────────────
// TypeScript не добавляет расширения, а Node ESM без них не резолвит:
//   import { cn } from "../../lib/utils"  ✗ ERR_MODULE_NOT_FOUND
//   import { cn } from "../../lib/utils.js" ✓
// Бандлеры (Vite/webpack) прощают, чистый ESM — нет.
function stripSourceMaps(dir) {
  // Карты ссылаются на ../../../../src/… — этих путей в опубликованном пакете
  // нет, а весят карты вдвое больше кода. Исходники остаются в репозитории.
  let removed = 0;
  for (const abs of listFiles(dir)) {
    if (!abs.endsWith('.map')) continue;
    fs.rmSync(abs, { force: true });
    removed += 1;
  }
  return removed;
}

function addJsExtensions(dir) {
  let changed = 0;
  for (const abs of listFiles(dir)) {
    // .js — сам рантайм; .d.ts — типы. В .d.ts ссылка на "./x" резолвится в .ts,
    // а не в лежащий рядом x.d.ts, поэтому TypeScript считает импорт сломанным.
    if (!abs.endsWith('.js') && !abs.endsWith('.d.ts')) continue;
    const isDts = abs.endsWith('.d.ts');
    const src = fs.readFileSync(abs, 'utf8');
    // относительный путь, который указывает на существующий файл и ещё без расширения
    const out = src.replace(/((?:(?:import|export)\s+[^"']*?from\s+)|(?:import\s*\()|(?:require\s*\())(["'])(\.{1,2}\/[^"']+?)\2/g, (whole, pre, q, spec) => {
      if (/\.(js|mjs|cjs|json|css)$/.test(spec)) return whole;
      const target = path.resolve(path.dirname(abs), spec);
      const ext = isDts ? '.d.ts' : '.js';
      if (fs.existsSync(`${target}${ext}`)) return `${pre}${q}${spec}.js${q}`;
      if (fs.existsSync(path.join(target, `index${ext}`))) return `${pre}${q}${spec}/index.js${q}`;
      return whole;
    });
    if (out !== src) {
      fs.writeFileSync(abs, out, 'utf8');
      changed += 1;
    }
  }
  return changed;
}

// ── styles.css в dist ────────────────────────────────────────────────────────
// tsc копирует только .ts/.tsx, CSS надо положить руками.
if (!checkOnly) {
  const stylesSrc = path.join(OUT, 'styles.css');
  const distDir = path.join(PKG, 'dist');
  const esmDir = path.join(distDir, 'esm');
  if (fs.existsSync(stylesSrc) && fs.existsSync(distDir)) {
    fs.copyFileSync(stylesSrc, path.join(distDir, 'styles.css'));
  }
  if (fs.existsSync(esmDir)) {
    const fixed = addJsExtensions(esmDir);
    if (fixed) console.log(`ESM: .js дописан в ${fixed} файлах dist/esm`);
  }
  writeCjsPackageJson(distDir);
}

if (checkOnly) {
  const stale = outFiles.length - unchanged;
  console.log(stale === 0 ? `✓ ${outFiles.length} файлов актуальны` : `✗ ${stale} из ${outFiles.length} устарели`);
  process.exit(stale === 0 ? 0 : 1);
}

console.log(`@trikern/ui: ${outFiles.length} файлов`);
console.log(`  создано: ${added} · обновлено: ${updated} · без изменений: ${unchanged} · удалено: ${removed}`);
console.log(`  компонентов: ${exported.length}`);
console.log(`  без зависимостей от "@/": ${outFiles.every((f) => !f.content.includes('from "@/')) ? 'да' : 'НЕТ'}`);
