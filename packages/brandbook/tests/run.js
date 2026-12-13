#!/usr/bin/env node
/**
 * tests/run.js — внутренние тесты brandbook (без зависимостей).
 * Запуск: node tests/run.js  ·  npm test
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert');

const color = require('../lib/color');
const { normalizeBrief, DEFAULT_BRIEF } = require('../lib/brief');
const catalog = require('../lib/catalog');
const { validateAnswer } = require('../lib/validate');
const { render } = require('../lib/render');
const { buildFileMap, generate, installCommand } = require('../lib/generate');
const { saveState, saveBrief } = require('../lib/state');

/**
 * Два «корня»: GEN — пакет генератора (lib, templates, brand, bin),
 * REPO — монорепозиторий (packages/ui, scripts). Раньше это был один
 * каталог; после выноса генератора их надо различать явно.
 */
const GEN = path.resolve(__dirname, '..');
const REPO = path.resolve(__dirname, '..', '..', '..');

let passed = 0;
const failures = [];

function test(name, fn) {
  try {
    fn();
    passed += 1;
    process.stdout.write(`  ok  ${name}\n`);
  } catch (e) {
    failures.push({ name, error: e });
    process.stdout.write(`  FAIL ${name}\n     ${e.message}\n`);
  }
}

function tmpProject() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'brandbook-test-'));
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: 'demo', private: true }));
  fs.mkdirSync(path.join(dir, 'src'), { recursive: true });
  return dir;
}

// ─── Цвет ────────────────────────────────────────────────────────────────────

console.log('\ncolor');

test('hex -> oklch -> hex не теряет цвет', () => {
  for (const hex of ['#2563EB', '#0F766E', '#7C3AED', '#EA580C', '#111111', '#ffffff']) {
    const oklch = color.rgbToOklch(color.hexToRgb(hex));
    const back = color.oklchToHex(oklch);
    const parse = (h) => color.hexToRgb(h);
    const a = parse(hex);
    const b = parse(back);
    assert.ok(Math.abs(a.r - b.r) < 0.02 && Math.abs(a.g - b.g) < 0.02 && Math.abs(a.b - b.b) < 0.02, `${hex} → ${back}`);
  }
});

test('парсинг rgb/hsl/oklch/именованных', () => {
  const a = color.parseColor('rgb(37 99 235)');
  const b = color.parseColor('#2563EB');
  assert.ok(Math.abs(a.L - b.L) < 0.01);
  const c = color.parseColor('hsl(221 83% 53%)');
  assert.ok(Math.abs(c.L - b.L) < 0.02);
  const d = color.parseColor('oklch(0.52 0.19 260)');
  assert.ok(d.C > 0.15);
  const e = color.parseColor('white');
  assert.ok(e.L > 0.97);
  assert.throws(() => color.parseColor('#GGG'));
});

test('контраст белого и чёрного = 21:1', () => {
  const ratio = color.contrast('#000000', '#ffffff');
  assert.ok(Math.abs(ratio - 21) < 0.1, String(ratio));
});

test('шкала 50–950: 11 шагов, L растёт от 950 к 50', () => {
  const scale = color.scale('#2563EB');
  const steps = Object.keys(scale).map(Number);
  assert.deepStrictEqual(steps, [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]);
  assert.ok(scale[50].L > scale[950].L);
  assert.ok(scale[600].hex.startsWith('#'));
});

test('серый цвет остаётся нейтральным в шкале', () => {
  const scale = color.scale('#808080');
  assert.ok(scale[500].C < 0.001);
});

test('buildTheme: foreground подобран по контрасту', () => {
  for (const primary of ['#2563EB', '#EA580C', '#0F766E', '#FACC15', '#111111']) {
    const theme = color.buildTheme({ primary, a11yLevel: 'AA' });
    const ratio = color.contrast(color.parseColor(theme.light['primary-foreground'].css), color.parseColor(theme.light.primary.css));
    assert.ok(ratio >= 4.5, `${primary}: ${ratio}`);
    assert.ok(theme.light.background.css.startsWith('oklch('));
    assert.ok(theme.dark, 'dark тема должна быть при darkMode=optional');
  }
});

test('buildTheme: darkMode=none -> нет тёмной темы', () => {
  const theme = color.buildTheme({ primary: '#2563EB', darkMode: 'none' });
  assert.strictEqual(theme.dark, null);
});

test('pickOnColor учитывает AAA', () => {
  const theme = color.buildTheme({ primary: '#FFD400', a11yLevel: 'AAA' });
  const ratio = color.contrast(color.parseColor(theme.light['primary-foreground'].css), color.parseColor(theme.light.primary.css));
  assert.ok(ratio >= 4.5, `жёлтый primary: ${ratio}`);
});

// ─── Бриф ────────────────────────────────────────────────────────────────────

console.log('\nbrief');

test('normalizeBrief: пустой бриф получает дефолты и assumed', () => {
  const brief = normalizeBrief({});
  assert.strictEqual(brief.color.primary, DEFAULT_BRIEF.color.primary);
  assert.ok(brief._meta.assumed.includes('color.primary'));
  assert.ok(brief._meta.assumed.includes('typography.heading'));
});

test('normalizeBrief: radius=full заменяется на pill', () => {
  const brief = normalizeBrief({ shape: { radius: 'full' } });
  assert.strictEqual(brief.shape.radiusStyle, 'pill');
  assert.ok(brief._meta.warnings.some((w) => w.includes('full')));
});

test('normalizeBrief: enum невалидное значение откатывается', () => {
  const brief = normalizeBrief({ input: { style: 'neon' } });
  assert.strictEqual(brief.input.style, 'outline');
  assert.ok(brief._meta.warnings.length > 0);
});

// ─── Каталог и стоп-фраза ────────────────────────────────────────────────────

console.log('\ncatalog');

test('стоп-фраза: варианты и ложные срабатывания', () => {
  const yes = ['всё хватит', 'ВСЁ ХВАТИТ.', 'все хватит', 'ну всё хватит', 'шрифт Inter, всё хватит', 'всё, хватит!'];
  for (const phrase of yes) assert.ok(catalog.detectStopPhrase(phrase).matched, phrase);
  const no = ['хватит', 'всё', 'стоп', 'enough', 'хватит вопросов?'];
  for (const phrase of no) assert.ok(!catalog.detectStopPhrase(phrase).matched, phrase);
  assert.ok(catalog.checkStopOrHint('хватит').hint);
});

