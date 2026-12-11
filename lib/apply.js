/**
 * apply.js — применения ответов к брифу и переходы машины состояний.
 *
 * Единая точка: `brandbook answer <id> "<текст>"` вызывает applyAnswer,
 * который валидирует, патчит brief, отмечает вопрос в state и логирует.
 */

const { getQuestion, checkStopOrHint } = require('./catalog');
const { validateAnswer } = require('./validate');
const { saveBrief, loadBrief, markAnswer, loadState, saveState, logEntry } = require('./state');

function applyAnswer(root, { questionId, text, mode = null, block = null }) {
  const q = getQuestion(questionId);
  if (!q) return { ok: false, error: `Неизвестный вопрос: ${questionId}` };

  const result = validateAnswer(questionId, text);
  if (!result.ok) {
    logEntry(root, 'уточнение', `${questionId}: «${text}» → ${result.error}`);
    return { ok: false, question: q, error: result.error };
  }

  let brief = null;
  if (result.patch && Object.keys(result.patch).length) {
    brief = saveBrief(root, result.patch);
  } else {
    brief = loadBrief(root);
  }

  const assumed = [...(result.assumed ?? [])];
  const warnings = [...(result.warnings ?? [])];
  if (q.skip && result.skipped) assumed.push(q.skip);

  // Для вопросов, где патч пустой (skip), явно помечаем поле в _meta.assumed.
  let nextState;
  if (assumed.length || warnings.length) {
    const meta = brief._meta ?? {};
    nextState = saveBrief(root, {
      _meta: {
        assumed: [...new Set([...(meta.assumed ?? []), ...assumed])],
        warnings: [...new Set([...(meta.warnings ?? []), ...warnings])],
      },
    });
  }

  nextState = markAnswer(root, {
    question: questionId,
    block: block ?? q.block,
    status: result.skipped ? 'skipped' : 'answered',
    note: result.note ?? '',
    assumed,
  });

  if (mode) nextState = saveState(root, { mode });

  const logText = result.skipped
    ? `${questionId} — пропущено («${text}»), применены дефолты`
    : `${questionId} — «${text}» → ${result.note ?? 'принято'}`;
  logEntry(root, result.skipped ? 'пропуск' : 'ответ', logText);
  if (warnings.length) warnings.forEach((w) => logEntry(root, 'предупреждение', w));

  return {
    ok: true,
    question: q,
    skipped: Boolean(result.skipped),
    note: result.note ?? '',
    warnings,
    assumed,
    state: nextState,
    brief: nextState.brief,
  };
}

/** Сообщение пользователя: стоп-фраза или очередной ответ? */
function handleMessage(root, text) {
  const stop = checkStopOrHint(text);
  if (stop.matched) {
    logEntry(root, 'стоп-фраза', text);
    return { kind: 'stop', remainder: stop.remainder };
  }
  if (stop.hint) {
    logEntry(root, 'почти-стоп', text);
    return { kind: 'almost', message: 'Чтобы закончить опрос и перейти к генерации, напишите «всё хватит».' };
  }
  return { kind: 'answer' };
}

/** Переключает фазу после стоп-фразы (INTERVIEW → SUMMARY). */
function acceptStop(root) {
  const state = loadState(root);
  if (!state) return { ok: false, error: 'Нет интервью. Начните с brandbook init.' };
  const next = saveState(root, { phase: 'SUMMARY', pendingClarification: null });
  logEntry(root, 'фаза', 'INTERVIEW → SUMMARY (получена стоп-фраза)');
  return { ok: true, state: next };
}

module.exports = { applyAnswer, handleMessage, acceptStop };
