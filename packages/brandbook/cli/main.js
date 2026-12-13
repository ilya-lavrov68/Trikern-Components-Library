#!/usr/bin/env node
/**
 * brandbook CLI — интервью и генерация дизайн-системы.
 *
 * Основные команды:
 *   brandbook init [--stack vite|next] [--pm npm|pnpm|bun] [--force]
 *   brandbook status [--json]
 *   brandbook next [--json]
 *   brandbook answer <B2.1> "<ответ>"
 *   brandbook stop
 *   brandbook brief [--markdown|--json]
 *   brandbook generate [--force] [--dry-run]
 *   brandbook verify [--json]
 *   brandbook doctor
 *   brandbook import figma --file <fileKey> [--apply]
 *   brandbook sample [--preset fintech|organic|editorial]
 *   brandbook upgrade [--from <path>]
 *   brandbook selftest
 */

const fs = require('node:fs');
const path = require('node:path');

const { style, out, err, json, table, parseArgs, readJsonFile } = require('./io');
const { findProjectRoot, brandbookDir, isGitRepo } = require('../lib/fsutil');
const {
  loadState, saveState, loadBrief, saveBrief, progressLine, getTranscript,
} = require('../lib/state');
const catalog = require('../lib/catalog');
const { briefToMarkdown, diffBrief } = require('../lib/brief');

const VERSION = require(path.join(__dirname, '..', 'package.json')).version;

// ────────────────────────────────────────────────────────────────────────────
// init
// ────────────────────────────────────────────────────────────────────────────