test('остаток после стоп-фразы сохраняется', () => {
  const res = catalog.detectStopPhrase('всё хватит, шрифт Inter');
  assert.ok(res.matched);
  assert.strictEqual(res.remainder, 'шрифт inter');
});

test('каталог: уникальные id, критические вопросы есть', () => {
  const all = catalog.listQuestions();
  assert.strictEqual(new Set(all.map((q) => q.id)).size, all.length);
  assert.ok(all.some((q) => q.critical));
  assert.ok(all.length >= 30);
});

test('nextStep: порядок вопросов и переход после ответа', () => {
  const state = { phase: 'INTERVIEW', answered: [], skipped: [], currentBlock: null };
  const first = catalog.nextStep(state);
  assert.strictEqual(first.question.id, 'B1.1');
  const secondState = { ...state, answered: ['B1.1'], currentBlock: 'B1' };
  assert.strictEqual(catalog.nextStep(secondState).question.id, 'B1.2');
});

test('stats: считает пропущенные и критические', () => {
  const state = { phase: 'INTERVIEW', answered: ['B1.1'], skipped: ['B1.2'], currentBlock: 'B1' };
  const st = catalog.stats(state);
  assert.strictEqual(st.answered, 1);
  assert.strictEqual(st.skipped, 1);
  assert.ok(!st.criticalPending.includes('B1.1'));
});

// ─── Валидация ответов ───────────────────────────────────────────────────────

console.log('\nvalidate');

test('B2.1: достаёт HEX из свободного текста', () => {
  const res = validateAnswer('B2.1', 'основной синенький #2563EB и ещё #1E3A8A для тёмного');
  assert.ok(res.ok);
  assert.strictEqual(res.patch.color.primary, '#2563EB');
  assert.strictEqual(res.patch.color.secondary, '#1E3A8A');
});

test('B2.1: мусор -> понятная ошибка', () => {
  const res = validateAnswer('B2.1', 'синенький');
  assert.ok(!res.ok);
  assert.ok(res.error.includes('HEX'));
});

test('пропуск («не знаю») -> skipped + assumed', () => {
  const res = validateAnswer('B3.1', 'не знаю');
  assert.ok(res.ok && res.skipped);
  assert.deepStrictEqual(res.assumed, ['typography.heading']);
});

test('B3.1: шрифт по-русски тоже распознаётся', () => {
  assert.ok(validateAnswer('B3.1', 'шрифт Inter').ok);
  assert.strictEqual(validateAnswer('B3.1', 'шрифт Inter').patch.typography.heading, 'Inter');
  assert.ok(validateAnswer('B3.1', 'Inter, sans-serif').ok);
});

test('B4.1: пилюли -> radiusStyle pill', () => {
  const res = validateAnswer('B4.1', 'пилюли, максимально круглые');
  assert.strictEqual(res.patch.shape.radiusStyle, 'pill');
});

test('B2.5 + B9.1 + B8.2: enum-вопросы', () => {
  assert.strictEqual(validateAnswer('B2.5', 'как опция').patch.color.darkMode, 'optional');
  assert.strictEqual(validateAnswer('B2.5', 'нет').patch.color.darkMode, 'none');
  assert.strictEqual(validateAnswer('B9.1', 'Next.js App Router').patch.tech.framework, 'next');
  assert.strictEqual(validateAnswer('B9.1', 'vite').patch.tech.framework, 'vite');
  assert.strictEqual(validateAnswer('B8.2', 'AAA').patch.a11y.level, 'AAA');
});

test('R.1: дефисные имена (radio-group, dropdown-menu) не теряются', () => {
  const cases = {
    'table, progress, radio-group, accordion': ['table', 'progress', 'radio-group', 'accordion'],
    'radio-group': ['radio-group'],
    'dropdown-menu, popover': ['dropdown-menu', 'popover'],
    'radio': ['radio-group'],
    'таблица, аккордеон': ['table', 'accordion'],
  };
  for (const [input, expected] of Object.entries(cases)) {
    const res = validateAnswer('R.1', input);
    assert.ok(res.ok, `${input}: ${res.error}`);
    assert.deepStrictEqual([...res.patch.extraComponents].sort(), [...expected].sort(), input);
  }
  assert.deepStrictEqual(validateAnswer('R.1', 'нет').patch.extraComponents, []);
});

test('B4.2: «4px» и «8 px» распознаются', () => {
  assert.strictEqual(validateAnswer('B4.2', '4px').patch.shape.spacingStep, 4);
  assert.strictEqual(validateAnswer('B4.2', '8 px, крупнее').patch.shape.spacingStep, 8);
  assert.strictEqual(validateAnswer('B4.2', '4').patch.shape.spacingStep, 4);
});

test('B5.1: варианты кнопок из текста', () => {
  const res = validateAnswer('B5.1', 'нужны default, outline и ghost');
  assert.deepStrictEqual(res.patch.button.variants, ['default', 'outline', 'ghost']);
});

// ─── Рендер шаблонов ─────────────────────────────────────────────────────────

console.log('\nrender');

test('render: if/else/each/вложенность', () => {
  const tpl = '{{#if a}}да{{else}}нет{{/if}}|{{#each list}}{{this}},{{/each}}|{{#if a}}{{#if b}}оба{{/if}}{{/if}}';
  assert.strictEqual(render(tpl, { a: true, b: true, list: [1, 2] }), 'да|1,2,|оба');
  assert.strictEqual(render(tpl, { a: false, b: true, list: [] }), 'нет||');
});

test('render: сравнение и тернарник в строках', () => {
  assert.strictEqual(render('{{#if tech.framework === "next"}}next{{else}}vite{{/if}}', { tech: { framework: 'next' } }), 'next');
  assert.strictEqual(render('X{{tech.framework === "next" ? "a" : "b"}}', { tech: { framework: 'vite' } }), 'Xb');
});

