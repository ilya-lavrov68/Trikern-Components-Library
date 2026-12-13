/**
 * render.js — мини-шаблонизатор для templates/.
 *
 * Поддерживает:
 *   {{path.to.value}}            — подстановка (dot-path, пропуски -> "")
 *   {{#if cond}}…{{/if}}         — cond: path, "path === \"v\"", path, "!path", "a && b"
 *   {{#if cond}}…{{else}}…{{/if}}
 *   {{#each path}}…{{/each}}     — path: массив; внутри {{this}}, {{@index}}
 *
 * Вложенные блоки поддерживаются. Никакой логики сверх этого — специально.
 */

function getPath(obj, path) {
  if (path === 'this') return obj?.['this'] ?? '';
  if (path === '@index') return obj?.['@index'] ?? '';
  return path.split('.').reduce((acc, key) => {
    if (acc === null || acc === undefined) return undefined;
    if (Array.isArray(acc) && /^\d+$/.test(key)) return acc[Number(key)];
    return acc[key];
  }, obj);
}

/** Разворачивает {{...}} значения для путей и простых литералов. */
function resolveLiteral(expr, ctx) {
  const e = String(expr).trim();
  if (e === 'true') return true;
  if (e === 'false') return false;
  if (e === 'null' || e === 'undefined') return null;
  if (/^-?\d+(\.\d+)?$/.test(e)) return Number(e);
  if ((e.startsWith('"') && e.endsWith('"')) || (e.startsWith("'") && e.endsWith("'"))) {
    return e.slice(1, -1);
  }
  return getPath(ctx, e);
}

function isTruthy(v) {
  if (Array.isArray(v)) return v.length > 0;
  return Boolean(v);
}

/** Упрощённый парсер булевых выражений: ===, !==, !, &&, ||, includes(). */
function evalCondition(expr, ctx) {
  const e = String(expr).trim();
  const orParts = splitTop(e, '||');
  if (orParts.length > 1) return orParts.some((p) => evalCondition(p, ctx));
  const andParts = splitTop(e, '&&');
  if (andParts.length > 1) return andParts.every((p) => evalCondition(p, ctx));
  if (e.startsWith('!')) return !isTruthy(resolveLiteral(e.slice(1), ctx));
  const cmp = e.match(/^(.+?)\s*(===|!==|==|!=)\s*(.+)$/);
  if (cmp) {
    const left = resolveLiteral(cmp[1], ctx);
    const right = resolveLiteral(cmp[3], ctx);
    // eslint-disable-next-line eqeqeq
    const eq = left == right;
    return cmp[2] === '!==' || cmp[2] === '!=' ? !eq : eq;
  }
  const inc = e.match(/^(.+?)\.includes\((.+)\)$/);
  if (inc) {
    const arr = resolveLiteral(inc[1].replace(/\.includes$/, ''), ctx);
    const needle = resolveLiteral(inc[2], ctx);
    return Array.isArray(arr) && arr.includes(needle);
  }
  return isTruthy(resolveLiteral(e, ctx));
}

function splitTop(str, sep) {
  const parts = [];
  let depth = 0;
  let cur = '';
  let i = 0;
  while (i < str.length) {
    const ch = str[i];
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    if (depth === 0 && str.startsWith(sep, i)) {
      parts.push(cur);
      cur = '';
      i += sep.length;
      continue;
    }
    cur += ch;
    i += 1;
  }
  parts.push(cur);
  return parts.map((p) => p.trim()).filter(Boolean);
}

function findBlockEnd(src, start, openTag, closeTag) {
  let depth = 0;
  let i = start;
  while (i < src.length) {
    const nextOpen = src.indexOf(openTag, i);
    const nextClose = src.indexOf(closeTag, i);
    if (nextClose === -1) throw new Error(`Не найден ${closeTag}`);
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth += 1;
      i = nextOpen + openTag.length;
    } else if (depth === 0) {
      return nextClose;
    } else {
      depth -= 1;
      i = nextClose + closeTag.length;
    }
  }
  throw new Error(`Не найден ${closeTag}`);
}

/**
 * Что считаем плейсхолдером: {{path}}, {{#if …}}, {{#each …}}, {{/if}},
 * {{else}}, {{@index}}, {{this}}, тернарники и сравнения — но НЕ объектный
 * литерал из JSX вроде icons={{ success: <X /> }}.
 *
 * Правило: между {{ и }} не должно быть символов, которые в пути/выражении
 * невозможны: `:`, `=>`, `<`, `>`, `,`, `{`, `}`, `[`, `]`, точек с запятой.
 * Иначе это код, а не подстановка — оставляем как есть.
 */
