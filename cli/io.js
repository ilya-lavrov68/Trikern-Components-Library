const fs = require('node:fs');

const useColor = process.stdout.isTTY && !process.env.NO_COLOR && process.env.TERM !== 'dumb';
const c = (code) => (s) => (useColor ? `\u001b[${code}m${s}\u001b[0m` : String(s));

const style = {
  bold: c('1'),
  dim: c('2'),
  red: c('31'),
  green: c('32'),
  yellow: c('33'),
  blue: c('34'),
  magenta: c('35'),
  cyan: c('36'),
  gray: c('90'),
};

// Пайпы (| head, | grep -q) закрываются раньше — это не ошибка CLI.
process.stdout.on('error', (e) => {
  if (e.code === 'EPIPE') process.exit(0);
  throw e;
});
process.stderr.on('error', (e) => {
  if (e.code === 'EPIPE') process.exit(0);
  throw e;
});

function out(text = '') {
  if (process.stdout.destroyed) return;
  process.stdout.write(`${text}\n`);
}

function err(text = '') {
  if (process.stderr.destroyed) return;
  process.stderr.write(`${text}\n`);
}

function json(data) {
  if (process.stdout.destroyed) return;
  process.stdout.write(`${JSON.stringify(data, null, 2)}\n`);
}

function table(rows, headers) {
  if (!rows.length) return out(style.dim('(пусто)'));
  const widths = headers.map((h, i) =>
    Math.max(String(h).length, ...rows.map((r) => String(r[i] ?? '').length)),
  );
  const line = (cells) => cells.map((cell, i) => String(cell ?? '').padEnd(widths[i])).join('  ');
  out(style.dim(line(headers)));
  out(style.dim(widths.map((w) => '─'.repeat(w)).join('  ')));
  rows.forEach((r) => out(line(r)));
}

/** Флаги, у которых ровно одно значение берётся из следующего аргумента. */
const HIGH_ARITY_FLAGS = new Set(['set', 'from', 'preset', 'mode', 'stack', 'pm', 'file', 'token', 'question', 'text']);

/** Простой флаг-парсер: --key value, --flag, --key=value, -k.
*  Флаг, которого нет в HIGH_ARITY_FLAGS, считается булевым, если за ним
*  не идёт значение через "=": «brandbook brief --set k v» -> set=k, v в _.
*/
function parseArgs(argv) {
  const args = { _: [], flags: {} };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const eq = arg.indexOf('=');
      if (eq !== -1) {
        args.flags[arg.slice(2, eq)] = arg.slice(eq + 1);
      } else {
        const key = arg.slice(2);
        const next = argv[i + 1];
        // значения из пробелов = 2: --set/-m и т.п. поддерживают ровно один аргумент
        if (next !== undefined && !next.startsWith('--')) {
          args.flags[key] = next;
          i += 1;
        } else {
          args.flags[key] = true;
        }
      }
    } else if (arg.startsWith('-') && arg.length === 2) {
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('-') && !HIGH_ARITY_FLAGS.has(arg.slice(1))) {
        args.flags[arg.slice(1)] = next;
        i += 1;
      } else {
        args.flags[arg.slice(1)] = true;
      }
    } else {
      args._.push(arg);
    }
  }
  return args;
}

function readStdin() {
  if (process.stdin.isTTY) return Promise.resolve('');
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', () => resolve(data));
  });
}

function readJsonFile(file) {
  if (!file) return null;
  if (file === '-') {
    try {
      return JSON.parse(fs.readFileSync(0, 'utf8'));
    } catch {
      return null;
    }
  }
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    throw new Error(`Не удалось прочитать ${file}: ${e.message}`);
  }
}

module.exports = { style, out, err, json, table, parseArgs, readStdin, readJsonFile };