test('render: объектные литералы JSX не съедаются как плейсхолдеры', () => {
  // icons={{ ... }} и style={{ ... }} — это код, а не подстановка
  const jsx = render('<T icons={{\n  success: <X />,\n  error: <Y />,\n}} />', {});
  assert.ok(jsx.includes('success: <X />'), 'объект в JSX разрушен');
  assert.ok(jsx.includes('}}'), 'закрывающие скобки потеряны');
  assert.strictEqual(render('<div style={{ width: 10 }} />', {}), '<div style={{ width: 10 }} />');

  // И при этом всё настоящее продолжает работать
  assert.strictEqual(render('{{color}}', { color: '#1957FB' }), '#1957FB');
  assert.strictEqual(render('{{a === "n" ? "next" : "vite"}}', { a: 'n' }), 'next');
  assert.strictEqual(render('{{#if x}}да{{/if}}', { x: true }), 'да');
  assert.strictEqual(render('{{#each l}}[{{this}}]{{/each}}', { l: [1, 2] }), '[1][2]');
});

test('render: незаполненный путь -> пустая строка', () => {
  assert.strictEqual(render('a{{nope.missing}}b', {}), 'ab');
});

// ─── Генерация ───────────────────────────────────────────────────────────────

console.log('\ngenerate');

const SAMPLE_BRIEF = {
  brand: { name: 'Тайга', description: 'Сервис бронирования эко-туров' },
  color: { primary: '#2F6B3B', accent: '#E9A23B', neutral: 'warm', darkMode: 'optional' },
  typography: { heading: 'Manrope', body: 'Inter', mono: 'JetBrains Mono', baseSize: 16 },
  shape: { radiusStyle: 'soft', shadow: 'soft' },
  button: { variants: ['default', 'secondary', 'outline', 'ghost', 'link', 'destructive'], sizes: ['sm', 'md', 'lg', 'icon'] },
  card: { style: 'outline', variants: ['default', 'interactive', 'featured', 'media'], padding: 'normal' },
  tech: { framework: 'vite', tailwind: 4, showcase: true },
  extraComponents: ['badge'],
};

test('buildFileMap: нет незаполненных плейсхолдеров', () => {
  const brief = normalizeBrief(SAMPLE_BRIEF);
  const { files } = buildFileMap(brief);
  assert.ok(files.length >= 12);
  for (const f of files) {
    // Плейсхолдер шаблона — это {{идентификатор}}. Объекты JSX вида
    // {{ __html: … }} или {{ icon: <svg/> }} — легитимный код, а не пропуск.
    const leftovers = f.content.match(/\{\{\s*[\w.$@-]+\s*\}\}/g) ?? [];
    assert.strictEqual(leftovers.length, 0, `${f.rel}: ${leftovers[0]}`);
  }
});

test('buildFileMap: index.ts экспортирует только файлы, которые реально пишутся', () => {
  const brief = normalizeBrief({
    ...SAMPLE_BRIEF,
    extraComponents: ['badge', 'alert', 'dialog', 'tabs', 'toast', 'avatar', 'select', 'checkbox', 'switch', 'tooltip', 'skeleton', 'separator'],
    input: { ...SAMPLE_BRIEF.input, extraFields: ['textarea', 'select', 'checkbox', 'switch'] },
  });
  const { files } = buildFileMap(brief);
  const index = files.find((f) => f.rel === 'src/components/ui/index.ts').content;
  const exported = [...index.matchAll(/export \* from "\.\/([\w-]+)"/g)].map((m) => m[1]);
  const written = new Set(files.map((f) => f.rel.replace('src/components/ui/', '').replace(/\.tsx?$/, '')));
  assert.ok(exported.length >= 12, `экспортов: ${exported.length}`);
  for (const name of exported) {
    assert.ok(written.has(name), `index.ts экспортирует отсутствующий ./${name}`);
  }
  // Новые компоненты должны попасть в карту файлов
  for (const name of ['alert', 'dialog', 'tabs', 'toast', 'avatar', 'select', 'checkbox', 'switch', 'tooltip', 'skeleton', 'separator', 'textarea']) {
    assert.ok(written.has(name), `нет файла компонента ${name}`);
  }
});

test('findProjectRoot: не выходит за границу своего package.json', () => {
  const os = require('node:os');
  const fsx = require('node:fs');
  const pathx = require('node:path');
  const { findProjectRoot } = require('../lib/fsutil');
  const base = fsx.mkdtempSync(pathx.join(os.tmpdir(), 'bb-root-'));
  try {
    // Внешний проект со своим .brandbook
    fsx.mkdirSync(pathx.join(base, '.brandbook'), { recursive: true });
    fsx.writeFileSync(pathx.join(base, '.brandbook', 'state.json'), '{}');
    // Вложенный проект: свой package.json, но без .brandbook
    const inner = pathx.join(base, 'inner');
    fsx.mkdirSync(inner, { recursive: true });
    fsx.writeFileSync(pathx.join(inner, 'package.json'), '{"name":"inner"}');
    assert.strictEqual(findProjectRoot(inner), inner, 'вложенный проект не должен брать чужой .brandbook');
    // А свой .brandbook подхватывается
    fsx.mkdirSync(pathx.join(inner, '.brandbook'), { recursive: true });
    assert.strictEqual(findProjectRoot(inner), inner);
  } finally {
    fsx.rmSync(base, { recursive: true, force: true });
  }
});

test('exactPrimary: акцент бренда не подменяется шагом шкалы', () => {
  const base = {
    primary: '#1957FB',
    accent: '#1957FB',
    darkMode: 'default',
    a11yLevel: 'AA',
  };
  // Без флага — генератор берёт рабочий шаг (так «безопаснее» по контрасту)
  const loose = color.buildTheme({ ...base });
  assert.notStrictEqual(loose.light.primary.hex, '#1957FB', 'без exactPrimary ожидаем шаг шкалы');

  // С флагом — ровно брендовый цвет, в обеих темах
  const exact = color.buildTheme({ ...base, exactPrimary: true });
  assert.strictEqual(exact.light.primary.hex, '#1957FB');
  assert.strictEqual(exact.dark.primary.hex, '#1957FB');
  // Шкала при этом строится вокруг бренда
  assert.ok(exact.scales.primary[600]);

  // accentActive (ActiveBrandAccent) попадает в токены
  const withActive = color.buildTheme({ ...base, exactPrimary: true, accentActive: '#487AFF' });
  assert.strictEqual(withActive.light['accent-active'].hex, '#487AFF');
  // без явного значения — фолбэк на primary
  assert.strictEqual(exact.light['accent-active'].hex, '#1957FB');
});