// \p{L} — буквы любых алфавитов: в тернарниках бывают русские строки
const PLACEHOLDER_BODY = /^[\s\w\p{L}.$@#\/'"!?=()|&+\-*%^~,:]*$/u;

function looksLikePlaceholder(body) {
  if (body.includes('{{') || body.includes('}}')) return false;
  if (!PLACEHOLDER_BODY.test(body)) return false;

  const hasColon = body.includes(':');
  const hasQuestion = body.includes('?');
  const endsWithQuote = /["']\s*$/.test(body);

  // Объектный литерал из JSX: icons={{ success: <X /> }}. Двоеточие без
  // вопросительного знака — код, а не путь из контекста.
  if (hasColon && !hasQuestion) return false;

  // Объект с вложенной структурой: value={{ a: { b: 1 } }}.
  if (hasColon && /[;{}[\]]/.test(body)) return false;

  // Логические операторы и стрелки — всегда код.
  if (/&&|\|\||=>/.test(body)) return false;

  // Запятая: путь её не содержит (value={{ open, setOpen }}).
  if (body.includes(',')) return false;

  // `{ o: x ? "a" : "b" }` — объект: перед первым двоеточием стоит имя поля,
  // а `?` появляется только в значении. У настоящего тернарника (`a ? "x" : "y"`)
  // `?` стоит ДО первого двоеточия.
  if (hasColon && hasQuestion) {
    if (body.indexOf('?') > body.indexOf(':')) return false;
  }

  // Тернарник, заканчивающийся строкой: {{ a ? "да" : "нет" }} — выражение.
  if (hasColon && hasQuestion && endsWithQuote) return true;

  return true;
}

function render(src, ctx = {}) {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const next = src.indexOf('{{', i);
    if (next === -1) {
      out += src.slice(i);
      break;
    }
    const end = src.indexOf('}}', next);
    const body = end === -1 ? null : src.slice(next + 2, end);

    // JSX-контекст: `={{` открывает объект, а не подстановку. Это спасает
    // простые случаи вроде value={{ config }}, неотличимые от плейсхолдера.
    const precededByEquals = /=\s*$/.test(src.slice(Math.max(0, next - 3), next))

    // Не плейсхолдер — литерал (например, объект в JSX). Отдаём «{{» как есть.
    if (body === null || precededByEquals || !looksLikePlaceholder(body)) {
      out += src.slice(i, next + 2);
      i = next + 2;
      continue;
    }

    out += src.slice(i, next);
    const tag = body.trim();

    if (tag.startsWith('#if ')) {
      const close = findBlockEnd(src, end + 2, '{{#if ', '{{/if}}');
      const inner = src.slice(end + 2, close);
      const elseIdx = findTopElse(inner);
      const cond = evalCondition(tag.slice(4), ctx);
      if (elseIdx === -1) {
        if (cond) out += render(inner, ctx);
      } else {
        const truePart = inner.slice(0, elseIdx);
        const falsePart = inner.slice(elseIdx + '{{else}}'.length);
        out += render(cond ? truePart : falsePart, ctx);
      }
      i = close + '{{/if}}'.length;
      continue;
    }

    if (tag.startsWith('#each ')) {
      const close = findBlockEnd(src, end + 2, '{{#each ', '{{/each}}');
      const inner = src.slice(end + 2, close);
      const path = tag.slice(6).trim();
      const list = getPath(ctx, path);
      if (Array.isArray(list)) {
        list.forEach((item, index) => {
          out += render(inner, { ...ctx, this: item, '@index': index });
        });
      }
      i = close + '{{/each}}'.length;
      continue;
    }

    if (tag === 'else' || tag === '/if' || tag === '/each') {
      throw new Error(`Неожиданный тег {{${tag}}}`);
    }

    // Интерполяция
    if (tag.includes('?')) {
      // {{tech.framework === "next" ? "a" : "b"}} с отступом на тернарник не поддерживаем;
      // поддерживаем тернарник в простой форме.
      out += String(evalExpression(tag, ctx) ?? '');
    } else {
      const value = getPath(ctx, tag);
      out += value === undefined || value === null ? '' : String(value);
    }
    i = end + 2;
  }
  return out;
}

function findTopElse(inner) {
  let depth = 0;
  for (let i = 0; i < inner.length; i += 1) {
    if (inner.startsWith('{{#if ', i) || inner.startsWith('{{#each ', i)) depth += 1;
    else if (inner.startsWith('{{/if}}', i) || inner.startsWith('{{/each}}', i)) depth -= 1;
    else if (depth === 0 && inner.startsWith('{{else}}', i)) return i;
  }
  return -1;
}

/** Простое тернарное выражение `cond ? a : b` (одноуровневое). */
function evalExpression(expr, ctx) {
  const q = splitTopTernary(expr);
  if (!q) {
    // возьмём значение по пути
    return getPath(ctx, expr.trim());
  }
  return evalCondition(q.cond, ctx) ? evalLiteral(q.a, ctx) : evalLiteral(q.b, ctx);
}

function evalLiteral(raw, ctx) {
  const e = raw.trim();
  if ((e.startsWith('"') && e.endsWith('"')) || (e.startsWith("'") && e.endsWith("'"))) return e.slice(1, -1);
  return getPath(ctx, e);
}

function splitTopTernary(expr) {
  let depth = 0;
  let qIdx = -1;
  let cIdx = -1;
  for (let i = 0; i < expr.length; i += 1) {
    const ch = expr[i];
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    if (depth === 0 && ch === '?' && qIdx === -1) qIdx = i;
    else if (depth === 0 && ch === ':' && qIdx !== -1 && cIdx === -1) cIdx = i;
  }
  if (qIdx === -1 || cIdx === -1) return null;
  return { cond: expr.slice(0, qIdx), a: expr.slice(qIdx + 1, cIdx), b: expr.slice(cIdx + 1) };
}

/** Проверка: остались ли незаполненные плейсхолдеры. */
function findPlaceholders(rendered) {
  const re = /\{\{[^}]*\}\}/g;
  return rendered.match(re) ?? [];
}

module.exports = { render, findPlaceholders, evalCondition, getPath };
