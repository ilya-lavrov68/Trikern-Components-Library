const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

/**
 * Корень проекта: ищем .brandbook/ вверх от cwd, но не выше ближайшего
 * package.json. Без этой границы вложенный проект (монорепа, песочница)
 * подхватывал бы чужое состояние из родительского каталога и писал файлы
 * не туда.
 */
function findProjectRoot(start = process.cwd()) {
  let dir = path.resolve(start);
  let boundary = null;
  for (let i = 0; i < 40; i += 1) {
    if (!boundary && fs.existsSync(path.join(dir, 'package.json'))) boundary = dir;
    if (fs.existsSync(path.join(dir, '.brandbook'))) {
      // .brandbook родителя за пределами пакета — не наш
      if (boundary && path.relative(boundary, dir).startsWith('..')) return path.resolve(start);
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    if (boundary && dir === boundary) break;
    dir = parent;
  }
  return path.resolve(start);
}

function brandbookDir(root) {
  return path.join(root, '.brandbook');
}

function ensureBrandbook(root) {
  const dir = brandbookDir(root);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function readJson(file, fallback = null) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  fs.renameSync(tmp, file);
}

function readText(file, fallback = null) {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch {
    return fallback;
  }
}

function writeText(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text, 'utf8');
}

function isGitRepo(root) {
  let dir = path.resolve(root);
  for (let i = 0; i < 40; i += 1) {
    if (fs.existsSync(path.join(dir, '.git'))) return true;
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return false;
}

/** Путь к кэшу пакета (для `upgrade`-бэкапов и `sync` в чужих проектах). */
function cacheDir(sub = '') {
  const base = process.env.BRANDBOOK_CACHE_DIR || path.join(os.tmpdir(), 'trikern-brandbook');
  const dir = path.join(base, sub);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function copyDir(src, dest, { skip = [] } = {}) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skip.includes(entry.name)) continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to, { skip });
    else fs.copyFileSync(from, to);
  }
}

function listFiles(dir, prefix = '') {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...listFiles(path.join(dir, entry.name), rel));
    else out.push(rel);
  }
  return out.sort();
}

module.exports = {
  findProjectRoot,
  brandbookDir,
  ensureBrandbook,
  readJson,
  writeJson,
  readText,
  writeText,
  isGitRepo,
  cacheDir,
  copyDir,
  listFiles,
};