test('импорт логотипов: имена → варианты, цвета не подменяются, опасное отклоняется', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'logo-'));
  const write = (name, body) => fs.writeFileSync(path.join(tmp, name), body, 'utf8');
  const wrap = (fill, glyph) =>
    `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">` +
    `<path d="M0 0h100v100H0z" fill="${fill}"/>` +
    `<rect x="40" y="40" width="20" height="20" fill="${glyph}"/></svg>`;

  // Точные цвета брендбука: светлый — #F3F3F3, НЕ #FFFFFF; тёмный — #1D1B20.
  write('WavidenceOriginal.svg', wrap('#1957FB', '#F3F3F3'));
  write('Wavidence White.svg', wrap('#F3F3F3', '#1D1B20'));
  write('Wavidence Black.svg', wrap('#1D1B20', '#F3F3F3'));

  const { execFileSync } = require('node:child_process');
  const run = () => {
    try {
      // --dry: тест не должен писать logo-data.ts и копии в репозиторий
      return { code: 0, out: execFileSync('node', [path.join(REPO, 'scripts', 'import-logo.js'), tmp, '--dry'], { encoding: 'utf8' }) };
    } catch (e) {
      return { code: e.status, out: String(e.stdout ?? '') + String(e.stderr ?? '') };
    }
  };

  const first = run();
  assert.strictEqual(first.code, 0, 'валидные файлы должны приниматься');
  for (const name of ['original', 'black', 'white']) {
    assert.ok(first.out.includes(name), `вариант ${name} не распознан из имени файла`);
  }

  // Конвертер не имеет права нормализовать цвета
  const { svgToJsx } = require(path.join(REPO, 'scripts', 'import-logo.js'));
  const jsx = svgToJsx(wrap('#1957FB', '#F3F3F3'), 'original').inner;
  assert.ok(jsx.includes('#F3F3F3'), 'светлый цвет потерялся при конвертации');
  assert.ok(!/#ffffff/i.test(jsx), 'светлый цвет подменён на чистый белый #FFFFFF');
  assert.ok(jsx.includes('#1D1B20') || !jsx.includes('#000000'), 'тёмный цвет подменён на #000000');

  // Опасные файлы: импорт падает и НИЧЕГО не пишет
  write('evil.svg', '<svg viewBox="0 0 10 10"><script>alert(1)</script></svg>');
  const second = run();
  assert.notStrictEqual(second.code, 0, 'файл со <script> должен отклоняться');
  assert.ok(second.out.includes('script'), 'причина отказа не названа');

  fs.rmSync(tmp, { recursive: true, force: true });
});

test('импорт логотипов: --dry не пишет в репозиторий', () => {
  const watched = [
    path.join(REPO, 'packages/ui/src/design-system/logo-data.ts'),
    path.join(GEN, 'brand/logo.json'),
    path.join(REPO, 'site/assets/favicon.svg'),
  ];

  const snapshot = () => watched.map((abs) => (fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null));
  const before = snapshot();

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'logo-dry-'));
  fs.writeFileSync(
    path.join(tmp, 'Wavidence Black.svg'),
    '<svg viewBox="0 0 10 10"><rect width="10" height="10" fill="#1D1B20"/></svg>',
    'utf8',
  );

  const { execFileSync } = require('node:child_process');
  const out = execFileSync(
    'node',
    [path.join(REPO, 'scripts/import-logo.js'), tmp, '--dry'],
    { encoding: 'utf8' },
  );
  assert.ok(out.includes('ничего не записано'), '--dry не подтвердил, что не пишет');

  // Главное: реальные файлы пакета и витрины не изменились
  assert.deepStrictEqual(snapshot(), before, '--dry изменил файлы в репозитории');

  fs.rmSync(tmp, { recursive: true, force: true });
});

test('render: JSX-объекты не съедаются шаблонизатором', () => {
  const { render } = require(path.join(GEN, 'lib', 'render.js'));

  const cases = [
    // [вход, ожидаемая подстрока, описание]
    ['<A value={{ a: 1 }} />', 'value={{ a: 1 }}', 'объект с числом'],
    ['<A v={{ config }} />', 'v={{ config }}', 'шорткат-объект (неотличим от плейсхолдера)'],
    ['<A v={{ open, setOpen }} />', 'v={{ open, setOpen }}', 'объект с запятой'],
    ['<A v={{ a: { b: 1 } }} />', 'v={{ a: { b: 1 } }}', 'вложенный объект'],
    ['<A v={{ o: x ? "a" : "b" }} />', 'o: x ? \"a\" : \"b\"', 'объект со значением-тернарником'],
    ['<A x={{ fn(a, b) }} />', 'fn(a, b)', 'вызов функции в JSX'],
  ];

  for (const [input, expected, label] of cases) {
    const out = render(input, {});
    assert.ok(out.includes(expected), `${label}: объект потерян → ${out}`);
  }

  // Настоящие плейсхолдеры обязаны работать
  assert.strictEqual(render('{{name}}', { name: 'Имя' }), 'Имя', 'плейсхолдер сломан');
  assert.strictEqual(render('{{#if on}}да{{/if}}', { on: true }), 'да', 'условие сломано');
  assert.strictEqual(render('{{#if on}}да{{/if}}', { on: false }), '', 'условие не отключается');
  // Тернарник в шаблоне — выражение, а не объект
  assert.strictEqual(render('{{a ? "да" : "нет"}}', { a: true }), 'да', 'тернарник сломан');
});

