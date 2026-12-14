#!/usr/bin/env node
/**
 * scripts/finalize-dist.js
 *
 * Пост-обработка сборки `@trikern/ui` — то, что TypeScript сам не делает.
 * Запускается после прогона tsc (только ESM: пакет ESM-only, потому что
 * @solar-icons/react и hazeglow отдают лишь import-условие).
 *
 * 1. styles.css       src/styles.css → dist/styles.css
 * 2. ESM-импорты      дописывает `.js` (Node ESM требует расширение)
 * 3. source maps      убирает: пути вели в ../../src и торчали наружу
 * 4. dist/cjs         удаляет устаревшую папку от прежней dual-сборки
 *
 * Зачем отдельный скрипт: раньше это жило в сборщике пакета, который тянул
 * за собой генератор брендбука. Генератора больше нет, а пост-обработка
 * нужна — она осталась здесь, без единой зависимости от шаблонов.
 */
const fs = require('node:fs');
const path = require('node:path');

const PKG = path.resolve(__dirname, '..', 'packages', 'ui');
const DIST = path.join(PKG, 'dist');
const ESM = path.join(DIST, 'esm');
/** Остаток прежней dual-сборки; только для удаления. */
const CJS = path.join(DIST, 'cjs');
const STYLES_SRC = path.join(PKG, 'src', 'styles.css');

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const abs = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(abs) : [abs];
  });
}

/** Дописывает `.js` в относительные импорты и ссылки в .d.ts. */
function addJsExtensions(dir) {
  let changed = 0;
  for (const abs of listFiles(dir)) {
    if (!/\.(js|d\.ts)$/.test(abs)) continue;
    const src = fs.readFileSync(abs, 'utf8');
    const out = src.replace(
      /((?:(?:import|export)\s+[^"']*?from\s+)|(?:import\s*\()|(?:require\s*\())(["'])(\.{1,2}\/[^"']+?)\2/g,
      (whole, pre, quote, spec) => {
        if (/\.(js|mjs|cjs|json|css)$/.test(spec)) return whole;
        const target = path.resolve(path.dirname(abs), spec);
        if (fs.existsSync(`${target}.js`)) return `${pre}${quote}${spec}.js${quote}`;
        if (fs.existsSync(path.join(target, 'index.js'))) {
          return `${pre}${quote}${spec}/index.js${quote}`;
        }
        return whole;
      },
    );
    if (out !== src) {
      fs.writeFileSync(abs, out, 'utf8');
      changed += 1;
    }
  }
  return changed;
}

/** Убирает .map: их пути указывают в ../../src, которого у потребителя нет. */
function stripSourceMaps(dir) {
  let removed = 0;
  for (const abs of listFiles(dir)) {
    if (abs.endsWith('.map')) {
      fs.rmSync(abs, { force: true });
      removed += 1;
      continue;
    }
    if (!/\.(js|d\.ts)$/.test(abs)) continue;
    const src = fs.readFileSync(abs, 'utf8');
    const out = src.replace(/\n?\/\/# sourceMappingURL=.*$/gm, '');
    if (out !== src) fs.writeFileSync(abs, out, 'utf8');
  }
  return removed;
}

function main() {
  if (!fs.existsSync(DIST)) {
    console.error('✗ dist не собран: сначала tsc -p tsconfig.esm.json');
    process.exit(1);
  }

  if (fs.existsSync(STYLES_SRC)) {
    fs.copyFileSync(STYLES_SRC, path.join(DIST, 'styles.css'));
  }

  const esmFixed = addJsExtensions(ESM);
  if (esmFixed) console.log(`ESM: .js дописан в ${esmFixed} файлах dist/esm`);

  // Пакет ESM-only: папка от прежней CJS-сборки в dist не должна
  // пережить пересборку и уехать в тарболл — убираем её, если она есть.
  if (fs.existsSync(CJS)) {
    fs.rmSync(CJS, { recursive: true, force: true });
    console.log('Устаревшая dist/cjs удалена');
  }

  const maps = stripSourceMaps(ESM);
  if (maps) console.log(`Карты исходников убраны из dist: ${maps} файлов`);

  console.log('dist готов: esm + styles.css');
}

main();
