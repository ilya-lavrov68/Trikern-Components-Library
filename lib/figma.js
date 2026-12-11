/**
 * figma.js — импорт токенов из Figma Variables (REST API).
 *
 * Figma-токен: <ваш personal access token> (scope: file_variables:read).
 * Токен НЕ пишется в файлы и не логируется.
 *
 *   BRANDBOOK_FIGMA_TOKEN=figd_xxx brandbook import figma --file <fileKey>
 *
 * Берём переменные, чьи имена начинаются с color/ (color/primary, color/brand/600…)
 * и типы COLOR. Мэппинг имён:
 *   color/primary            -> color.primary
 *   color/brand/600          -> brandScale[600] (используется как primary)
 *   color/semantic/success   -> color.semantic.success
 *   typography/heading       -> typography.heading (строка)
 *   radius                   -> shape.radius (число в px)
 */

const axiosless = require('./http');

const API = 'https://api.figma.com';

function tokenFromEnv() {
  return process.env.BRANDBOOK_FIGMA_TOKEN || process.env.FIGMA_TOKEN || null;
}

function rgbToHex({ r, g, b }) {
  const c = (v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`;
}

/** Имя переменной -> путь в брифе. Возвращает null, если не знаем. */
function mapVariableName(name, collectionName = '') {
  const n = String(name).toLowerCase().trim();
  const parts = n.split(/[/.]/).map((s) => s.trim()).filter(Boolean);
  if (parts[0] === 'color') {
    const rest = parts.slice(1);
    if (rest.length === 1) return { kind: 'color', path: `color.${rest[0]}` };
    if (rest[0] === 'semantic' && rest[1]) return { kind: 'color', path: `color.semantic.${rest[1]}` };
    if (rest[0] === 'neutral' && rest[1]) return { kind: 'neutral', step: rest[1] };
    if (rest[0] === 'brand' && rest[1]) return { kind: 'brand', step: rest[1] };
    if (rest[0] === 'accent' && rest[1]) return { kind: 'color', path: 'color.accent' };
    if (rest[0] === 'secondary' && rest[1]) return { kind: 'color', path: 'color.secondary' };
  }
  if (n === 'radius' || n === 'shape/radius' || /^radius$/.test(parts[parts.length - 1])) {
    return { kind: 'radius' };
  }
  if (n.startsWith('typography/') || n.startsWith('font/')) {
    const key = parts[1];
    if (['heading', 'body', 'mono'].includes(key)) return { kind: 'font', path: `typography.${key}` };
  }
  if (collectionName && /typography/i.test(collectionName) && ['heading', 'body', 'mono'].includes(n)) {
    return { kind: 'font', path: `typography.${n}` };
  }
  return null;
}

async function fetchVariables({ fileKey, token }) {
  if (!token) throw new Error('Нет токена Figma. Задайте BRANDBOOK_FIGMA_TOKEN (scope: file_variables:read).');
  if (!fileKey) throw new Error('Нужен --file <fileKey>. Ключ — часть ссылки figma.com/file/<fileKey>/…');
  const url = `${API}/v1/files/${encodeURIComponent(fileKey)}/variables/local`;
  const res = await axiosless.request(url, {
    headers: { 'X-Figma-Token': token },
    timeoutMs: 20000,
  });
  if (res.status === 401 || res.status === 403) {
    throw new Error(`Figma отклонила токен (${res.status}). Проверьте scope file_variables:read.`);
  }
  if (res.status === 429) {
    throw new Error('Figma: лимит запросов (429). Повторите позже.');
  }
  if (res.status !== 200) {
    throw new Error(`Figma ответила ${res.status}: ${String(res.body).slice(0, 200)}`);
  }
  return typeof res.json === 'object' ? res.json : JSON.parse(res.body);
}

/**
 * Преобразование ответа Figma в набор «ярлыков» для брифа и отчёт о пропусках.
 */
function mapVariablesResponse(payload) {
  const meta = payload?.meta ?? payload ?? {};
  const variables = meta.variables ?? {};
  const collections = meta.variableCollections ?? {};
  const result = { colors: {}, radius: null, fonts: {}, skipped: [], stats: { total: 0, matched: 0 } };
  for (const variable of Object.values(variables)) {
    result.stats.total += 1;
    if (variable.resolvedType !== 'COLOR' && variable.resolvedType !== 'FLOAT' && variable.resolvedType !== 'STRING') {
      result.skipped.push({ name: variable.name, reason: `тип ${variable.resolvedType}` });
      continue;
    }
    const collection = collections[variable.variableCollectionId]?.name ?? '';
    const mapped = mapVariableName(variable.name, collection);
    if (!mapped) {
      result.skipped.push({ name: variable.name, reason: 'нет правила маппинга (назовите переменную color/primary, color/brand/600…)' });
      continue;
    }
    const valuesByMode = variable.valuesByMode ?? {};
    const firstValue = Object.values(valuesByMode)[0];
    if (mapped.kind === 'color' || mapped.kind === 'brand' || mapped.kind === 'neutral') {
      if (!firstValue || typeof firstValue !== 'object') {
        result.skipped.push({ name: variable.name, reason: 'значение не COLOR (алиас? раскройте переменную)' });
        continue;
      }
      const hex = rgbToHex(firstValue);
      if (mapped.kind === 'color') result.colors[mapped.path] = hex;
      if (mapped.kind === 'brand') result.colors.brandScale = { ...(result.colors.brandScale ?? {}), [mapped.step]: hex };
      if (mapped.kind === 'neutral') result.colors.neutralScale = { ...(result.colors.neutralScale ?? {}), [mapped.step]: hex };
      result.stats.matched += 1;
    } else if (mapped.kind === 'radius' && typeof firstValue === 'number') {
      result.radius = `${Math.round(firstValue)}px`;
      result.stats.matched += 1;
    } else if (mapped.kind === 'font' && typeof firstValue === 'string') {
      result.fonts[mapped.path] = firstValue;
      result.stats.matched += 1;
    }
  }
  return result;
}

/** Применяет импортированные значения к patch брифа (без записи). */
function toBriefPatch(mapped) {
  const patch = { color: {}, typography: {}, shape: {} };
  for (const [path, hex] of Object.entries(mapped.colors)) {
    if (path === 'brandScale' || path === 'neutralScale') continue;
    const segments = path.split('.');
    if (segments[0] === 'color') {
      if (segments[1] === 'semantic' && segments[2]) {
        patch.color.semantic = { ...(patch.color.semantic ?? {}), [segments[2]]: hex };
      } else if (segments[1]) {
        patch.color[segments[1]] = hex;
      }
    }
  }
  if (mapped.colors.brandScale) {
    const preferred = mapped.colors.brandScale['600'] ?? mapped.colors.brandScale['500'];
    if (preferred) patch.color.primary = preferred;
  }
  for (const [path, value] of Object.entries(mapped.fonts)) {
    const [, key] = path.split('.');
    patch.typography[key] = value;
  }
  if (mapped.radius) patch.shape.radius = mapped.radius;
  return patch;
}

module.exports = {
  tokenFromEnv,
  fetchVariables,
  mapVariablesResponse,
  toBriefPatch,
  mapVariableName,
  rgbToHex,
};