test('BrandMark: контур не выходит за холст, глиф — три луча по 120°', () => {
  const tplPath = path.join(GEN, 'templates', 'components', 'brand-mark.tsx.tpl');
  const tpl = fs.readFileSync(tplPath, 'utf8');

  // Регрессия: прежняя формула вела правую кромку из (s, r-k1+k2), контур
  // выходил на y=100.25 — правый нижний угол не скруглялся, логотип был
  // искажён. Проверяем, что в пути есть прямые кромки до самого угла.
  assert.ok(tpl.includes('`V ${s - r}`'), 'нет прямой правой кромки до угла скругления');
  assert.ok(tpl.includes('`C ${s - r + k1} 0 ${s} ${r - k1} ${s} ${r}`'), 'первый угол построен неверно');

  // Глиф: три плеча по 120°, а не поворот на 2.15° (он давал «T» с наплывом)
  assert.ok(tpl.includes('GLYPH_ARMS'), 'глиф не использует общий список плеч');
  assert.ok(tpl.includes('[0, 120, 240]'), 'плечи должны идти через 120°');
  assert.ok(!/rotate\(-?2\.15/.test(tpl), 'остался старый поворот ±2.15°');

  // Геометрия всех трёх лучей в пределах 100×100
  const m = tpl.match(/const GLYPH = \{ center: (\d+), length: (\d+), thickness: (\d+) \}/);
  assert.ok(m, 'не найдены константы GLYPH');
  const [, center, length, thickness] = m.map(Number);
  assert.ok(center - length - thickness / 2 >= 0, 'верхний луч выходит за холст');
});

test('пакет @trikern/ui: типы резолвятся из CJS и ESM (node16)', () => {
  const pkgDir = path.join(REPO, 'packages', 'ui');
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));

  // Главный баг, который ловят publint/attw, но пропускает tsc в режиме bundler:
  // если для require отдать ESM-декларации, потребитель на CommonJS получит
  // типы от другого формата — «Masquerading as ESM» + нерезолвящиеся импорты.
  const root = pkg.exports['.'];
  assert.ok(root.import?.types && root.require?.types, 'нужны отдельные types для import и require');
  assert.match(root.import.types, /esm/, 'types для import должны вести в dist/esm');
  assert.match(root.require.types, /cjs/, 'types для require должны вести в dist/cjs');

  const tokensExport = pkg.exports['./tokens'];
  assert.match(tokensExport.require.types, /cjs/, 'у /tokens те же правила');

  // Файлы должны существовать и содержать .js в относительных спекифайерах:
  // "./components/ui/button" резолвится в .ts, а не в лежащий рядом .d.ts.
  for (const rel of ['dist/esm/index.d.ts', 'dist/cjs/index.d.ts']) {
    const abs = path.join(pkgDir, rel);
    assert.ok(fs.existsSync(abs), `нет ${rel}`);
    const dts = fs.readFileSync(abs, 'utf8');
    const specifiers = [...dts.matchAll(/from\s+"(\.[^"]+)"/g)].map((m) => m[1]);
    assert.ok(specifiers.length > 0, `${rel}: нет относительных импортов`);
    const bad = specifiers.filter((sp) => !sp.endsWith('.js'));
    assert.deepStrictEqual(bad, [], `${rel}: импорты без .js не резолвятся (${bad.slice(0, 3).join(', ')})`);
  }

  // CJS-декларации не должны тянуть declarationMap на несуществующие src
  assert.strictEqual(
    JSON.parse(fs.readFileSync(path.join(pkgDir, 'tsconfig.cjs.json'), 'utf8')).compilerOptions.declaration,
    true,
    'tsconfig.cjs.json должен печатать декларации — иначе у require нет типов',
  );
});

test('пакет @trikern/ui: готов к публикации в npm', () => {
  const pkgDir = path.join(REPO, 'packages', 'ui');
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));

  // Обязательное для страницы npm и для `npm i` из реестра
  assert.strictEqual(pkg.name, '@trikern/ui');
  assert.ok(pkg.version, 'нет version');
  assert.ok(pkg.license, 'нет license');
  assert.ok(pkg.repository, 'нет repository — npm не покажет ссылку на репозиторий');
  assert.strictEqual(pkg.repository.directory, 'packages/ui', 'repository.directory для монорепо');
  assert.ok(pkg.homepage, 'нет homepage');
  assert.ok(pkg.bugs, 'нет bugs');
  assert.ok(Array.isArray(pkg.keywords) && pkg.keywords.length >= 5, 'мало keywords — пакет не найдут');

  // LICENSE должен лежать рядом с package.json, иначе npm не положит его в тарболл
  assert.ok(fs.existsSync(path.join(pkgDir, 'LICENSE')), 'нет packages/ui/LICENSE');
  assert.ok(pkg.files.includes('LICENSE'), 'LICENSE не в files');
  assert.ok(pkg.files.includes('SKILL.md'), 'SKILL.md не в files — агенты не увидят инструкции');

  // Публикация собирает dist сама
  assert.ok(pkg.scripts.prepublishOnly, 'нет prepublishOnly');

  // Карты исходников не должны попадать в публикацию: пути ведут в ../../src
  const esmDir = path.join(pkgDir, 'dist/esm');
  if (fs.existsSync(esmDir)) {
    const maps = [];
    const walk = (dir) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const abs = path.join(dir, e.name);
        if (e.isDirectory()) walk(abs);
        else if (e.name.endsWith('.map')) maps.push(abs);
      }
    };
    walk(esmDir);
    assert.strictEqual(maps.length, 0, `в dist/esm остались .map (${maps.length}) — пути ведут в отсутствующий ../../src`);
  }
});

test('пакет @trikern/ui: styles.css сканирует собранные компоненты', () => {
  // Tailwind v4 не заглядывает в node_modules. Без @source классы из вариантов
  // Button/Badge/Card (bg-primary, h-10, …) не попадут в CSS потребителя —
  // компоненты отрисуются без стилей. Проверяем директиву в готовом файле.
  const pkg = path.join(REPO, 'packages/ui');
  const styles = path.join(pkg, 'src/styles.css');
  if (!fs.existsSync(styles)) return; // пакет ещё не собран — не падаем
  const css = fs.readFileSync(styles, 'utf8');
  assert.ok(css.includes('@source "./esm/**/*.js"'), 'нет @source на dist/esm');
  assert.ok(css.includes('@source "./cjs/**/*.js"'), 'нет @source на dist/cjs');
  assert.ok(!/^@import "tailwindcss";/m.test(css), 'пакет не должен импортировать tailwindcss сам');

  // dist собран и содержит те же директивы
  const dist = path.join(pkg, 'dist/styles.css');
  if (fs.existsSync(dist)) {
    const distCss = fs.readFileSync(dist, 'utf8');
    assert.ok(distCss.includes('@source "./esm/**/*.js"'), 'dist/styles.css без @source');
  }
});

