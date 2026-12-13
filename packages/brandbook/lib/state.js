/**
 * state.js — файловая машина состояний интервью.
 *
 * Проблема, которую решает модуль: в длинном диалоге агент теряет, на каком
 * вопросе остановился. Решение — состояние лежит в `.brandbook/state.json`
 * в проекте пользователя, и агент перечитывает его перед каждым вопросом.
 */

const path = require('node:path');
const fs = require('node:fs');
const { normalizeBrief } = require('./brief');
const { readJson, writeJson, ensureBrandbook, readText, writeText } = require('./fsutil');

const PHASES = ['INIT', 'INTERVIEW', 'SUMMARY', 'GENERATE', 'DONE'];

const EMPTY_STATE = {
  version: 1,
  phase: 'INIT',
  mode: 'single',
  currentBlock: null,
  currentQuestion: null,
  answered: [],
  skipped: [],
  pendingClarification: null,
  assumptions: [],
  startedAt: null,
  updatedAt: null,
};

function statePath(root) {
  return path.join(root, '.brandbook', 'state.json');
}

function briefPath(root) {
  return path.join(root, '.brandbook', 'brief.json');
}

function loadState(root) {
  const raw = readJson(statePath(root));
  if (!raw) return null;
  const state = { ...EMPTY_STATE, ...raw };
  if (raw.phase === 'INTERVIEW' && !state.startedAt) state.startedAt = raw.updatedAt;
  return state;
}

function saveState(root, patch) {
  ensureBrandbook(root);
  const prev = loadState(root) ?? { ...EMPTY_STATE };
  const next = { ...prev, ...patch, updatedAt: new Date().toISOString() };
  next.version = 1;
  if (!PHASES.includes(next.phase)) throw new Error(`Неизвестная фаза: ${next.phase}`);
  // INIT живёт только до первого ответа/утверждённого режима: интервью началось.
  if (next.phase === 'INIT' && (next.answered.length > 0 || next.currentQuestion || patch.mode)) {
    next.phase = 'INTERVIEW';
  }
  writeJson(statePath(root), next);
  return next;
}

function loadBrief(root, { normalized = true } = {}) {
  const raw = readJson(briefPath(root), {});
  return normalized ? normalizeBrief(raw) : raw;
}

function saveBrief(root, partial) {
  ensureBrandbook(root);
  const prevRaw = readJson(briefPath(root), {}) ?? {};
  // Глубокое слияние на уровне сырых данных: null в patch означает «сбросить к дефолту»,
  // поэтому undefined-поля просто не задаются вызывающей стороной.
  const merged = mergeRaw(prevRaw, partial);
  writeJson(briefPath(root), merged);
  return normalizeBrief(merged);
}

function mergeRaw(base, patch) {
  if (patch === null || patch === undefined) return base;
  if (Array.isArray(patch)) return patch;
  if (typeof patch !== 'object') return patch;
  const out = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    out[key] = value !== null && typeof value === 'object' && !Array.isArray(value)
      ? mergeRaw(base?.[key] ?? {}, value)
      : value;
  }
  return out;
}

/** Пометить вопрос как отвеченный/пропущенный и запомнить, куда идти дальше. */
function markAnswer(root, { question, block, status = 'answered', note = '', assumed = [] }) {
  const state = loadState(root) ?? { ...EMPTY_STATE };
  const drop = (list) => list.filter((q) => q !== question);
  const answered = status === 'answered' ? [...new Set([...drop(state.answered), question])] : drop(state.answered);
  const skipped = status === 'skipped' ? [...new Set([...drop(state.skipped), question])] : drop(state.skipped);
  const assumptions = [...new Set([...(state.assumptions ?? []), ...assumed])];
  return saveState(root, {
    answered,
    skipped,
    assumptions,
    currentBlock: block ?? state.currentBlock,
    currentQuestion: question,
    pendingClarification: null,
    ...(note ? { lastNote: note } : {}),
  });
}

/** Текущий статус в одну строку — то, что агент вставляет после каждого вопроса. */
function progressLine(state, catalog) {
  const total = catalog ? catalog.listQuestions().length : null;
  const elapsedMin = state.startedAt
    ? Math.round((Date.now() - new Date(state.startedAt).getTime()) / 60000)
    : 0;
  const n = state.answered.length + state.skipped.length;
  const totalPart = total ? ` / ${total}` : '';
  const q = state.currentQuestion ?? '—';
  return `Прогресс · ${state.phase} · вопрос ${q} · отвечено ${n}${totalPart} (пропущено ${state.skipped.length}) · ${elapsedMin} мин`;
}

// ─── Журнал (transcript) ─────────────────────────────────────────────────────

function transcriptPath(root) {
  return path.join(root, '.brandbook', 'transcript.md');
}

/** Добавляет строку в журнал интервью (время · тип · текст). */
function logEntry(root, kind, text) {
  ensureBrandbook(root);
  const file = transcriptPath(root);
  const ts = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const line = `- [${ts}] **${kind}**: ${String(text).replace(/\n+/g, ' ').trim()}`;
  const exists = fs.existsSync(file);
  if (!exists) writeText(file, `# Журнал интервью\n\n${line}\n`);
  else fs.appendFileSync(file, `${line}\n`, 'utf8');
  return file;
}

function getTranscript(root) {
  return readText(transcriptPath(root), '');
}

// ─── Блокировка повторной генерации ─────────────────────────────────────────

function lockPath(root, name = 'generate.lock') {
  return path.join(root, '.brandbook', name);
}

function acquireLock(root) {
  ensureBrandbook(root);
  const file = lockPath(root);
  try {
    fs.writeFileSync(file, String(Date.now()), { flag: 'wx' });
    return { ok: true, file };
  } catch {
    return { ok: false, file };
  }
}

function releaseLock(root) {
  try {
    fs.unlinkSync(lockPath(root));
  } catch {
    /* noop */
  }
}

module.exports = {
  PHASES,
  EMPTY_STATE,
  statePath,
  briefPath,
  loadState,
  saveState,
  loadBrief,
  saveBrief,
  markAnswer,
  progressLine,
  transcriptPath,
  logEntry,
  getTranscript,
  acquireLock,
  releaseLock,
};