function cmdInit(root, flags) {
  const existing = loadState(root);
  if (existing && !flags.force) {
    out(style.yellow(`Интервью уже идёт: фаза ${existing.phase}.`));
    out(style.dim('Продолжайте: brandbook status · сброс: brandbook init --force'));
    return 0;
  }
  const dir = brandbookDir(root);
  fs.mkdirSync(dir, { recursive: true });

  saveState(root, {
    phase: 'INIT',
    mode: flags.mode === 'block' ? 'block' : 'single',
    currentBlock: null,
    currentQuestion: null,
    answered: [],
    skipped: [],
    pendingClarification: null,
    assumptions: [],
    startedAt: new Date().toISOString(),
  });
  saveBrief(root, {
    tech: {
      ...(flags.stack ? { framework: flags.stack === 'next' ? 'next' : 'vite' } : {}),
      ...(flags.pm ? { pm: String(flags.pm) } : {}),
    },
    _meta: { assumed: [], skipped: [], warnings: [], answered: [] },
  });

  const gitignore = path.join(root, '.gitignore');
  const entry = '.brandbook/backup/';
  if (fs.existsSync(gitignore)) {
    const current = fs.readFileSync(gitignore, 'utf8');
    if (!current.split('\n').includes(entry)) fs.appendFileSync(gitignore, `${current.endsWith('\n') ? '' : '\n'}${entry}\n`);
  }

  out(style.green('✓') + ' Интервью создано: .brandbook/{state,brief}.json');
  out(style.dim(`Проект: ${root}${isGitRepo(root) ? ' (git)' : ''}`));
  out('');
  out(style.bold('С чего начать:') + ' покажите пользователю приветствие из references/interview.md (INIT)');
  out(`и задайте первый вопрос: ${style.cyan('brandbook next')}`);
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
// status / next
// ────────────────────────────────────────────────────────────────────────────

function renderStatus(root, flags) {
  const state = loadState(root);
  if (!state) {
    if (flags.json) {
      json({ initialized: false, phase: 'none' });
      return 0;
    }
    out(style.yellow('Интервью не начато.'));
    out(`Запустите: ${style.cyan('brandbook init')}`);
    return 1;
  }
  const brief = loadBrief(root);
  const st = catalog.stats(state);
  const step = catalog.nextStep(state);
  const blocks = catalog.listBlocks().map((b) => {
    const qs = b.questions;
    const done = qs.filter((q) => state.answered.includes(q.id)).length;
    const skipped = qs.filter((q) => state.skipped.includes(q.id)).length;
    const status = done + skipped === qs.length ? style.green('✓') : state.currentBlock === b.id ? style.cyan('→') : style.dim('·');
    return [status, `${b.id} ${b.title}`, `${done + skipped}/${qs.length}`, skipped ? style.dim(`пропущено ${skipped}`) : ''];
  });

  if (flags.json) {
    json({
      initialized: true,
      phase: state.phase,
      mode: state.mode,
      currentBlock: state.currentBlock,
      currentQuestion: state.currentQuestion,
      progress: st,
      next: step,
      updatedAt: state.updatedAt,
      brand: brief.brand?.name ?? '',
    });
    return 0;
  }

  out(style.bold(`Brandbook · фаза ${state.phase} · режим ${state.mode}`));
  out(style.dim(progressLine(state, catalog)));
  out('');
  table(blocks, ['', 'Блок', 'Готово', '']);
  out('');
  if (st.criticalPending.length) {
    out(style.yellow(`★ Критичные без ответа: ${st.criticalPending.join(', ')}`));
  }
  out(style.bold('Дальше: ') + step.message);
  return 0;
}

function renderNext(root, flags) {
  const state = loadState(root);
  if (!state) {
    if (flags.json) json({ initialized: false });
    else out(style.yellow('Интервью не начато: brandbook init'));
    return 1;
  }
  const step = catalog.nextStep(state);
  const st = catalog.stats(state);

  if (flags.json) {
    json({
      action: step.action,
      message: step.message,
      question: step.question ?? null,
      progress: st,
      mode: state.mode,
      block: step.block ?? null,
    });
    return 0;
  }

  if (step.action === 'ask-block') {
    out(style.dim(`Блок ${step.block} · режим block · ${st.answered + st.skipped}/${st.total}`));
    out('');
    step.questions.forEach((q, i) => {
      out(`${style.bold(`${i + 1}. ${q.id}`)} ${q.critical ? style.magenta('★') : ''} ${q.prompt}`);
      if (q.options?.length) q.options.forEach((opt) => out(`     ${style.dim('·')} ${opt.label}`));
      out('');
    });
    out(style.dim('На каждый ответ: brandbook answer <id> "<ответ>" (неотвеченные — переспросить один раз)'));
  } else if (step.question) {
    const q = step.question;
    out(style.dim(`Блок ${q.block} · ${q.blockTitle} · ${st.answered + st.skipped}/${st.total}`));
    out('');
    out(`${style.bold(q.id)} ${q.critical ? style.magenta('★') : ''} ${q.prompt}`);
    if (q.options?.length) {
      out('');
      q.options.forEach((opt, i) => out(`  ${style.dim(`${i + 1}.`)} ${opt.label}`));
    }
    out('');
    out(style.dim(`Ответ: brandbook answer ${q.id} "<ответ>"`));
  } else {
    out(style.bold(step.message));
  }
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
// answer / stop
// ────────────────────────────────────────────────────────────────────────────

function cmdAnswer(root, args, flags) {
  const state = loadState(root);
  if (!state) {
    err(style.red('Интервью не начато. brandbook init'));
    return 1;
  }
  const questionId = args[0] ?? flags.question;
  let text = args.slice(1).join(' ');
  if (!text && flags.text) text = flags.text;
  if (!text) {
    err(style.red('Нужен текст ответа: brandbook answer B2.1 "#2563EB"'));
    return 1;
  }
  if (!questionId) {
    err(style.red('Нужен id вопроса: brandbook answer B2.1 "#2563EB"'));
    return 1;
  }

  const message = require('../lib/apply').handleMessage(root, text);
  if (message.kind === 'stop') {
    out(style.yellow('Это стоп-фраза. Сначала сохраните остаток ответа (если есть), затем: brandbook stop'));
    if (message.remainder) out(`Остаток: «${message.remainder}»`);
    return 2;
  }

  const res = require('../lib/apply').applyAnswer(root, { questionId, text, mode: flags.mode });
  if (!res.ok) {
    err(style.red(`✗ ${res.error}`));
    if (res.question?.options?.length) {
      out(style.dim('Варианты:'));
      res.question.options.forEach((o) => out(`  · ${o.label}`));
    }
    return 1;
  }

  out(style.green('✓ Принято') + (res.skipped ? style.dim(` (пропущено, дефолт)`) : '') + (res.note ? style.dim(` — ${res.note}`) : ''));
  res.warnings.forEach((w) => out(style.yellow(`⚠ ${w}`)));
  if (flags.json) {
    json({ ok: true, brief: res.brief, state: res.state });
    return 0;
  }
  const next = catalog.nextStep(res.state);
  if (next.question) {
    out('');
    out(style.dim(`Следующий: ${next.question.id} — ${next.question.prompt.slice(0, 90)}…`));
  } else {
    out('');
    out(style.bold('Все вопросы пройдены. Напомните про стоп-фразу «всё хватит».'));
  }
  return 0;
}

function cmdStop(root) {
  const res = require('../lib/apply').acceptStop(root);
  if (!res.ok) {
    err(style.red(res.error));
    return 1;
  }
  const brief = loadBrief(root);
  out(style.green('✓ Фаза: SUMMARY.'));
  out(style.dim('Покажите бриф (brandbook brief --markdown), затем: brandbook generate'));
  out('');
  out(briefToMarkdown(brief));
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
// brief
// ────────────────────────────────────────────────────────────────────────────

function cmdBrief(root, args, flags) {
  const brief = loadBrief(root);
  const current = args[0] ? brief[catalog_blockOrField(args[0])] : brief;

  if (flags.json) {
    json(brief);
    return 0;
  }
  if (flags.set || args[0] === 'set') {
    const key = flags.set !== true ? flags.set : args[1];
    const value = (flags.set !== true ? args : args.slice(2)).join(' ');
    if (!key || value === undefined || value === '') {
      err(style.red('Формат: brandbook brief --set color.primary "#2F6B3B"'));
      return 1;
    }
    const { validateField } = require('../lib/validate');
    const check = validateField(key, value);
    if (!check.ok) {
      err(style.red(`✗ ${check.error}`));
      return 1;
    }
    const next = saveBrief(root, pathToPatch(key, check.value ?? coerce(value)));
    out(style.green(`✓ ${key} = ${JSON.stringify(check.value ?? coerce(value))}`));
    if (next._meta?.warnings?.length) next._meta.warnings.slice(-2).forEach((w) => out(style.yellow(`⚠ ${w}`)));
    return 0;
  }
  if (flags.markdown || !args.length) {
    out(briefToMarkdown(brief));
    return 0;
  }
  const value = args[0].split('.').reduce((a, k) => (a == null ? a : a[k]), brief);
  if (value === undefined) {
    err(style.red(`Нет поля ${args[0]}. Показятcя доступные: brandbook brief --json`));
    return 1;
  }
  out(typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value));
  return 0;
}

const catalog_blockOrField = (s) => s;

function pathToPatch(dotted, value) {
  const keys = dotted.split('.');
  const patch = {};
  let cur = patch;
  keys.forEach((k, i) => {
    if (i === keys.length - 1) cur[k] = value;
    else {
      cur[k] = {};
      cur = cur[k];
    }
  });
  return patch;
}

function coerce(raw) {
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (raw === 'null') return null;
  if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
  if (raw.startsWith('[') || raw.startsWith('{')) {
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }
  return raw;
}

// ────────────────────────────────────────────────────────────────────────────
// generate / verify
// ────────────────────────────────────────────────────────────────────────────

function cmdGenerate(root, flags) {
  const report = require('../lib/generate').generate({
    root,
    force: Boolean(flags.force),
    dryRun: Boolean(flags['dry-run']),
  });

  if (flags.json) {
    json(report);
    return report.ok ? 0 : 1;
  }
  if (!report.ok) {
    err(style.red(`✗ ${report.error}`));
    return 1;
  }
  const icons = { created: style.green('+'), updated: style.cyan('~'), 'backed-up': style.yellow('!'), unchanged: style.dim('=') };
  out(style.bold(report.dryRun ? 'Сухой прогон (файлы не записаны)' : 'Дизайн-система сгенерирована'));
  table(report.files.map((f) => [icons[f.action] ?? '?', f.path, actionLabel(f.action)]), ['', 'Файл', 'Статус']);
  if (report.warnings.length) {
    out('');
    report.warnings.forEach((w) => out(style.yellow(`⚠ ${w}`)));
  }
  out('');
  out(style.bold('Установить зависимости:'));
  out(style.cyan(report.install));
  return 0;
}

function actionLabel(action) {
  return { created: 'создан', updated: 'обновлён', 'backed-up': 'сохранён ваш (бэкап готов)', unchanged: 'без изменений' }[action] ?? action;
}

function cmdVerify(root, flags) {
  const res = require('../lib/verify').verify({ root });
  if (flags.json) {
    json(res);
    return res.ok ? 0 : 1;
  }
  if (res.ok) out(style.green('✓ Проверка пройдена'));
  else out(style.red(`✗ Проблемы: ${res.errors.length}`));
  res.errors.forEach((e) => out(style.red(`  ✗ ${e}`)));
  (res.warnings ?? []).forEach((w) => out(style.yellow(`  ⚠ ${w}`)));
  if (flags.verbose) res.info.forEach((i) => out(style.dim(`  ✓ ${i}`)));
  return res.ok ? 0 : 1;
}

// ────────────────────────────────────────────────────────────────────────────
// doctor
// ────────────────────────────────────────────────────────────────────────────

function cmdDoctor(root) {
  const rows = [];
  rows.push(['node', process.version, Number(process.versions.node.split('.')[0]) >= 18 ? style.green('ok') : style.red('нужен ≥18.17')]);
  rows.push(['директория', root, '']);
  const hasPkg = fs.existsSync(path.join(root, 'package.json'));
  rows.push(['package.json', hasPkg ? 'найден' : 'нет', hasPkg ? '' : style.yellow('CLI будет писать в текущую папку')]);
  for (const f of ['package.json', 'tsconfig.json', 'vite.config.ts', 'next.config.js', 'next.config.mjs', 'src', 'app']) {
    if (fs.existsSync(path.join(root, f))) rows.push([f, 'есть', '']);
  }
  const state = loadState(root);
  rows.push(['.brandbook', state ? `фаза ${state.phase}` : 'не создан', state ? '' : style.dim('brandbook init')]);
  const globals = ['src/styles/globals.css', 'src/app/globals.css', 'app/globals.css'].find((p) => fs.existsSync(path.join(root, p)));
  rows.push(['globals.css', globals ?? 'нет', globals ? '' : style.dim('будет создан при generate')]);
  const tw = ['package.json']
    .filter((p) => fs.existsSync(path.join(root, p)))
    .map((p) => {
      try {
        const pkg = JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
        return pkg.devDependencies?.tailwindcss ?? pkg.dependencies?.tailwindcss ?? null;
      } catch {
        return null;
      }
    })[0];
  rows.push(['tailwindcss', tw ?? 'нет в package.json', tw ? '' : style.yellow('сгенерируйте зависимости (brandbook generate)')]);
  rows.push(['figma token', process.env.BRANDBOOK_FIGMA_TOKEN ? 'задан' : 'не задан', '']);
  table(rows, ['Проверка', 'Значение', '']);
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
// import figma
// ────────────────────────────────────────────────────────────────────────────

async function cmdImportFigma(root, flags) {
  const { fetchVariables, mapVariablesResponse, toBriefPatch, tokenFromEnv } = require('../lib/figma');
  const token = flags.token ?? tokenFromEnv();
  if (!flags.file) {
    err(style.red('Нужен --file <fileKey> (из ссылки figma.com/file/<fileKey>/…).'));
    return 1;
  }
  try {
    out(style.dim('Запрашиваю переменные Figma…'));
    const payload = await fetchVariables({ fileKey: flags.file, token });
    const mapped = mapVariablesResponse(payload);
    out(style.green(`✓ Найдено переменных: ${mapped.stats.total}, распознано: ${mapped.stats.matched}`));
    if (Object.keys(mapped.colors).length) {
      out('');
      out(style.bold('Цвета:'));
      for (const [k, v] of Object.entries(mapped.colors)) {
        if (k.endsWith('Scale')) continue;
        out(`  ${k} = ${v}`);
      }
    }
    if (mapped.fonts && Object.keys(mapped.fonts).length) {
      out(style.bold('Шрифты:'));
      for (const [k, v] of Object.entries(mapped.fonts)) out(`  ${k} = ${v}`);
    }
    if (mapped.radius) out(`  radius = ${mapped.radius}`);
    if (mapped.skipped.length) {
      out('');
      out(style.yellow(`⚠ Пропущено ${mapped.skipped.length}:`));
      mapped.skipped.slice(0, 10).forEach((s) => out(style.dim(`  · ${s.name} — ${s.reason}`)));
    }
    const patch = toBriefPatch(mapped);
    if (flags.apply) {
      saveBrief(root, patch);
      const state = loadState(root);
      if (state) saveState(root, { phase: state.phase === 'INIT' ? 'INTERVIEW' : state.phase });
      out(style.green('✓ Записано в .brandbook/brief.json'));
    } else {
      out('');
      out(style.dim('Это предпросмотр. Применить: --apply'));
      if (flags.json) json(patch);
    }
    return 0;
  } catch (e) {
    err(style.red(`✗ ${e.message}`));
    return 1;
  }
}

// ────────────────────────────────────────────────────────────────────────────
// sample
// ────────────────────────────────────────────────────────────────────────────

const PRESETS = {
  fintech: {
    brand: { name: 'Nordbank', description: 'Диджитал-банк для предпринимателей', audience: 'B2B, 25–45', traits: ['надёжный', 'строгий', 'быстрый'] },
    color: { primary: '#0F4C81', accent: '#F59E0B', neutral: 'cool', darkMode: 'optional' },
    typography: { heading: 'Manrope', body: 'Manrope', mono: 'JetBrains Mono' },
    shape: { radiusStyle: 'moderate', shadow: 'soft' },
    button: { motion: 'darken' },
    card: { style: 'outline' },
    tech: { framework: 'vite', tailwind: 4 },
  },
  organic: {
    brand: { name: 'Тайга', description: 'Сервис бронирования эко-туров', audience: 'B2C, 25–45', traits: ['дружелюбный', 'природный', 'спокойный'] },
    color: { primary: '#2F6B3B', accent: '#E9A23B', neutral: 'warm', darkMode: 'optional' },
    typography: { heading: 'Merriweather', body: 'Source Sans 3' },
    shape: { radiusStyle: 'soft', shadow: 'soft' },
    card: { style: 'shadow', padding: 'spacious' },
  },
  editorial: {
    brand: { name: 'Контур', description: 'Онлайн-журнал о дизайне', audience: 'B2C, 20–40', traits: ['интеллектуальный', 'строгий', 'минималистичный'] },
    color: { primary: '#111111', accent: '#D7263D', neutral: 'pure', darkMode: 'optional' },
    typography: { heading: 'Playfair Display', body: 'Inter' },
    shape: { radiusStyle: 'sharp', shadow: 'none' },
    card: { style: 'outline' },
  },
};

function cmdSample(root, flags) {
  const name = flags.preset ?? 'organic';
  const preset = PRESETS[name];
  if (!preset) {
    err(style.red(`Нет пресета «${name}». Доступны: ${Object.keys(PRESETS).join(', ')}`));
    return 1;
  }
  const { normalizeBrief } = require('../lib/brief');
  const brief = normalizeBrief(preset);
  const bd = brandbookDir(root);
  fs.mkdirSync(bd, { recursive: true });
  fs.writeFileSync(path.join(bd, 'brief.json'), `${JSON.stringify(brief, null, 2)}\n`);
  const questions = catalog.listQuestions();
  const answered = questions.map((q) => q.id);
  saveState(root, {
    phase: 'SUMMARY',
    answered,
    skipped: [],
    startedAt: new Date().toISOString(),
  });
  out(style.green(`✓ Сэмпл «${name}» записан: .brandbook/brief.json (фаза SUMMARY)`));
  out(style.dim('Дальше: brandbook generate'));
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
// upgrade / selftest
// ────────────────────────────────────────────────────────────────────────────

function cmdUpgrade(root, flags) {
  const from = flags.from ? path.resolve(flags.from) : path.join(__dirname, '..');
  const src = path.join(from, 'templates');
  if (!fs.existsSync(src)) {
    err(style.red(`Не найдены шаблоны: ${src}`));
    return 1;
  }
  const dest = path.join(root, '.brandbook', 'templates');
  const { copyDir } = require('../lib/fsutil');
  fs.rmSync(dest, { recursive: true, force: true });
  copyDir(src, dest);
  out(style.green(`✓ Шаблоны обновлены: ${path.relative(root, dest)}`));
  out(style.dim('Перегенерация: brandbook generate (ваши правки сохранятся в .brandbook/backup/)'));
  return 0;
}

function cmdSelftest() {
  const run = require('../tests/run');
  return run({ cli: true });
}

function cmdMode(root, value) {
  const mode = value === 'block' ? 'block' : value === 'single' ? 'single' : null;
  if (!mode) {
    err(style.red('Режим: single или block'));
    return 1;
  }
  const state = loadState(root);
  if (!state) {
    err(style.red('Интервью не начато: brandbook init'));
    return 1;
  }
  saveState(root, { mode });
  out(style.green(`✓ Режим интервью: ${mode}`));
  return 0;
}

function cmdTranscript(root) {
  const text = getTranscript(root);
  out(text || style.dim('Журнал пуст.'));
  return 0;
}

function cmdDiff(root, flags) {
  const current = loadBrief(root, { normalized: false });
  const prev = flags.from ? readJsonFile(path.resolve(flags.from)) : null;
  if (!prev) {
    err(style.red('Нужен --from <json> (предыдущий бриф).'));
    return 1;
  }
  const diff = diffBrief(prev, current);
  if (!diff.length) {
    out(style.dim('Изменений нет.'));
    return 0;
  }
  table(diff.map((d) => [d.path, JSON.stringify(d.from), JSON.stringify(d.to)]), ['Поле', 'Было', 'Стало']);
  return 0;
}

// ────────────────────────────────────────────────────────────────────────────
// main
// ────────────────────────────────────────────────────────────────────────────

const HELP = `${style.bold(`brandbook ${VERSION}`)} — дизайн-система из брендбука

${style.bold('Интервью:')}
  init [--stack vite|next] [--pm npm] [--force]   создать .brandbook/
  status [--json]                                 фаза, прогресс по блокам
  next [--json]                                   следующий вопрос (или следующее действие)
  answer <B2.1> "<ответ>"                         сохранить ответ
  stop                                            стоп-фраза «всё хватит» → SUMMARY
  brief [--markdown|--json] [<поле>]              бриф
  brief --set <поле> <значение>                   точечная правка брифа
  mode single|block                               режим интервью
  transcript                                      журнал интервью

${style.bold('Генерация:')}
  generate [--force] [--dry-run]                  собрать файлы дизайн-системы
  verify [--json] [--verbose]                     проверить результат
  upgrade [--from <path>]                         обновить шаблоны в .brandbook/

${style.bold('Прочее:')}
  doctor                                          окружение и стек проекта
  sample [--preset fintech|organic|editorial]     демо-бриф для теста
  import figma --file <fileKey> [--apply]         токены из Figma Variables
  diff --from <brief.json>                        что изменилось в брифе
  selftest                                        внутренние тесты

${style.dim('Скилл и протокол: SKILL.md · references/*.md')}`;

async function main(argv) {
  const args = parseArgs(argv);
  const command = args._[0];
  const root = findProjectRoot(process.cwd());
  const flags = args.flags;
  const rest = args._.slice(1);

  if (!command || command === 'help' || flags.help) {
    out(HELP);
    return 0;
  }
  if (command === 'version' || flags.version) {
    out(VERSION);
    return 0;
  }

  switch (command) {
    case 'init':
      return cmdInit(root, flags);
    case 'status':
      return renderStatus(root, flags);
    case 'next':
      return renderNext(root, flags);
    case 'answer':
      return cmdAnswer(root, rest, flags);
    case 'stop':
      return cmdStop(root);
    case 'brief':
      return cmdBrief(root, rest, flags);
    case 'generate':
      return cmdGenerate(root, flags);
    case 'verify':
      return cmdVerify(root, flags);
    case 'doctor':
      return cmdDoctor(root);
    case 'import':
      if (rest[0] === 'figma') return cmdImportFigma(root, flags);
      err(style.red('Поддерживается: brandbook import figma --file <fileKey>'));
      return 1;
    case 'sample':
      return cmdSample(root, flags);
    case 'upgrade':
      return cmdUpgrade(root, flags);
    case 'mode':
      return cmdMode(root, rest[0] ?? flags.mode);
    case 'transcript':
      return cmdTranscript(root);
    case 'diff':
      return cmdDiff(root, flags);
    case 'selftest':
      return cmdSelftest();
    default:
      err(style.red(`Неизвестная команда: ${command}`));
      out(HELP);
      return 1;
  }
}

module.exports = { main };

if (require.main === module) {
  main(process.argv.slice(2))
    .then((code) => process.exit(typeof code === 'number' ? code : 0))
    .catch((e) => {
      err(style.red(`\n✗ ${e.stack ?? e.message}`));
      process.exit(1);
    });
}