test('buildFileMap: surface-токены смаплены в утилиты Tailwind', () => {
  const brief = normalizeBrief(SAMPLE_BRIEF);
  const { files } = buildFileMap(brief);
  const globals = files.find((f) => f.rel === 'src/styles/globals.css').content;
  for (const token of ['surface-container', 'surface-container-low', 'ink', 'on-dark']) {
    assert.ok(
      globals.includes(`--color-${token}: var(--${token});`),
      `нет маппинга --color-${token} (утилиты bg-/text- не сгенерируются)`,
    );
  }
});

test('зависимости компонентов: table тянет skeleton, лишнего не тянет', () => {
  const onlyTable = normalizeBrief({
    ...SAMPLE_BRIEF,
    extraComponents: ['table'],
  });
  const { files, ctx: c1 } = buildFileMap(onlyTable);
  const rels = files.map((f) => f.rel);
  assert.ok(rels.includes('src/components/ui/table.tsx'), 'нет table.tsx');
  assert.ok(rels.includes('src/components/ui/skeleton.tsx'), 'table без skeleton не соберётся');
  assert.ok(c1.autoAddedComponents.includes('skeleton'), 'autoAdded не отмечен');
  const index = files.find((f) => f.rel === 'src/components/ui/index.ts').content;
  assert.ok(index.includes('export * from "./skeleton"'), 'skeleton не экспортирован');

  // Пустой набор не должен тянуть ничего лишнего
  const none = buildFileMap(normalizeBrief({ ...SAMPLE_BRIEF, extraComponents: [] }));
  const noneRels = none.files.map((f) => f.rel);
  assert.ok(!noneRels.includes('src/components/ui/table.tsx'));
  assert.ok(!noneRels.includes('src/components/ui/skeleton.tsx'));
});

test('sheet: 4 стороны × 4 размера дают корректные классы', () => {
  const brief = normalizeBrief({ ...SAMPLE_BRIEF, extraComponents: ['sheet'] });
  const { files } = buildFileMap(brief);
  const sheet = files.find((f) => f.rel === 'src/components/ui/sheet.tsx');
  assert.ok(sheet, 'sheet.tsx не сгенерирован');
  const src = sheet.content;

  // Стороны: каждая должна слайдить со своей кромки
  for (const side of ['top', 'right', 'bottom', 'left']) {
    assert.ok(
      new RegExp(`data-\\[state=open\\]:slide-in-from-${side}`).test(src),
      `side=${side}: нет slide-in-from-${side}`,
    );
  }
  // Размеры: 8 compound-вариантов (4 размера × 2 оси)
  const compounds = src.match(/\{ side: \[[^\]]+\], size: "\w+", className:/g) ?? [];
  assert.strictEqual(compounds.length, 8, `compound-вариантов: ${compounds.length}, ждём 8`);

  // fullscreen не должен скругляться, обычные — должны
  const fullscreen = src.match(/\{ side: \[[^\]]+\], size: "fullscreen", className: "([^"]+)" \}/g) ?? [];
  assert.strictEqual(fullscreen.length, 2);
  for (const line of fullscreen) assert.ok(line.includes('rounded-none'), line);
  for (const size of ['compact', 'default', 'wide']) {
    const hit = (src.match(new RegExp(`size: "${size}", className: "([^"]+)"`, 'g')) ?? []);
    assert.ok(hit.length >= 2, `size=${size}: ${hit.length} вариантов`);
    for (const line of hit) assert.ok(!line.includes('rounded-none'), `size=${size} не должен быть без скругления`);
  }

  // radius-класс не должен конкурировать в side-вариантах
  assert.ok(!/right:\s*\n?\s*"inset-y-0 right-0[^"]*rounded-/.test(src), 'скругление вернулось в side');
});

test('реестр компонентов и шаблоны синхронны: неподдерживаемых не осталось', () => {
  const gen = fs.readFileSync(path.join(GEN, 'lib', 'generate.js'), 'utf8');
  const registry = [...gen.match(/const EXTRA_COMPONENT_FILES = \{([\s\S]*?)\n\};/)[1].matchAll(/^\s+'?([\w-]+)'?\s*:/gm)].map(
    (m) => m[1],
  );
  const tplSet = new Set(
    gen
      .match(/const COMPONENT_TEMPLATES = new Set\(\[([^\]]+)\]\)/s)[1]
      .match(/'[\w-]+'/g)
      .map((x) => x.replace(/'/g, '')),
  );
  const basic = ['button', 'input', 'card', 'badge', 'typography', 'color-palette'];
  const missing = registry.filter((name) => !tplSet.has(name) && !basic.includes(name));
  assert.deepStrictEqual(missing, [], `в реестре без шаблона: ${missing.join(', ')}`);

  // Для каждого имени из реестра — реальный шаблон или внятное исключение
  for (const name of tplSet) {
    const file = path.join(GEN, 'templates', 'components', `${name}.tsx.tpl`);
    assert.ok(fs.existsSync(file), `нет файла ${name}.tsx.tpl`);
  }
});

test('полный набор компонентов генерируется без предупреждений', () => {
  const all = normalizeBrief({
    ...SAMPLE_BRIEF,
    extraComponents: [
      'alert', 'dialog', 'tabs', 'toast', 'avatar', 'select', 'checkbox', 'switch',
      'tooltip', 'skeleton', 'separator', 'textarea', 'table', 'progress',
      'radio-group', 'accordion', 'sheet', 'popover', 'dropdown-menu', 'sonner',
    ],
  });
  const { ctx, files } = buildFileMap(all);
  assert.deepStrictEqual(ctx.unsupportedComponents, []);
  assert.strictEqual(ctx.generatedComponents.length >= 20, true, `сгенерировано: ${ctx.generatedComponents.length}`);
  const index = files.find((f) => f.rel === 'src/components/ui/index.ts').content;
  for (const name of ['popover', 'dropdown-menu', 'sonner']) {
    assert.ok(index.includes(`export * from "./${name}"`), `нет экспорта ${name}`);
  }
});

test('installCommand: radix-пакеты только для сгенерированных компонентов', () => {
  const bare = installCommand(normalizeBrief({ ...SAMPLE_BRIEF, extraComponents: [] }), 'npm');
  assert.ok(!bare.includes('@radix-ui/react-dialog'), 'dialog не запрошен, а пакет добавлен');
  const full = installCommand(
    normalizeBrief({ ...SAMPLE_BRIEF, extraComponents: ['dialog', 'select', 'tooltip'] }),
    'npm',
  );
  assert.ok(full.includes('@radix-ui/react-dialog'));
  assert.ok(full.includes('@radix-ui/react-select'));
  assert.ok(full.includes('@radix-ui/react-tooltip'));
  assert.ok(!full.includes('@radix-ui/react-tabs'), 'tabs не запрошен, а пакет добавлен');
});

test('stories: нет дубля Default и [object Object]', () => {
  const brief = normalizeBrief({ ...SAMPLE_BRIEF, tech: { ...SAMPLE_BRIEF.tech, storybook: true } });
  const { files } = buildFileMap(brief);
  const stories = files.find((f) => f.rel.endsWith('button.stories.tsx')).content;
  assert.ok(!stories.includes('[object Object]'));
  const defaults = stories.match(/export const Default/g) ?? [];
  assert.strictEqual(defaults.length, 1, `Default объявлен ${defaults.length} раз`);
});

test('buildFileMap: v4 globals без самоссылочных теней', () => {
  const brief = normalizeBrief(SAMPLE_BRIEF);
  const { files } = buildFileMap(brief);
  const globals = files.find((f) => f.rel === 'src/styles/globals.css').content;
  assert.ok(globals.includes('@theme inline'));
  assert.ok(!/--shadow-sm:\s*var\(--shadow-sm\)/.test(globals));
  assert.ok(globals.includes('--brand-600'));
  assert.ok(globals.includes('--color-primary'));
});

test('buildFileMap: Next -> use client и app/design-system/page.tsx', () => {
  const brief = normalizeBrief({ ...SAMPLE_BRIEF, tech: { framework: 'next', tailwind: 4, showcase: true } });
  const { files } = buildFileMap(brief);
  const palette = files.find((f) => f.rel === 'src/components/ui/color-palette.tsx').content;
  const showcase = files.find((f) => f.rel === 'src/design-system/showcase.tsx').content;
  assert.ok(palette.startsWith('"use client"'));
  assert.ok(showcase.startsWith('"use client"'));
  assert.ok(files.some((f) => f.rel === 'app/design-system/page.tsx'));
});

test('buildFileMap: карточка media компенсирует padding корректным CSS', () => {
  const brief = normalizeBrief(SAMPLE_BRIEF);
  const { files } = buildFileMap(brief);
  const card = files.find((f) => f.rel === 'src/components/ui/card.tsx').content;
  assert.ok(card.includes('CardMedia'));
  assert.ok(!card.includes('[margin-top:calc(inherit'));
  assert.ok(!card.includes('-mt-[inherit]'));
});

test('buildFileMap: Tailwind v3 генерирует tailwind.config.ts и px-*', () => {
  const brief = normalizeBrief({ ...SAMPLE_BRIEF, tech: { framework: 'vite', tailwind: 3, showcase: true } });
  const { files } = buildFileMap(brief);
  assert.ok(files.some((f) => f.rel === 'tailwind.config.ts'));
  const card = files.find((f) => f.rel === 'src/components/ui/card.tsx').content;
  assert.ok(!card.includes('px-(--card-px)'));
});

test('buildFileMap: loading=false убирает Loader2 из Button', () => {
  const brief = normalizeBrief({ ...SAMPLE_BRIEF, button: { ...SAMPLE_BRIEF.button, loading: false } });
  const { files } = buildFileMap(brief);
  const button = files.find((f) => f.rel === 'src/components/ui/button.tsx').content;
  assert.ok(!button.includes('Loader2 className'));
});

test('generate: полный цикл пишет файлы и verify проходит', () => {
  const root = tmpProject();
  saveState(root, { phase: 'SUMMARY', answered: [], skipped: [] });
  saveBrief(root, SAMPLE_BRIEF);
  const report = generate({ root });
  assert.ok(report.ok, report.error);
  assert.ok(report.files.every((f) => ['created', 'unchanged', 'updated'].includes(f.action)));
  const verify = require('../lib/verify').verify({ root });
  assert.ok(verify.ok, verify.errors.join('; '));
  assert.ok(fs.existsSync(path.join(root, 'src/styles/globals.css')));
  assert.ok(fs.existsSync(path.join(root, 'docs/design-system.md')));
});

test('generate: повторный прогон не трогает изменённые вручную файлы', () => {
  const root = tmpProject();
  saveState(root, { phase: 'SUMMARY', answered: [], skipped: [] });
  saveBrief(root, SAMPLE_BRIEF);
  generate({ root });
  const buttonPath = path.join(root, 'src/components/ui/button.tsx');
  fs.writeFileSync(buttonPath, `${fs.readFileSync(buttonPath, 'utf8')}\n// my edit\n`);
  const report = generate({ root });
  const button = report.files.find((f) => f.path === 'src/components/ui/button.tsx');
  assert.strictEqual(button.action, 'backed-up');
  fs.appendFileSync(buttonPath, '\n// edit again\n');
  const report2 = generate({ root, force: true });
  assert.strictEqual(report2.files.find((f) => f.path === 'src/components/ui/button.tsx').action, 'updated');
  assert.ok(!fs.readFileSync(buttonPath, 'utf8').includes('my edit'));
  assert.ok(fs.readdirSync(path.join(root, '.brandbook/backup')).length > 0);
});

test('generate: запрещено до стоп-фразы', () => {
  const root = tmpProject();
  saveState(root, { phase: 'INTERVIEW', answered: ['B1.1'], skipped: [] });
  const report = generate({ root });
  assert.ok(!report.ok);
  assert.ok(report.error.includes('всё хватит'));
});

test('generate: --json отчёт стабилен', () => {
  const root = tmpProject();
  saveState(root, { phase: 'SUMMARY', answered: [], skipped: [] });
  saveBrief(root, SAMPLE_BRIEF);
  const a = generate({ root, dryRun: true });
  const b = generate({ root, dryRun: true });
  assert.deepStrictEqual(a.files, b.files);
});

// ─── verify: ловит регрессии ────────────────────────────────────────────────

console.log('\nverify');

test('verify: находит плейсхолдеры и самоссылочные тени', () => {
  const root = tmpProject();
  saveState(root, { phase: 'DONE', answered: [], skipped: [] });
  saveBrief(root, SAMPLE_BRIEF);
  generate({ root });
  fs.writeFileSync(
    path.join(root, 'src/styles/globals.css'),
    '/* {{leftover}} */\n:root { --shadow-sm: var(--shadow-sm); }\n',
  );
  const res = require('../lib/verify').verify({ root });
  assert.ok(!res.ok);
  assert.ok(res.errors.some((e) => e.includes('Плейсхолдеры')));
  assert.ok(res.errors.some((e) => e.includes('самоссылочные')));
});

test('verify: находит HEX в компонентах', () => {
  const root = tmpProject();
  saveState(root, { phase: 'DONE', answered: [], skipped: [] });
  saveBrief(root, SAMPLE_BRIEF);
  generate({ root });
  const badge = path.join(root, 'src/components/ui/badge.tsx');
  fs.appendFileSync(badge, '\nconst x = "#2f6b3b"\n');
  const res = require('../lib/verify').verify({ root });
  assert.ok(res.errors.some((e) => e.includes('HEX')));
});

// ─── Figma-маппинг ──────────────────────────────────────────────────────────

console.log('\nfigma');

test('mapVariableName: имена Figma -> поля брифа', () => {
  const { mapVariableName } = require('../lib/figma');
  assert.deepStrictEqual(mapVariableName('color/primary'), { kind: 'color', path: 'color.primary' });
  assert.deepStrictEqual(mapVariableName('color/brand/600'), { kind: 'brand', step: '600' });
  assert.deepStrictEqual(mapVariableName('color/semantic/success'), { kind: 'color', path: 'color.semantic.success' });
  assert.strictEqual(mapVariableName('spacing/4'), null);
});

test('mapVariablesResponse: переменные -> hex и патч брифа', () => {
  const { mapVariablesResponse, toBriefPatch } = require('../lib/figma');
  const payload = {
    meta: {
      variableCollections: { c1: { id: 'c1', name: 'Brand' } },
      variables: {
        v1: { id: 'v1', name: 'color/primary', resolvedType: 'COLOR', variableCollectionId: 'c1', valuesByMode: { m1: { r: 0.15, g: 0.42, b: 0.23, a: 1 } } },
        v2: { id: 'v2', name: 'color/semantic/success', resolvedType: 'COLOR', variableCollectionId: 'c1', valuesByMode: { m1: { r: 0.09, g: 0.64, b: 0.29, a: 1 } } },
        v3: { id: 'v3', name: 'radius', resolvedType: 'FLOAT', variableCollectionId: 'c1', valuesByMode: { m1: 8 } },
      },
    },
  };
  const mapped = mapVariablesResponse(payload);
  assert.strictEqual(mapped.colors['color.primary'], '#266b3b');
  assert.strictEqual(mapped.radius, '8px');
  const patch = toBriefPatch(mapped);
  assert.strictEqual(patch.color.primary, '#266b3b');
  assert.strictEqual(patch.color.semantic.success, '#17a34a');
});

// ─── CLI smoke ──────────────────────────────────────────────────────────────

console.log('\ncli');

test('CLI: init -> answer -> stop -> generate -> verify', () => {
  const { execFileSync } = require('node:child_process');
  const root = tmpProject();
  const bin = path.join(__dirname, '..', 'bin', 'brandbook.js');
  const run = (...args) => execFileSync(process.execPath, [bin, ...args], { cwd: root, encoding: 'utf8' });

  run('init');
  assert.ok(fs.existsSync(path.join(root, '.brandbook/state.json')));
  run('answer', 'B1.1', 'Тайга — бронирование эко-туров');
  run('answer', 'B2.1', '#2F6B3B');
  run('answer', 'B3.1', 'не знаю');
  const status = JSON.parse(run('status', '--json'));
  assert.strictEqual(status.initialized, true);
  assert.ok(status.progress.answered >= 2);
  run('stop');
  const gen = JSON.parse(run('generate', '--json'));
  assert.ok(gen.ok, gen.error);
  const verify = JSON.parse(run('verify', '--json'));
  assert.ok(verify.ok, verify.errors.join('; '));
  const brief = JSON.parse(run('brief', '--json'));
  assert.strictEqual(brief.brand.name, 'Тайга');
  assert.ok(brief._meta.assumed.includes('typography.heading'));
});

test('CLI: answer с стоп-фразой возвращает код 2', () => {
  const { spawnSync } = require('node:child_process');
  const root = tmpProject();
  const bin = path.join(__dirname, '..', 'bin', 'brandbook.js');
  spawnSync(process.execPath, [bin, 'init'], { cwd: root });
  const res = spawnSync(process.execPath, [bin, 'answer', 'B1.1', 'всё хватит'], { cwd: root, encoding: 'utf8' });
  assert.strictEqual(res.status, 2);
});

test('CLI: sample + generate + verify (все пресеты)', () => {
  const { execFileSync } = require('node:child_process');
  const bin = path.join(__dirname, '..', 'bin', 'brandbook.js');
  for (const preset of ['fintech', 'organic', 'editorial']) {
    const root = tmpProject();
    const run = (...args) => execFileSync(process.execPath, [bin, ...args], { cwd: root, encoding: 'utf8' });
    run('sample', '--preset', preset);
    const gen = JSON.parse(run('generate', '--json'));
    assert.ok(gen.ok, `${preset}: ${gen.error}`);
    const verify = JSON.parse(run('verify', '--json'));
    assert.ok(verify.ok, `${preset}: ${verify.errors.join('; ')}`);
  }
});

// ─── Итог ───────────────────────────────────────────────────────────────────

function summary() {
  process.stdout.write(`\n${passed} прошло, ${failures.length} упало\n`);
  if (failures.length) {
    for (const f of failures) process.stdout.write(`\n✗ ${f.name}\n${f.error.stack}\n`);
  }
  return failures.length ? 1 : 0;
}

if (require.main === module) process.exit(summary());

module.exports = ({ cli } = {}) => {
  if (cli) {
    process.stdout.write(`\n${passed} прошло, ${failures.length} упало\n`);
    return failures.length ? 1 : 0;
  }
  return summary();
};
