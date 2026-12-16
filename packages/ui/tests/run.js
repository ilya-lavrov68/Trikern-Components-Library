#!/usr/bin/env node
/**
 * packages/ui/tests/run.js
 *
 * Тесты библиотеки — без тест-раннера и без зависимостей: `node` и `fs`.
 * Проверяют то, что легко сломать незаметно: токены, контраст, правила
 * движения, отсутствие «ванильных» контролов и отсутствие зашитых цветов.
 *
 *   npm test
 *
 * Почему не Vitest: тестируем не поведение React-хуков (для этого нужен
 * DOM и долгий прогрев), а инварианты исходников. Для инвариантов
 * хватает чтения файлов — тест идёт меньше секунды.
 */
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(HERE, '..')
const SRC = path.join(ROOT, 'src')
const UI = path.join(SRC, 'components', 'ui')
const STYLES = path.join(SRC, 'styles.css')

let passed = 0
const failures = []

function test(name, fn) {
  try {
    fn()
    passed += 1
    console.log(`  \u2713 ${name}`)
  } catch (error) {
    failures.push({ name, message: error.message })
    console.log(`  \u2717 ${name}\n      ${error.message.split('\n').join('\n      ')}`)
  }
}

function assert(cond, message) {
  if (!cond) throw new Error(message)
}

const styles = fs.readFileSync(STYLES, 'utf8')

function readUi() {
  return fs
    .readdirSync(UI)
    .filter((f) => f.endsWith('.tsx'))
    .map((f) => ({ file: f, text: fs.readFileSync(path.join(UI, f), 'utf8') }))
}

// ── OKLCH → sRGB, чтобы проверять контраст, а не гадать ─────────────────────
function oklchToRgb(l, c, hDeg) {
  const h = (hDeg * Math.PI) / 180
  const a = c * Math.cos(h)
  const b = c * Math.sin(h)
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b
  const s_ = l - 0.0894841775 * a - 1.291485548 * b
  const L = l_ ** 3
  const M = m_ ** 3
  const S = s_ ** 3
  const lin = [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ]
  return lin.map((v) => {
    const x = Math.min(1, Math.max(0, v))
    return x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055
  })
}

// oklchToRgb возвращает гамма-кодированный sRGB; для яркости его нужно
// сначала линеаризовать, иначе контраст занижается вдвое.
const srgbToLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const relLum = (rgb) => {
  const [r, g, b] = rgb.map(srgbToLinear)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(rgb1, rgb2) {
  const a = relLum(rgb1) + 0.05
  const b = relLum(rgb2) + 0.05
  return a > b ? a / b : b / a
}

/** Достаёт oklch(...) по имени токена из блока селектора. */
function tokensIn(selector) {
  const start = styles.indexOf(selector)
  assert(start !== -1, `нет селектора ${selector}`)
  // Ищем закрывающую скобку блока, а не первую попавшуюся '}':
  // в комментарии может стоять var(--x), и наивный indexOf обрезает
  // блок посреди объявлений. Именно так тест на «чёрную палитру»
  // молча проходил, не найдя ни одного токена.
  let depth = 0, i = styles.indexOf('{', start), end = -1
  for (; i < styles.length; i++) {
    if (styles[i] === '{') depth++
    else if (styles[i] === '}') { depth--; if (depth === 0) { end = i; break } }
  }
  assert(end !== -1, `не закрыт блок ${selector}`)
  const block = styles.slice(start, end)
  const out = {}
  const okRe = /--([\w-]+):\s*oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/g
  let m
  while ((m = okRe.exec(block))) out[m[1]] = oklchToRgb(+m[2], +m[3], +m[4])
  const hexRe = /--([\w-]+):\s*#([0-9a-fA-F]{6})\b/g
  while ((m = hexRe.exec(block))) {
    const n = parseInt(m[2], 16)
    out[m[1]] = [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
  }
  return out
}

console.log('\nТокены')

test('motion-токены определены и укладываются в 300 мс', () => {
  for (const name of ['instant', 'fast', 'base', 'slow']) {
    const m = styles.match(new RegExp(`--motion-${name}:\\s*(\\d+)ms`))
    assert(m, `нет --motion-${name}`)
    assert(+m[1] <= 300, `--motion-${name} = ${m[1]}ms, а бренд требует ≤ 300 мс`)
  }
})

test('шкала движения возрастает: instant < fast < base < slow', () => {
  const val = (n) => +styles.match(new RegExp(`--motion-${n}:\\s*(\\d+)ms`))[1]
  assert(val('instant') < val('fast'), 'instant должен быть меньше fast')
  assert(val('fast') < val('base'), 'fast должен быть меньше base')
  assert(val('base') < val('slow'), 'base должен быть меньше slow')
})

test('ease-токены бренда заданы', () => {
  for (const n of ['brand', 'brand-in-out', 'brand-emphasis']) {
    assert(styles.includes(`--ease-${n}:`), `нет --ease-${n}`)
  }
})

test('герой-цвет бренда — #1957FB', () => {
  const rgb = tokensIn(':root {').primary
  assert(rgb, 'нет --primary')
  const hex = rgb.map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('')
  const target = [0x19 / 255, 0x57 / 255, 0xfb / 255]
  const close = rgb.every((v, i) => Math.abs(v - target[i]) < 0.02)
  assert(close, `--primary = #${hex}, ожидался #1957fb (±2%)`)
})

test('светлая тема — Stripe, тёмная — чёрная палитра X', () => {
  const light = tokensIn(':root {')
  const dark = tokensIn('[data-theme="dark"] {')

  // Светлая: нейтрали холодные, как у Stripe. Синий канал не ниже
  // красного — тёплый сдвиг сразу виден по R > B.
  for (const name of ['background', 'card', 'muted', 'border']) {
    const [r, g, b] = light[name]
    assert(b >= r && b >= g, `--${name} в светлой теме ушёл в тёплую зону`)
  }
  assert(light[ 'muted-foreground'], 'нет muted-foreground в :root')

  // Тёмная: нейтрали чёрные, без синевы. Это решение владельца —
  // у X тёмная тема монохромная, и сине-серые поверхности он называет
  // «нейрослопом». Допуск 2/255: oklch→sRGB даёт микросдвиг,
  // но 8/255 (как было при хроме 0.008–0.013) уже видно как оттенок.
  const surfaces = ['background', 'card', 'popover', 'secondary', 'muted', 'border', 'surface-container']
  for (const name of surfaces) {
    if (!dark[name]) continue
    const [r, g, b] = dark[name]
    // Значения нормализованы 0..1. Порог 6/255 ≈ 0.024: при хроме 0.009
    // разброс каналов 0.025 — уже видно на OLED как синева; при хроме 0
    // он нулевой. Раньше здесь стояло «2», то есть 2.0 при максимуме 1.0,
    // и тест не падал никогда.
    const spread = Math.max(r, g, b) - Math.min(r, g, b)
    assert(spread <= 0.018, `--${name} в тёмной теме с оттенком: каналы ${r.toFixed(3)},${g.toFixed(3)},${b.toFixed(3)}`)
  }

  // Текст X — не чистый белый: 21:1 утомляет быстрее, чем 15:1
  const [fr] = dark.foreground
  assert(fr < 0.99, 'тёмная тема на чистом белом тексте')

  // Фон — чистый чёрный, как Lights Out у X
  assert(dark.background.every((c) => c <= 0.02), 'тёмный фон не чёрный')
})

console.log('\nКонтраст (WCAG AA = 4.5 для текста, 3.0 для границ)')

test('светлая тема: основной текст ≥ 7 (AAA)', () => {
  const t = tokensIn(':root {')
  const ratio = contrast(t.foreground, t.background)
  assert(ratio >= 7, `foreground/background = ${ratio.toFixed(2)}`)
})

test('светлая тема: приглушённый текст ≥ 4.5 (AA)', () => {
  const t = tokensIn(':root {')
  const ratio = contrast(t['muted-foreground'], t.background)
  assert(ratio >= 4.5, `muted-foreground/background = ${ratio.toFixed(2)}`)
})

test('светлая тема: текст на герой-цвете ≥ 4.5', () => {
  const t = tokensIn(':root {')
  const ratio = contrast(t['primary-foreground'], t.primary)
  assert(ratio >= 4.5, `primary-foreground/primary = ${ratio.toFixed(2)}`)
})

test('светлая тема: сигнальные цвета на фоне ≥ 4.5', () => {
  const t = tokensIn(':root {')
  for (const name of ['destructive', 'success', 'warning', 'info']) {
    const ratio = contrast(t[name], t.background)
    assert(ratio >= 4.5, `${name}/background = ${ratio.toFixed(2)} (< AA)`)
  }
})

test('тёмная тема: текст и сигнальные цвета ≥ 4.5', () => {
  const t = tokensIn('[data-theme="dark"] {')
  assert(contrast(t.foreground, t.background) >= 4.5, 'foreground/background')
  assert(contrast(t['muted-foreground'], t.background) >= 4.5, 'muted-foreground/background')
  for (const name of ['destructive', 'success', 'warning', 'info']) {
    const ratio = contrast(t[name], t.background)
    assert(ratio >= 4.5, `${name}/background = ${ratio.toFixed(2)} (< AA)`)
  }
})

test('текст × поверхность ≥ 4.5 в обеих темах', () => {
  // Раньше проверялся только текст на --background. Но muted-foreground
  // живёт на muted/secondary, а secondary-foreground — на secondary:
  // именно там 0.639 в тёмной теме давало 4.29 на muted (ниже AA).
  // Проверяем матрицу: каждый «текстовый» токен на каждой поверхности.
  const surfaces = ['background', 'card', 'popover', 'muted', 'secondary', 'accent']
  const texts = ['foreground', 'card-foreground', 'popover-foreground', 'muted-foreground', 'secondary-foreground', 'accent-foreground']
  for (const [theme, sel] of [['светлая', ':root {'], ['тёмная', '[data-theme="dark"] {']]) {
    const t = tokensIn(sel)
    for (const tx of texts) {
      assert(t[tx], `${theme}: нет --${tx}`)
      for (const sf of surfaces) {
        assert(t[sf], `${theme}: нет --${sf}`)
        const ratio = contrast(t[tx], t[sf])
        assert(ratio >= 4.5, `${theme}: ${tx}/${sf} = ${ratio.toFixed(2)} (< AA)`)
      }
    }
  }
})

test('статусы: текст на тонированной подложке и чернила на заливке ≥ 4.5', () => {
  // Статусный цвет в компонентах встречается в двух ролях:
  //   1. текст на 15–20%-тонированной подложке (Badge, Alert, Avatar,
  //      Table, Dialog) — bg-<status>/15 + text-<status>;
  //   2. чернила *-foreground на залитом цвете (Button destructive,
  //      ColorPalette).
  // Первая роль раньше не проверялась: в светлой теме 0.55 давало 3.77–4.35.
  // В тёмной *-foreground был белым на ярком статусе — 1.96–2.55:1.
  const surfaces = ['background', 'card', 'muted']
  const over = (fg, bg, a) => fg.map((v, i) => v * a + bg[i] * (1 - a))
  for (const [theme, sel] of [['светлая', ':root {'], ['тёмная', '[data-theme="dark"] {']]) {
    const t = tokensIn(sel)
    for (const name of ['destructive', 'success', 'warning', 'info']) {
      for (const sf of surfaces) {
        for (const a of [0.15, 0.2]) {
          const tinted = over(t[name], t[sf], a)
          const ratio = contrast(t[name], tinted)
          assert(ratio >= 4.5, `${theme}: ${name} на ${Math.round(a * 100)}% от ${sf} = ${ratio.toFixed(2)} (< AA)`)
        }
      }
      const fgRatio = contrast(t[`${name}-foreground`], t[name])
      assert(fgRatio >= 4.5, `${theme}: ${name}-foreground/${name} = ${fgRatio.toFixed(2)} (< AA)`)
    }
  }
})

test('каждый токен из компонентов определён в обеих темах', () => {
  // Это ловит самый неприятный класс багов: компонент ссылается на
  // var(--surface-container), токен есть только в :root, и на тёмной
  // теме меню рисуется светлым (или наоборот). Ищем все var(--x) в
  // компонентах и сверяем с объявлениями в :root и .dark.
  const rootBlock = styles.slice(styles.indexOf(':root {'), styles.indexOf('.dark,'))
  const darkStart = styles.indexOf('.dark,')
  const darkBlock = styles.slice(darkStart, styles.indexOf('@theme', darkStart))

  const declared = (block) => new Set([...block.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))
  const rootTokens = declared(rootBlock)
  const darkTokens = declared(darkBlock)

  // Токены, которые законно живут в одном месте: Radix-переменные,
  // производные (animate/ease/motion/radius/font/color) и токены,
  // объявляемые самим компонентом локально (--card-px).
  const oneSideOk = ['--radix-', '--animate-', '--ease-', '--motion-', '--radius-', '--font-', '--color-', '--card-']

  const missing = []
  for (const { file, text: raw } of readUi()) {
    // Комментарии не в счёт: в объяснениях бывает `var(--token)` как пример
    const text = raw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')
    // Локальные объявления внутри компонента: `[--card-px:…]` в классе
    const local = new Set([...text.matchAll(/\[(--[\w-]+)\s*:/g)].map((m) => m[1]))
    for (const m of text.matchAll(/var\((--[\w-]+)/g)) {
      const token = m[1]
      if (oneSideOk.some((prefix) => token.startsWith(prefix))) continue
      if (local.has(token)) continue
      if (!rootTokens.has(token) && !darkTokens.has(token)) {
        missing.push(`${file}: ${token}`)
      }
    }
  }
  assert(missing.length === 0, `токен не объявлен: ${[...new Set(missing)].slice(0, 6).join(', ')}`)
})

test('поверхности оверлеев переопределены в тёмной теме', () => {
  const darkStart = styles.indexOf('.dark,')
  const darkBlock = styles.slice(darkStart, styles.indexOf('@theme', darkStart))
  for (const token of ['--surface', '--surface-container', '--surface-container-low']) {
    assert(darkBlock.includes(`${token}:`), `${token} не переопределён в тёмной теме`)
  }
})

console.log('\nПрокрутка')

test('системные ползунки заменены брендовыми', () => {
  assert(/scrollbar-width:\s*thin/.test(styles), 'нет scrollbar-width: thin (Firefox)')
  assert(/::-webkit-scrollbar\b/.test(styles), 'нет ::-webkit-scrollbar')
  assert(/scrollbar-color:/.test(styles), 'нет scrollbar-color (Firefox)')
})

test('есть утилиты .scrollbar-none и .scrollbar-thin', () => {
  assert(styles.includes('.scrollbar-none'), 'нет .scrollbar-none')
  assert(styles.includes('.scrollbar-thin'), 'нет .scrollbar-thin')
})

test('меню и списки со скроллом используют тонкий скроллбар', () => {
  const menus = readUi().filter(({ file }) =>
    ['dropdown-menu.tsx', 'select.tsx', 'context-menu.tsx', 'command.tsx'].includes(file),
  )
  assert(menus.length === 4, 'не найдены файлы меню')
  for (const { file, text } of menus) {
    assert(/scrollbar-thin/.test(text), `${file}: нет scrollbar-thin`)
  }
})

console.log('\nUX-основы')

test('кликабельные элементы получают cursor: pointer', () => {
  // Tailwind v4 убрал курсор-поинтер из preflight — без явного правила
  // кнопки показывают обычную стрелку. Это не косметика: поинтер — базовый
  // сигнал «сюда можно нажать».
  const base = styles.slice(styles.indexOf('@layer base'))
  assert(/button:not\(:disabled\)[\s\S]{0,300}cursor:\s*pointer/.test(base) ||
         /cursor:\s*pointer/.test(base), 'нет cursor: pointer для кнопок в @layer base')
  assert(base.includes('[role="button"]'), 'курсор не покрывает role=button')
  assert(base.includes('[role="menuitem"]'), 'курсор не покрывает пункты меню')
})

test('кнопка не смещается при нажатии', () => {
  // Нажатие показываем цветом и тенью. translate и scale съезжают
  // относительно сетки и ломают оптическое выравнивание.
  const button = fs.readFileSync(path.join(UI, 'button.tsx'), 'utf8')
  assert(!/active:translate-/.test(button), 'button: active:translate-*')
  assert(!/active:scale-/.test(button), 'button: active:scale-*')
})

test('типографика идёт по шкале, а не произвольными кеглями', () => {
  // Шкала живёт в styles.css; компоненты обязаны ссылаться на её шаги.
  // text-sm/text-xs — дефолты Tailwind, у них нет своего трекинга и
  // интерлиньяжа, и крупный заголовок получает тот же ритм, что подпись.
  for (const step of ['nano', 'micro', 'small', 'base', 'lead', 'h3', 'h2', 'h1', 'display']) {
    assert(styles.includes(`--text-${step}:`), `нет шага шкалы --text-${step}`)
  }
  const files = fs.readdirSync(path.join(UI))
  const offenders = []
  for (const f of files) {
    if (!f.endsWith('.tsx')) continue
    const src = fs.readFileSync(path.join(UI, f), 'utf8')
    // произвольный кегль вне шкалы. Ловим и rem, и px: раньше проверка
    // смотрела только rem, и text-[10px] в аватаре с палитрой проскочил —
    // 10px нет ни в одном шаге шкалы (нижайший nano — 11px).
    for (const m of src.matchAll(/text-\[([\d.]+)(rem|px)\]/g)) {
      const rem = { '0.6875': 'nano', '0.75': 'micro', '0.8125': 'small', '0.875': 'base', '0.9375': 'base', '1': 'lead' }
      const px = { '11': 'nano', '12': 'micro', '13': 'small', '14': 'base', '15': 'base', '16': 'lead' }
      const ok = m[2] === 'rem' ? rem[m[1]] : px[m[1]]
      if (!ok) offenders.push(`${f}: text-[${m[1]}${m[2]}]`)
    }
    if (/\btext-sm\b/.test(src)) offenders.push(`${f}: text-sm`)
    if (/\btext-xs\b/.test(src)) offenders.push(`${f}: text-xs`)
    // Крупные дефолты Tailwind (text-lg…text-6xl) — тот же дрейф: у них
    // нет нашего трекинга, и Typography на них расходилась со шкалой.
    const codeOnly = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')
    for (const m of codeOnly.matchAll(/\btext-(lg|xl|[2-6]xl)\b/g)) {
      offenders.push(`${f}: ${m[0]}`)
    }
  }
  assert(offenders.length === 0, `кегли вне шкалы: ${offenders.slice(0, 5).join(', ')}`)
})

test('числа в таблицах — табличные цифры', () => {
  // Пропорциональные цифры ломают колонку: «1» уже «8», и сумма не
  // выстраивается по правому краю, хотя text-right стоит.
  assert(/tabular-nums/.test(styles), 'нет tabular-nums для таблиц')
})

test('tailwind-merge знает шкалу — иначе классы теряются молча', () => {
  // Самая коварная ошибка за весь прогон: tailwind-merge не знал text-micro,
  // считал его цветом и выкидывал при конфликте с text-[oklch(...)].
  // Класс есть в исходнике, нет в DOM — бейджи рендерились 16px системным
  // шрифтом. Проверяем, что шкала объявлена в utils.ts целиком.
  const utils = fs.readFileSync(path.join(SRC, 'lib/utils.ts'), 'utf8')
  for (const step of ['nano', 'micro', 'small', 'lead', 'h1', 'h2', 'h3', 'display']) {
    assert(utils.includes(`"${step}"`), `tailwind-merge не знает text-${step}`)
  }
  assert(/extendTailwindMerge/.test(utils), 'cn() не расширяет tailwind-merge')
})

test('Tailwind сканирует исходники компонентов', () => {
  // @source внутри импортированного styles.css пакета игнорируется, поэтому
  // демо объявляет сканирование у себя. Путь не должен указывать в пустоту.
  const src = fs.readFileSync(path.join(ROOT, '../ui-demo/src/sources.css'), 'utf8')
  assert(/@source "?\.\.\/\.\.\/ui\/src\/components/.test(src), 'нет @source на components')
  assert(!/@source.*esm/.test(src), '@source всё ещё указывает на несуществующий esm')
  assert(fs.existsSync(UI), 'каталог components отсутствует')
})

test('кнопка показывает фокус-кольцо', () => {
  // Фокус — единственный способ увидеть клавиатурную навигацию. Если
  // ring-* пропадёт (или его затрёт shadow-*), интерфейс станет
  // непригодным для тех, кто ходит табом. Проверяем оба класса.
  const button = fs.readFileSync(path.join(UI, 'button.tsx'), 'utf8')
  // Кольцо — токенами: --focus-ring-width и --focus-ring-color (см. styles.css).
  assert(/focus-visible:ring-\(length:--focus-ring-width\)/.test(button), 'нет ширины кольца')
  assert(/focus-visible:ring-\(--focus-ring-color\)/.test(button), 'нет цвета кольца')
  assert(/outline-none/.test(button), 'не сброшен системный outline')
})

test('каждый интерактивный компонент имеет hover', () => {
  // Компонент без hover на десктопе читается как «мёртвый»: пользователь
  // не понимает, кликабельно ли это. Исключения — статичные элементы.
  const interactive = ['button.tsx', 'input.tsx', 'select.tsx', 'checkbox.tsx', 'switch.tsx', 'textarea.tsx']
  // Textarea и Select берут hover из общей фабрики в input.tsx — проверять
  // их отдельно значит требовать копию класса в каждом файле.
  const factory = fs.readFileSync(path.join(UI, 'input.tsx'), 'utf8')
  const fromFactory = ['input.tsx', 'select.tsx', 'textarea.tsx']
  const missing = []
  for (const f of interactive) {
    const src = fs.readFileSync(path.join(UI, f), 'utf8')
    const shared = fromFactory.includes(f) && /hover:/.test(factory) && /fieldStates/.test(src)
    if (!/hover:/.test(src) && !shared) missing.push(f)
  }
  assert(missing.length === 0, `нет hover: ${missing.join(', ')}`)
})

test('состояния :active нет нигде — отклик держат hover и focus-visible', () => {
  // Владелец выбрал: `:active` удаляется полностью. Нажатие не подсвечивает
  // элемент отдельным цветом — состояния в библиотеке три: hover (курсор),
  // focus-visible (клавиатура) и disabled/selected (состояние данных).
  // Правило проверяется по исходникам, а не по договорённости: вернувшийся
  // `active:`-класс или `:active` в CSS — сразу красный тест.
  const roots = [UI, path.resolve(ROOT, '..', 'ui-demo', 'src')]
  const offenders = []
  const scan = (dir) => {
    if (!fs.existsSync(dir)) return
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) { scan(full); continue }
      if (!/\.(tsx?|css)$/.test(entry.name)) continue
      const text = fs.readFileSync(full, 'utf8')
      const code = entry.name.endsWith('.css')
        ? text.replace(/\/\*[\s\S]*?\*\//g, '')
        : text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
      const rel = path.relative(ROOT, full)
      // Вариант Tailwind: `active:...`, `group-active:...`, `peer-active:...`,
      // `data-[x]:active:...` — ищем сегмент active: на границе токена.
      if (/(^|[\s"'`])active:/.test(code)) offenders.push(rel + ' (active:)')
      if (/(^|[\s"'`])(group|peer)-active:/.test(code)) offenders.push(rel + ' (group-active:)')
      // CSS: `:active` как псевдокласс (не путать с forced-colors: active и data-state=active)
      if (/:active\b/.test(code)) offenders.push(rel + ' (:active)')
    }
  }
  for (const r of roots) scan(r)
  assert(offenders.length === 0, `остался :active: ${[...new Set(offenders)].slice(0, 6).join(', ')}`)

  // Скроллбар тоже без :active — ползунок отвечает только на hover.
  assert(!/:active\b/.test(styles), 'в styles.css вернулся :active')

  // И hover никуда не делся: состояния-отклика без него не осталось бы.
  const button = fs.readFileSync(path.join(UI, 'button.tsx'), 'utf8')
  assert(/hover:/.test(button), 'у кнопки нет hover:')
  assert(/focus-visible:ring-\(length:--focus-ring-width\)/.test(button), 'у кнопки нет focus-visible')
})

test('градиент бренда — конфиг владельца из генератора hazeglow', () => {
  // Владелец собрал градиент в hazeglow.dev/generator и прислал share-ссылку
  // #c=<base64>. Строка хранится как есть и декодируется из Base64url JSON;
  // поля руками не пишутся (hazeglow: «pick a config, don't write one field
  // by field»). WebGL-движок можно подключать отдельно по требованию.
  //
  // Раньше здесь стоял самодельный конфиг shape:"mesh" с пустым mesh:
  // у mesh цвета берутся из точек mesh, palette игнорируется — на экране
  // оставался пустой холст. Этот тест не даёт вернуть пустой шейп и
  // сверяет CSS-фолбэк с палитрой конфига.
  const shader = fs.readFileSync(path.join(UI, 'brand-shader.tsx'), 'utf8')
  const m = shader.match(/HAZEGLOW_SHARE\s*=\s*"([A-Za-z0-9_-]+)"/)
  assert(m, 'нет share-строки HAZEGLOW_SHARE')
  const share = m[1]
  const config = JSON.parse(Buffer.from(share, 'base64url').toString('utf8'))
  assert(config.version === 1, 'version должен быть 1')
  assert(
    ['pill', 'band', 'blob', 'ring', 'mesh'].includes(config.shape),
    `неизвестная форма ${config.shape}`,
  )
  assert(
    config.shape !== 'mesh' || (Array.isArray(config.mesh) && config.mesh.length > 0),
    'shape "mesh" без точек: цвета берутся из mesh, palette игнорируется — пустой холст',
  )
  assert(Array.isArray(config.palette) && config.palette.length >= 2, 'палитра пуста')
  assert(/atob\(padded\)/.test(shader) && /JSON\.parse/.test(shader), 'share-строка не декодируется без загрузки WebGL-ядра')
  // Строка каноническая: encodeConfig возвращает ту же, значит градиент
  // открывается в генераторе обратно без потерь.
  assert(
    Buffer.from(JSON.stringify(config)).toString('base64url') === share,
    'строка не каноническая: encodeConfig её не воспроизведёт',
  )
  // CSS-фолбэк без WebGL2 рисует те же цвета: токены --shader-* обязаны
  // совпадать с палитрой и фоном конфига.
  const rootBlock = styles.slice(styles.indexOf(':root {'), styles.indexOf('.dark,'))
  const bg = rootBlock.match(/--shader-bg:\s*(#[0-9a-fA-F]{6})/)?.[1]
  assert(bg, 'нет --shader-bg')
  assert(
    bg.toLowerCase() === String(config.background).toLowerCase(),
    `--shader-bg ${bg} ≠ фону конфига ${config.background}`,
  )
  const tokens = [...rootBlock.matchAll(/--shader-(\d+):\s*(#[0-9a-fA-F]{6})/g)]
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .map((x) => x[2].toLowerCase())
  const palette = config.palette.map((c) => String(c).toLowerCase())
  assert(
    JSON.stringify(tokens) === JSON.stringify(palette),
    `токены ${tokens.join(' ')} ≠ палитре ${palette.join(' ')}`,
  )
})

test('BrandShader подхватывает фон активной темы', () => {
  const shader = fs.readFileSync(path.join(UI, 'brand-shader.tsx'), 'utf8')
  const home = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'pages', 'Home.tsx'), 'utf8')
  const demoStyles = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'styles.css'), 'utf8')
  assert(/themeBackground\?: boolean/.test(shader), 'нет опции themeBackground')
  assert(/import type \{ GradientConfig \} from "hazeglow"/.test(shader) && /import\("hazeglow"\)/.test(shader), 'WebGL-движок hazeglow не отложен до первого активного шейдера')
  assert(/class ShaderFallbackBoundary extends React\.Component/.test(shader) && /<ShaderFallbackBoundary key=\{runId\} onError=\{handleUnsupported\}>[\s\S]*?<LazyHazeglow[\s\S]*?onUnsupported=\{handleUnsupported\}/.test(shader), 'ошибка WebGL не переводит шейдер на CSS-фолбэк')
  assert(/background: themeBackground \? "var\(--background\)" : BRAND_CONFIG\.background/.test(shader), 'WebGL-градиент не использует токен фона темы')
  assert(/const fallbackBackground = themeBackground \? "var\(--background\)" : "var\(--shader-bg\)"/.test(shader), 'CSS-фолбэк не следует фону темы')
  assert(/data-slot="brand-shader-fallback"/.test(shader) && /data-animated=\{unsupported && !paused && safeSpeed > 0 \? "true" : undefined\}/.test(shader), 'CSS-фолбэк не двигается при неподдерживаемом WebGL и доступном движении')
  assert(/@keyframes trikern-brand-shader-fallback-drift/.test(styles) && /prefers-reduced-motion: reduce/.test(styles), 'drift-фолбэк не уважает prefers-reduced-motion')
  const hero = home.slice(home.indexOf('className="home-hero'), home.indexOf('</section>', home.indexOf('className="home-hero')))
  assert(!/<BrandShader\b/.test(hero), 'shadcn-style hero должен оставаться редакционным заголовком, а не WebGL-поверхностью')
  assert(!/home-hero-shader/.test(demoStyles), 'hero больше не должен резервировать фон для шейдера')
  assert(/text-muted-foreground/.test(hero), 'описание hero должно использовать токен обычного текста')
})

test('шейдер не переписывает буфер канваса — размером владеет hazeglow', () => {
  // В hazeglow 0.6.1 ResizeObserver и DPR (≤2) внутри компонента: он сам
  // выставляет canvas.width/height по контейнеру. Ручная подгонка поверх
  // этого — гонка с пакетом, а не исправление. Проверяем, что её нет.
  const shader = fs.readFileSync(path.join(UI, 'brand-shader.tsx'), 'utf8')
  const code = shader.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')
  assert(!/canvas\.width\s*=/.test(code), 'ручная подгонка canvas.width поверх hazeglow')
  assert(!/ResizeObserver/.test(code), 'свой ResizeObserver поверх hazeglow')
})

test('в интерфейсе нет теней', () => {
  // Пользователь: «тень вообще не трогай, она не нужна для элементов
  // интерфейса». Тень — декорация: на светлом фоне читается, на тёмном
  // исчезает, и ни на одном не помогает понять, что перед тобой.
  // Глубину держат светлота поверхности, граница и цвет действия.
  const offenders = []
  for (const f of fs.readdirSync(path.join(UI))) {
    if (!f.endsWith('.tsx')) continue
    const src = fs.readFileSync(path.join(UI, f), 'utf8')
    // Ловим сами утилиты и участия в transition, но не слова в комментариях
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
    if (/\bshadow-(?!none\b)[a-z0-9[]/.test(code)) offenders.push(f)
    if (/box-shadow/.test(code)) offenders.push(f + ' (transition)')
  }
  assert(offenders.length === 0, `тень: ${[...new Set(offenders)].slice(0, 5).join(', ')}`)
  assert(!/--shadow-(xs|sm|md|lg|xl):/.test(styles), 'объявлены токены --shadow-*')
})

test('оверлеи отличаются от подложки кромкой', () => {
  // Без тени меню и диалоги опираются только на кромку и светлоту
  // поверхности. Если кромка пропадёт, панель сольётся с фоном.
  //
  // Кромку рисует стекло: inset-тенью, а не border. Border снаружи плюс
  // inset-кромка внутри дали бы двойной контур в 2px. Поэтому тест
  // принимает оба способа, но требует, чтобы способ был.
  const overlays = ['dropdown-menu.tsx', 'popover.tsx', 'dialog.tsx', 'select.tsx', 'hover-card.tsx', 'context-menu.tsx']
  const missing = []
  for (const f of overlays) {
    const src = fs.readFileSync(path.join(UI, f), 'utf8')
    const hasBorder = /\bborder\b/.test(src)
    const hasGlassEdge = /surface-glass/.test(src)
    if (!hasBorder && !hasGlassEdge) missing.push(f)
  }
  assert(missing.length === 0, `без кромки: ${missing.join(', ')}`)
})

test('границы задают цвет явно — и у сторон тоже', () => {
  // В Tailwind v4 `border` — это только ширина, цвет наследуется от
  // currentColor, то есть почти чёрный текст. Получался тяжёлый контур
  // вокруг каждой панели — самая заметная «грязь» в интерфейсе.
  //
  // Раньше сторож видел только голый `border` и пропускал `border-t`,
  // `border-b`, `border-l` без цвета — а это те же чёрные линии (шапка
  // таблицы, разделитель в Command, шапка сайдбара). Теперь правило
  // читает каждый токен класса: у ширины (`border`, `border-t`,
  // `border-2`, `border-t-[1.5px]`) в том же литерале обязан быть цвет
  // с той же вариантной приставкой (`border-border`, `hover:border-…`,
  // `[&_tr]:border-border`). Нулевая ширина (`border-0`) цвета не просит.
  // Сканируются не только компоненты: витрина — тоже лицо пакета.
  const roots = [
    UI,
    path.resolve(ROOT, '..', 'ui-demo', 'src'),
  ]
  const splitVariant = (token) => {
    let depth = 0
    let last = -1
    for (let i = 0; i < token.length; i++) {
      const ch = token[i]
      if (ch === '[' || ch === '(') depth += 1
      else if (ch === ']' || ch === ')') depth -= 1
      else if (ch === ':' && depth === 0) last = i
    }
    return last < 0 ? { variant: '', base: token } : { variant: token.slice(0, last), base: token.slice(last + 1) }
  }
  const kindOf = (base) => {
    if (!/^border(-|$)/.test(base)) return null
    if (/^border(-[tblrxyse])?$/.test(base)) return 'width'
    if (/^border-(none|solid|dashed|dotted|double|hidden)$/.test(base)) return 'style'
    const side = base.match(/^border-([tblrxyse])-(.*)$/)
    const rest = side ? side[2] : base.slice('border-'.length)
    if (rest === '0' || /^\[(?:length:)?0(?:px)?\]$/.test(rest)) return 'zero'
    if (/^\d+(\.\d+)?$/.test(rest)) return 'width'
    if (/^\[(?:length:)?[\d.]+px\]$/.test(rest)) return 'width'
    return 'color'
  }
  const offenders = []
  const scan = (dir) => {
    if (!fs.existsSync(dir)) return
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) { scan(full); continue }
      if (!/\.tsx$/.test(entry.name)) continue
      const src = fs.readFileSync(full, 'utf8')
      const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
      const rel = path.relative(ROOT, full)
      for (const m of code.matchAll(/(["'`])((?:\\.|(?!\1)[^\\])*)\1/g)) {
        const cls = m[2]
        if (!/border/.test(cls)) continue
        const tokens = cls.split(/\s+/).filter(Boolean)
        const colors = new Set()
        const widths = []
        for (const t of tokens) {
          const { variant, base } = splitVariant(t)
          const kind = kindOf(base)
          if (kind === 'color') colors.add(variant)
          else if (kind === 'width') widths.push({ t, variant })
        }
        if (colors.size === 0) colors.add('')
        for (const { t, variant } of widths) {
          if (!colors.has(variant) && !colors.has('')) {
            offenders.push(rel + ' :: ' + t + ' в «' + cls.slice(0, 60) + '»')
          }
        }
      }
    }
  }
  for (const r of roots) scan(r)
  assert(offenders.length === 0, `граница без цвета: ${[...new Set(offenders)].slice(0, 4).join(' | ')}`)

  // Страховка в базовом слое: голый `border` у потребителя тоже получает
  // токен --border, а не currentColor. Компоненты всё равно пишут цвет явно.
  assert(/border-color:\s*var\(--border\)/.test(styles), 'в @layer base нет цвета границ по умолчанию')
})

test('радиусы и ритм строк — по шкале, меню и таблицы ровные', () => {
  // Шкала из styles.css: micro 4 / control 8 / item 12 / inner 16 / panel 20 /
  // pill 9999. Всё остальное — дрейф: `rounded-lg` и `rounded-sm` в компонентах
  // значили «радиус из дефолтной шкалы Tailwind», не из нашей, и на одной
  // панели соседствовали 12 и 16 без объяснения.
  for (const t of ['micro', 'control', 'item', 'inner', 'panel', 'pill']) {
    assert(new RegExp(`--radius-${t}:`).test(styles), `нет --radius-${t}`)
  }
  // Концентричность: 20 − 4 = 16 и 20 − 8 = 12 — значения токенов обязаны
  // совпадать с арифметикой, иначе правило «внешний − отступ» врёт.
  const px = (name) => +(styles.match(new RegExp(`--radius-${name}:\\s*(\\d+)px`)) || [])[1]
  assert(px('panel') - px('micro') === px('inner'), `panel − micro ≠ inner (${px('panel')}−${px('micro')}≠${px('inner')})`)
  assert(px('panel') - px('control') === px('item'), `panel − control ≠ item (${px('panel')}−${px('control')}≠${px('item')})`)

  // В классах — только токены шкалы (и inherit/полные стороны).
  const roots = [UI, path.resolve(ROOT, '..', 'ui-demo', 'src')]
  // var(--radius-x[, fallback]) — плюс rounded-[inherit] для обёрток
  const allowed = /^rounded(-[tblrse]{1,2})?-\[(var\(--radius-[a-z]+.*|inherit)\]$/
  const offenders = []
  const scan = (dir) => {
    if (!fs.existsSync(dir)) return
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) { scan(full); continue }
      if (!/\.tsx$/.test(entry.name)) continue
      const code = fs.readFileSync(full, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
      const rel = path.relative(ROOT, full)
      for (const m of code.matchAll(/(["'`])((?:\\.|(?!\1)[^\\])*)\1/g)) {
        for (const tok of m[2].split(/\s+/)) {
          const base = tok.replace(/^[^:]*:/g, '')
          if (!/^rounded(-|$)/.test(base)) continue
          if (/^rounded-(full|none|inherit)$/.test(base)) continue
          if (/^rounded-(t|b|l|r|tl|tr|br|bl)-\[inherit\]$/.test(base)) continue
          if (allowed.test(base)) continue
          offenders.push(`${rel}: ${tok}`)
        }
      }
    }
  }
  for (const r of roots) scan(r)
  assert(offenders.length === 0, `радиус вне шкалы: ${[...new Set(offenders)].slice(0, 5).join(', ')}`)

  // tailwind-merge обязан знать inner, иначе он потеряет rounded-[var(--radius-inner)]
  // при конфликте с другим rounded-* и класс молча исчезнет.
  const utils = fs.readFileSync(path.join(SRC, 'lib', 'utils.ts'), 'utf8')
  assert(/"inner"/.test(utils), 'tailwind-merge не знает радиус inner')

  // Контекстное меню, Dropdown, Command, Menubar и Select держат одинаковую
  // высоту строки: 20px line-height + 6px сверху/снизу = 32px. Контейнер
  // панели оставляет 4px рамки, а пункт — по 8px по горизонтали.
  const drop = fs.readFileSync(path.join(UI, 'dropdown-menu.tsx'), 'utf8')
  assert(/rounded-\[var\(--radius-inner\)\] px-2 py-1\.5/.test(drop), 'DropdownMenu: вертикальный отступ строки меньше 6px')
  const ctx = fs.readFileSync(path.join(UI, 'context-menu.tsx'), 'utf8')
  assert((ctx.match(/rounded-\[var\(--radius-inner\)\] px-2 py-1\.5/g) || []).length >= 2, 'ContextMenu: item/sub-trigger должны иметь py-1.5')
  assert((ctx.match(/py-1\.5 pr-2 pl-8/g) || []).length === 2, 'ContextMenu: checkbox/radio должны иметь py-1.5')
  const cmd = fs.readFileSync(path.join(UI, 'command.tsx'), 'utf8')
  assert(/rounded-\[var\(--radius-inner\)\] px-2 py-1\.5/.test(cmd), 'Command: вертикальный отступ строки меньше 6px')
  assert(/h-10 w-full bg-transparent py-2 text-base/.test(cmd), 'CommandInput: padding не помещается в контрол высотой 40px')
  const menu = fs.readFileSync(path.join(UI, 'menubar.tsx'), 'utf8')
  assert(/flex h-10 items-center gap-1 rounded-\[var\(--radius-control\)\].*p-1/.test(menu), 'Menubar: нет 40px оболочки с 4px внутренним полем')
  assert((menu.match(/rounded-\[var\(--radius-inner\)\] px-2 py-1\.5/g) || []).length === 2, 'Menubar: item/sub-trigger должны иметь py-1.5')
  assert((menu.match(/py-1\.5 pr-2 pl-8/g) || []).length === 2, 'Menubar: checkbox/radio должны иметь py-1.5')
  const sel = fs.readFileSync(path.join(UI, 'select.tsx'), 'utf8')
  assert(/rounded-\[var\(--radius-item\)\] py-1\.5 pr-8 pl-2/.test(sel), 'Select: строка должна иметь py-1.5')
  const sidebar = fs.readFileSync(path.join(UI, 'sidebar.tsx'), 'utf8')
  assert(/px-2 py-1\.5 text-micro font-medium text-muted-foreground/.test(sidebar), 'Sidebar: отступ заголовка группы слишком плотный')
  const scroller = fs.readFileSync(path.join(UI, 'message-scroller.tsx'), 'utf8')
  assert(/bg-background px-3 py-1\.5 text-micro/.test(scroller), 'MessageScroller: плавающая кнопка сжата по вертикали')
  const nav = fs.readFileSync(path.join(UI, 'navigation-menu.tsx'), 'utf8')
  assert(/flex flex-col gap-1 rounded-\[var\(--radius-item\)\] p-2/.test(nav), 'ссылка NavigationMenu не концентрична панели (p-2 → 12)')
})

test('иконки — только Solar linear: один стиль, один пакет, толщина токеном', () => {
  // Владелец выбрал Solar Icons (linear) вместо lucide: у lucide 24px-сетка
  // и скруглённые концы — «добрый» рисунок, у Solar 1.8px-штрих на той же
  // сетке плотнее и строже. Вторая иконочная библиотека в пакете — это
  // двойной вес и разнобой штрихов на одном экране, поэтому проверяем,
  // что lucide не вернулся и стиль у всех импортов один.
  const roots = [UI, path.resolve(ROOT, '..', 'ui-demo', 'src')]
  const offenders = []
  const scan = (dir) => {
    if (!fs.existsSync(dir)) return
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) { scan(full); continue }
      if (!/\.tsx?$/.test(entry.name)) continue
      const code = fs.readFileSync(full, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
      const rel = path.relative(ROOT, full)
      if (/from\s+["']lucide-react["']/.test(code)) offenders.push(rel + ': lucide-react')
      for (const m of code.matchAll(/from\s+["'](@solar-icons\/react[^"']*)["']/g)) {
        const sub = m[1]
        // Разрешены только linear и тип Icon из lib/types.
        if (sub !== '@solar-icons/react/linear' && sub !== '@solar-icons/react/lib/types') {
          offenders.push(rel + ': ' + sub)
        }
      }
      // Старые имена lucide в JSX не должны пережить замену.
      if (/<(ChevronDown|ChevronRight|ChevronLeft|ChevronUp|MoreHorizontal|Loader2|Trash2|TriangleAlert|CircleAlert|CircleCheck|FileText|CalendarDays|ArrowUpDown|PanelLeft)\b/.test(code)) {
        offenders.push(rel + ': имя lucide в JSX')
      }
    }
  }
  for (const r of roots) scan(r)
  assert(offenders.length === 0, `иконки мимо Solar linear: ${[...new Set(offenders)].slice(0, 5).join(', ')}`)

  // Толщина штриха — токен в обеих темах и CSS-правило, а не число в 41 файле.
  assert(/--solar-stroke-width:\s*1\.8/.test(styles), 'нет --solar-stroke-width')
  assert(/svg\.solar\s*\{[^}]*stroke-width:\s*var\(--solar-stroke-width/.test(styles), 'нет правила толщины штриха для svg.solar')

  // Зависимости: Solar объявлен и в библиотеке, и в витрине; lucide ушёл.
  const pkgUi = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
  const pkgDemoPath = path.resolve(ROOT, '..', 'ui-demo', 'package.json')
  assert(pkgUi.dependencies['@solar-icons/react'], '@trikern/ui: нет @solar-icons/react в зависимостях')
  assert(!pkgUi.dependencies['lucide-react'], '@trikern/ui: lucide-react всё ещё в зависимостях')
  if (fs.existsSync(pkgDemoPath)) {
    const pkgDemo = JSON.parse(fs.readFileSync(pkgDemoPath, 'utf8'))
    assert(pkgDemo.dependencies['@solar-icons/react'], '@trikern/ui-demo: нет @solar-icons/react')
  }
})

test('пакет только ESM: один формат сборки, require-ветки нет', () => {
  // @solar-icons/react и hazeglow объявляют в exports лишь import-условие,
  // поэтому dist/cjs в Node не открывается (ERR_PACKAGE_PATH_NOT_EXPORTED).
  // Собирать формат, который гарантированно не грузится, — значит держать
  // мёртвую ветку и обещать потребителю то, чего нет. Владелец выбрал
  // ESM-only: проверяем, что CJS не вернулся ни в конфиге, ни в exports.
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
  assert(pkg.type === 'module', 'package.json: нет "type": "module"')
  assert(/^(\.\/)?dist\/esm\/index\.js$/.test(pkg.main), `main ведёт не в ESM: ${pkg.main}`)
  assert(!/cjs/.test(pkg.scripts.build), 'build всё ещё собирает cjs')
  assert(!fs.existsSync(path.join(ROOT, 'tsconfig.cjs.json')), 'tsconfig.cjs.json вернулся')
  const root = pkg.exports['.']
  assert(root.default && root.types, 'exports["."] без default/types')
  assert(!('require' in root) && !('import' in root), 'exports["."] снова разветвлён на import/require')
  assert(/dist\/esm\/index\.js$/.test(root.default), `exports["."].default не в ESM: ${root.default}`)
  const tok = pkg.exports['./tokens']
  assert(!('require' in tok), 'exports["./tokens"] снова с require-веткой')
  const fin = fs.readFileSync(path.resolve(ROOT, '..', '..', 'scripts', 'finalize-dist.js'), 'utf8')
  assert(!/type": "commonjs/.test(fin), 'finalize-dist пишет dist/cjs/package.json')
  assert(/clean-dist\.js/.test(pkg.scripts.build), 'build не удаляет устаревшие файлы из dist')
  const cleaner = fs.readFileSync(path.resolve(ROOT, '..', '..', 'scripts', 'clean-dist.js'), 'utf8')
  assert(/rmSync\(DIST, \{\s*recursive: true, force: true \}\)/.test(cleaner), 'clean-dist не очищает dist перед сборкой')
  // Зависимости, ради которых CJS и умер, на месте и всё ещё ESM-only.
  for (const dep of ['@solar-icons/react', 'hazeglow']) {
    assert(pkg.dependencies[dep], `нет зависимости ${dep}`)
  }
})

test('Sidebar: сворачивание в иконки, Sheet на узком экране, подсказки и Cmd/Ctrl+B', () => {
  // Свернуть панель в иконки без подсказок значит оставить пользователя
  // с рядом безымянных значков. А на телефоне панель шириной 240px
  // рядом с контентом не помещается — там нужен оверлей (Sheet), а не
  // ужимание.
  const sb = fs.readFileSync(path.join(UI, 'sidebar.tsx'), 'utf8')
  const code = sb.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  assert(/matchMedia/.test(code), 'нет определения узкого экрана через matchMedia')
  assert(/<Sheet\b/.test(code) && /<SheetContent\b/.test(code), 'на мобильном не Sheet')
  assert(/data-mobile="true"/.test(code), 'мобильная панель не помечена data-mobile')
  assert(/SheetTitle/.test(code), 'у мобильной панели нет SheetTitle')
  assert(/<Tooltip\b/.test(code) && /<TooltipProvider\b/.test(code), 'подсказки свёрнутых пунктов не встроены')
  assert(/tooltip\?:\s*string/.test(code), 'SidebarMenuButton не принимает tooltip')
  assert(/PanelLeftCloseIcon/.test(code) && /PanelLeftOpenIcon/.test(code), 'триггер без иконок закрыть/открыть')
  assert(/collapsible\??:\s*"icon"\s*\|\s*"offcanvas"/.test(code), 'нет режима collapsible')
  assert(/offcanvas/.test(code), 'offcanvas не реализован')
  assert(/metaKey \|\| event\.ctrlKey/.test(code), 'нет шортката Cmd/Ctrl+B')
  assert(/isContentEditable/.test(code), 'шорткат перехватывает ввод в полях')
  assert(/\[&>span:not\(\[data-slot\]\)\]:sr-only/.test(code), 'свёрнутая подпись не уходит в sr-only')
  assert(/aria-expanded/.test(code), 'триггер не сообщает состояние')
  // Витрина показывает всё, ради чего панель доработана: иконки и tooltip.
  const demo = fs.readFileSync(path.resolve(ROOT, '..', 'ui-demo', 'src', 'pages', 'LayoutPage.tsx'), 'utf8')
  assert(/tooltip="Обзор"/.test(demo), 'витрина не показывает tooltip свёрнутого пункта')
})

test('оверлей не рисует вторую поверхность: Command внутри Popover/Dialog — без стекла', () => {
  // PopoverContent и DialogContent уже несут surface-glass, радиус и кромку.
  // Командная палитра, положенная внутрь с собственным surface-glass,
  // давала двойное размытие и двойную кромку — «панель в панели».
  const cmd = fs.readFileSync(path.join(UI, 'command.tsx'), 'utf8')
  assert(/surface\?:\s*"panel"\s*\|\s*"bare"/.test(cmd), 'у Command нет пропа surface')
  assert(/surface === "panel" && .*surface-glass/.test(cmd), 'стекло не отключается у surface="bare"')
  assert(/<Command surface="bare"/.test(cmd), 'CommandDialog кладёт Command со своей поверхностью')
  const combo = fs.readFileSync(path.join(UI, 'combobox.tsx'), 'utf8')
  assert(/<PopoverContent[^>]*p-0[^>]*>[\s\S]{0,200}<Command surface="bare"/.test(combo), 'Combobox: Command внутри Popover со своей поверхностью')
  const dp = fs.readFileSync(path.join(UI, 'date-picker.tsx'), 'utf8')
  const popovers = dp.match(/<PopoverContent className="[^"]*"/g) || []
  assert(popovers.length >= 2 && popovers.every((m) => /overflow-hidden/.test(m) && /p-0/.test(m)), 'DatePicker: PopoverContent без overflow-hidden p-0')
  // Вторая рамка бывает и от витрины: контейнер с border вокруг Command
  // surface="panel" даёт пару «рамка + кромка стекла» — как в баг-репорте.
  const adv = fs.readFileSync(path.resolve(ROOT, '..', 'ui-demo', 'src', 'pages', 'AdvancedPage.tsx'), 'utf8')
  assert(!/<div className="[^"]*border[^"]*"\s*>\s*<Command/.test(adv), 'витрина: Command обёрнут в рамку — двойная кромка')
})

test('Calendar говорит по-русски по умолчанию, а не «December / Su Mo»', () => {
  // DatePicker форматирует дату локалью ru («12 дек. 2025»), а календарь
  // под ним рисовал английские месяцы и неделю с воскресенья: одна панель,
  // два языка. Локаль теперь по умолчанию русская в самом Calendar.
  const cal = fs.readFileSync(path.join(UI, 'calendar.tsx'), 'utf8')
  const code = cal.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  assert(/import \{ ru \} from "react-day-picker\/locale"/.test(cal), 'Calendar не импортирует локаль ru из react-day-picker')
  assert(/locale = ru/.test(code), 'у Calendar нет локали по умолчанию')
  assert(/<DayPicker[\s\S]{0,300}locale=\{locale\}/.test(code), 'DayPicker не получает locale')
  assert(/export \{ Calendar, ru \}/.test(cal), 'ru больше не реэкспортируется')
  // DatePicker берёт ru осознанно: два пакета — два ru, не путать.
  const dp = fs.readFileSync(path.join(UI, 'date-picker.tsx'), 'utf8')
  assert(/import \{ ru as dateFnsRu \} from "date-fns\/locale"/.test(dp), 'DatePicker: локаль date-fns не переименована')
  assert(!/\{ locale: ru \}/.test(dp), 'DatePicker ссылается на необъявленный ru')
})

test('поповеры, календарь и таблицы ужимаются на узких экранах', () => {
  const calendar = fs.readFileSync(path.join(UI, 'calendar.tsx'), 'utf8')
  assert(/"size-7 p-0 font-normal sm:size-9"/.test(calendar), 'ячейки календаря не уменьшаются на телефоне')

  for (const file of ['popover.tsx', 'hover-card.tsx', 'dropdown-menu.tsx', 'context-menu.tsx', 'menubar.tsx']) {
    const source = fs.readFileSync(path.join(UI, file), 'utf8')
    assert(/max-w-\[calc\(100vw-2rem\)\]/.test(source), `${file}: контент может выйти за ширину экрана`)
  }

  const dataTable = fs.readFileSync(path.join(UI, 'data-table.tsx'), 'utf8')
  assert(/flex min-w-0 flex-col gap-3 sm:flex-row/.test(dataTable), 'DataTable footer не перестраивается в колонку на мобильном')
  assert(/flex min-w-0 flex-wrap items-center justify-between gap-2/.test(dataTable), 'элементы пагинации DataTable не переносятся')

  const pagination = fs.readFileSync(path.join(UI, 'pagination.tsx'), 'utf8')
  assert(/flex max-w-full flex-row flex-wrap items-center justify-center gap-1/.test(pagination), 'Pagination не переносит элементы на узком экране')
})

test('кнопка знает свои состояния, а не только вид', () => {
  // Смешанный подход: кнопка умная на один шаг. Три состояния, которые
  // на каждом экране пишут заново, — loading, success, disabledReason.
  const button = fs.readFileSync(path.join(UI, 'button.tsx'), 'utf8')
  assert(/loading\?:\s*boolean/.test(button), 'нет пропа loading')
  assert(/success\?:\s*boolean/.test(button), 'нет пропа success')
  assert(/disabledReason\?:\s*string/.test(button), 'нет пропа disabledReason')
  // Успех обязан гаснуть сам, иначе кнопка залипает в «готово»
  assert(/setTimeout/.test(button) && /successDuration/.test(button), 'success не сбрасывается по таймеру')
  // Загрузка обязана блокировать повторное нажатие
  assert(/locked/.test(button), 'нет блокировки во время loading/success')
  // Доступность: busy и причина
  assert(/aria-busy/.test(button), 'нет aria-busy для загрузки')
  assert(/role="tooltip"/.test(button), 'причина отключения не озвучивается')
  // aria-disabled вместо disabled: нативная блокировка не даёт показать причину
  assert(/aria-disabled/.test(button), 'отключение не через aria-disabled')
})

test('витрина не теряет группы, оверлеи и RTL-компонент', () => {
  const group = fs.readFileSync(path.join(UI, 'button-group.tsx'), 'utf8')
  assert(/role="group"/.test(group), 'ButtonGroup не сообщает роль group')
  assert(/rounded-l-none/.test(group) && /rounded-r-none/.test(group), 'соседние сегменты не склеены')
  const separator = group.slice(group.indexOf('function ButtonGroupSeparator'))
  assert(/role="separator"/.test(separator) && /aria-orientation="vertical"/.test(separator), 'разделитель не помечен как вертикальный')

  const demo = path.resolve(ROOT, '..', 'ui-demo', 'src')
  const buttons = fs.readFileSync(path.join(demo, 'pages', 'ButtonsPage.tsx'), 'utf8')
  assert(/<ButtonGroup aria-label="Формат экспорта">/.test(buttons), 'нет видимой группы независимых действий')
  assert(/<ButtonGroupSeparator/.test(buttons), 'витрина не показывает разделитель групп')
  const nav = fs.readFileSync(path.join(demo, 'lib', 'nav.ts'), 'utf8')
  assert(/id: "buttons"[\s\S]*?components: \["Button", "ButtonGroup", "Badge"/.test(nav), 'ButtonGroup спрятан не в разделе кнопок')
  assert(/id: "forms"[\s\S]*?"Choice", "ChoiceGroup"/.test(nav), 'Choice и ChoiceGroup не обнаруживаются среди форм')

  const overlays = fs.readFileSync(path.join(demo, 'pages', 'OverlaysPage.tsx'), 'utf8')
  assert(/<Drawer>/.test(overlays) && /<HoverCard>/.test(overlays), 'Drawer или HoverCard перечислен, но не показан')
  const forms = fs.readFileSync(path.join(demo, 'pages', 'FormsPage.tsx'), 'utf8')
  assert(/<DirectionProvider dir="rtl">/.test(forms), 'DirectionProvider перечислен, но не показан')
  const app = fs.readFileSync(path.join(demo, 'App.tsx'), 'utf8')
  assert(/<Toaster\s*\/>/.test(app), 'глобальный Toaster не смонтирован')
})

test('Field держит счётчик, префикс и связи', () => {
  // Field — микро-форма, а не обёртка: он берёт на себя то, что в каждом
  // проекте пишут заново.
  const f = fs.readFileSync(path.join(UI, 'field.tsx'), 'utf8')
  assert(/maxLength\?:\s*number/.test(f), 'нет лимита символов')
  assert(/prefix\?:\s*React\.ReactNode/.test(f), 'нет префикса')
  assert(/suffix\?:\s*React\.ReactNode/.test(f), 'нет суффикса')
  // Счётчик обязан быть в aria-describedby, иначе скринридер о нём молчит
  assert(/counterId/.test(f) && /aria-describedby/.test(f), 'счётчик не связан с полем')
  assert(/aria-live/.test(f), 'счётчик не объявляется при вводе')
  // Появление ошибки — мгновенное, без перехода: это факт, не анимация
  assert(/role=\{?\s*error\s*\?\s*"alert"/.test(f) || /role=\{error \? "alert"/.test(f), 'ошибка без role=alert')
})

test('Card умеет скелетон и не съезжает при наведении', () => {
  // Пользователь: подъём при наведении — лишнее. Наведение меняет цвет,
  // а не положение: сдвиг ломает сетку.
  const card = fs.readFileSync(path.join(UI, 'card.tsx'), 'utf8')
  assert(/loading\?:\s*boolean/.test(card), 'нет пропа loading')
  assert(/CardSkeleton/.test(card), 'нет скелетона')
  assert(!/hover:-translate-y/.test(card), 'карточка поднимается при наведении')
  assert(!/motion-safe:hover:-translate/.test(card), 'карточка поднимается при наведении')
  assert(/featured: "border-2 border-border bg-card"/.test(card), 'featured добавляет лишнюю цветную рамку/кольцо')
  assert(!/featured: [^\n]*ring-/.test(card), 'featured рисует декоративное кольцо')
  // interactive обязан быть кнопкой для клавиатуры
  assert(/role=\{?\s*clickable\s*\?\s*"button"/.test(card) || /role=\{clickable/.test(card), 'нет role=button')
  assert(/Enter/.test(card) && /" "/.test(card), 'Enter/Space не обрабатываются')
})

test('Крестики, копирование и разделители выровнены по своим строкам', () => {
  const command = fs.readFileSync(path.join(UI, 'command.tsx'), 'utf8')
  assert(/<DialogContent className="overflow-hidden p-0 \[&_\[data-slot=dialog-close\]\]:top-1 \[&_\[data-slot=dialog-close\]\]:right-1 \[&_\[data-slot=command-input-wrapper\]\]:pr-14">/.test(command), 'крестик CommandDialog должен быть в 4px от краёв и не перекрывать строку поиска')

  // Обычные Dialog и Sheet имеют внутренний padding: их крестик должен
  // оставаться привязан к верхней строке контента, в отличие от CommandDialog.
  for (const file of ['dialog.tsx', 'sheet.tsx']) {
    const source = fs.readFileSync(path.join(UI, file), 'utf8')
    assert(/absolute top-5 right-5 inline-flex size-8 items-center justify-center/.test(source), `${file}: кнопка закрытия потеряла свою сетку`)
    assert(/\[&_svg\]:size-4/.test(source), `${file}: иконка закрытия не центрируется в кнопке`)
  }
  const toast = fs.readFileSync(path.join(UI, 'toast.tsx'), 'utf8')
  assert(/absolute top-3 right-3 inline-flex size-6 items-center justify-center/.test(toast), 'крестик Toast не центрирован в hit-area')
  const breadcrumb = fs.readFileSync(path.join(UI, 'breadcrumb.tsx'), 'utf8')
  assert(/className=\{cn\("flex items-center \[&>svg\]:size-3\.5"/.test(breadcrumb), 'иконка-разделитель Breadcrumb смещается по baseline текста')

  const codeBlock = fs.readFileSync(path.join(UI, 'code-block.tsx'), 'utf8')
  assert(/min-h-8 shrink-0 items-center/.test(codeBlock) && /copyButton\("ml-1"\)/.test(codeBlock), 'копирование перекрывает имя/язык в шапке CodeBlock')
  assert(/size-7 shrink-0 items-center justify-center/.test(codeBlock), 'иконка копирования не выровнена по центру hit-area')
  assert(/copyButton\("absolute top-2 right-2"\)/.test(codeBlock) && /!hasHeader && "pt-12"/.test(codeBlock), 'в CodeBlock без шапки кнопка перекрывает первые строки кода')
})

test('Table знает плотность и залипающую шапку', () => {
  const table = fs.readFileSync(path.join(UI, 'table.tsx'), 'utf8')
  assert(/density\?:\s*TableDensity/.test(table), 'нет пропа density')
  assert(/stickyHeader\?:\s*boolean/.test(table), 'нет пропа stickyHeader')
  for (const d of ['compact', 'normal', 'relaxed']) {
    assert(table.includes(d + ':'), `нет режима ${d}`)
  }
  // Отступы ячеек вместе с line-height 24px дают ту же высоту содержимого,
  // что и шапка: 36 / 44 / 56px. Разделительная hairline не считается padding.
  assert(/compact: \{ head: "h-9 px-2\.5", cell: "px-2\.5 py-1\.5" \}/.test(table), 'compact: строка/шапка не равны 36px')
  assert(/normal: \{ head: "h-11 px-3", cell: "px-3 py-2\.5" \}/.test(table), 'normal: строка/шапка не равны 44px')
  assert(/relaxed: \{ head: "h-14 px-4", cell: "px-4 py-4" \}/.test(table), 'relaxed: строка/шапка не равны 56px')
  // Sticky без фона на th не работает: строки просвечивают сквозь шапку
  assert(/_th\]:bg-card|_th\]\s*:bg-|_th\]:bg-/.test(table), 'у залипающей шапки нет фона')
})

test('Dialog держит размер, иконку и не закрывается во время запроса', () => {
  const d = fs.readFileSync(path.join(UI, 'dialog.tsx'), 'utf8')

  for (const size of ['sm', 'md', 'lg']) {
    assert(d.includes(size + ': "max-w-'), `нет размера ${size}`)
  }

  // Пока идёт запрос, окно не закрывается ни одним из способов:
  // Esc посреди сохранения — это потерянная работа, а не «передумал».
  assert(/busy\?:\s*boolean/.test(d), 'нет пропа busy')
  assert((d.match(/if \(busy\) event\.preventDefault\(\)/g) || []).length === 2, 'Esc и клик мимо не блокируются при busy')
  assert(/showCloseButton && !busy/.test(d), 'крестик виден во время запроса')
  assert(/aria-busy=\{busy/.test(d), 'нет aria-busy')

  // Прокрутка принадлежит телу: шапка и действия не уезжают
  assert(/data-slot="dialog-body"/.test(d), 'нет DialogBody')
  assert(/DialogBody/.test(d) && /overflow-y-auto/.test(d), 'тело не прокручивается само')

  // Иконка над заголовком; тон повторяет смысл действия, а не украшает
  assert(/icon\?:\s*React\.ReactNode/.test(d), 'нет пропа icon у DialogHeader')
  for (const tone of ['info', 'success', 'warning', 'destructive']) {
    assert(d.includes(tone + ':'), `нет тона ${tone}`)
  }

  assert(!/shadow-/.test(d), 'у диалога появилась тень')
})

test('Поля собираются из одной фабрики, а не из копий', () => {
  const input = fs.readFileSync(path.join(UI, 'input.tsx'), 'utf8')
  const ta = fs.readFileSync(path.join(UI, 'textarea.tsx'), 'utf8')
  const sel = fs.readFileSync(path.join(UI, 'select.tsx'), 'utf8')

  // Одна фабрика: пока у каждого поля свои классы, они расходятся —
  // именно это и случилось (Input залитый, Select с рамкой, Textarea на bg-background)
  assert(/export \{ fieldBase, fieldStates \}/.test(input), 'фабрика не экспортируется')
  assert(/fieldBase/.test(ta) && /fieldStates/.test(ta), 'Textarea не на фабрике')
  assert(/fieldBase/.test(sel) && /fieldStates/.test(sel), 'Select не на фабрике')

  // Фон полей — карточка, не подложка: залитое поле без рамки рядом
  // с полем в рамке — два компонента на вид
  {
    const taCode = ta.split('\n').filter((l) => !l.trim().startsWith('*') && !l.trim().startsWith('//')).join('\n')
    assert(!taCode.includes('bg-background'), 'Textarea на bg-background')
  }
  assert(/bg-card/.test(input), 'фабрика без bg-card')

  // Дефолт — рамка: filled остаётся вариантом, а не основным видом
  assert(/variant: "outline",/.test(input), 'дефолт не outline')
})

test('Стекло: одна утилита, 1px кромка и блик, запас для старых браузеров', () => {
  const css = fs.readFileSync(path.join(SRC, 'styles.css'), 'utf8')
  const sonner = fs.readFileSync(path.join(UI, 'sonner.tsx'), 'utf8')

  assert(/--glass-fill/.test(css) && /--glass-blur/.test(css), 'нет токенов стекла')
  // @utility, а не @layer utilities: только так Tailwind префиксует утилиту
  // вариантами. С классом из @layer max-lg:surface-glass-bar не генерируется,
  // и navbar молча остаётся без стекла — так и случилось.
  assert(/@utility surface-glass\s*\{/.test(css), 'стекло не через @utility')
  assert(/@utility surface-glass-soft\s*\{/.test(css), 'нет мягкой версии')
  assert(/@utility surface-glass-bar\s*\{/.test(css), 'нет версии для шапок')
  assert(/backdrop-filter: blur/.test(css), 'стекло без размытия')

  // Кромка — 1px приглушённого серого: у X невидимость края сделана цветом,
  // а не толщиной. Сначала стояло 2px — владелец поправил, у X 1px.
  assert(/inset 0 0 0 1px var\(--glass-edge\)/.test(css), 'кромка не 1px')
  assert(!/0 0 0 2px var\(--glass-edge\)/.test(css), 'где-то остался 2px')
  assert(/inset 0 -1px 0 0 var\(--glass-edge\)/.test(css), 'у шапки кромка не 1px снизу')
  assert(/--glass-edge: oklch\(0\.55 0\.003 264/.test(css), 'кромка не приглушённый серый')

  // Внутренний блик сверху — вторая половина стекла: с ним поверхность
  // читается слоем материала, без него кромка просто обводит плоскость.
  assert(/--glass-highlight/.test(css), 'нет токена блика')
  assert(/inset 0 1px 0 0 var\(--glass-highlight\)/.test(css), 'нет блика сверху')

  // Шапка плотнее уведомлений: под ней прокручивается страница целиком
  assert(/--glass-fill-strong/.test(css), 'нет плотного заполнения для шапок')

  // Без поддержки backdrop-filter полупрозрачность без размытия выглядит грязью
  assert(/@supports not/.test(css), 'нет фолбэка для браузеров без backdrop-filter')

  // Sonner задаёт фон, border и внешний shadow селектором с двумя
  // data-атрибутами — одной утилиты недостаточно. Scoped-правило обязано
  // вернуть заливку и ту же inset-кромку, не снимать её через shadow-none.
  assert(/\.toaster \[data-sonner-toast\]\[data-styled="true"\]\s*\{[\s\S]{0,240}inset 0 0 0 1px var\(--glass-edge\)/.test(css), 'Sonner не получил общую inset-кромку')
  assert(/\.toaster \[data-sonner-toast\]\[data-styled="true"\]:focus-visible\s*\{[^}]*outline:/.test(css), 'у Sonner Toast нет видимого фокуса')
  assert(!/!shadow-none/.test(sonner), 'кромка Sonner снова обнулена')
  assert(/surface-glass-soft/.test(sonner), 'Sonner Toast не на стекле')
  const radixToast = fs.readFileSync(path.join(UI, 'toast.tsx'), 'utf8')
  assert(/surface-glass-soft/.test(radixToast), 'Radix Toast не на стекле')

  // Стекло — только у парящих слоёв. Карточки и поля не размываются:
  // там важна читаемость, а не глубина.
  assert(!/surface-glass/.test(fs.readFileSync(path.join(UI, 'card.tsx'), 'utf8')), 'стекло протекло в карточку')
  assert(!/surface-glass/.test(fs.readFileSync(path.join(UI, 'input.tsx'), 'utf8')), 'стекло протекло в поле')
})

test('Стекло применено во всех парящих слоях, а не в двух местах', () => {
  // Правило кромки сначала стояло только у тоста и шапки, а диалоги,
  // меню и поповеры оставались плотными: два разных материала на одном
  // экране читаются как небрежность. Список ниже — все парящие слои
  // библиотеки. Новый оверлей обязан попасть в стекло или объяснить,
  // почему он плотный.
  const floating = [
    'dialog.tsx', 'alert-dialog.tsx', 'sheet.tsx', 'drawer.tsx',
    'popover.tsx', 'dropdown-menu.tsx', 'context-menu.tsx', 'select.tsx',
    'menubar.tsx', 'navigation-menu.tsx', 'hover-card.tsx', 'command.tsx',
    'toast.tsx', 'sonner.tsx',
  ]
  const missing = []
  for (const f of floating) {
    const src = fs.readFileSync(path.join(UI, f), 'utf8')
    if (!/surface-glass/.test(src)) missing.push(f)
  }
  assert(missing.length === 0, `без стекла: ${missing.join(', ')}`)

  // Плотная поверхность под стеклом была бы двойной работой: фон уже
  // залит через --glass-fill. Ловим остатки, чтобы не вернулись.
  const solid = []
  for (const f of floating) {
    const src = fs.readFileSync(path.join(UI, f), 'utf8')
    if (/bg-\[var\(--surface-container\)\]/.test(src)) solid.push(f)
  }
  assert(solid.length === 0, `плотная поверхность под стеклом: ${solid.join(', ')}`)
})

test('Select: строка 32px, ширина по содержимому', () => {
  const sel = fs.readFileSync(path.join(UI, 'select.tsx'), 'utf8')
  const code = sel.split('\n').filter((l) => !l.trim().startsWith('//')).join('\n')

  // 20px line box + 6px сверху/снизу = 32px: удобная область выбора,
  // одинаковая с DropdownMenu, Command, ContextMenu и Menubar.
  assert(/py-1\.5 pr-8 pl-2/.test(sel), 'SelectItem должен иметь по 6px вертикального воздуха')
  assert(/leading-5/.test(sel), 'нет явного интерлиньяжа 20px')

  // Одна поверхность — один радиус
  assert(/select-content[\s\S]{0,600}radius-panel|radius-panel[\s\S]{0,600}select-item/.test(sel), 'у списка не радиус панели')

  // Ширина по содержимому: Radix пишет minWidth инлайном, поэтому нужен !
  assert(/!min-w-/.test(code), 'ширина списка привязана к триггеру')
  assert(!code.includes('w-full min-w-[var(--radix-select-trigger-width)]'), 'viewport тянется на ширину триггера')

  // Курсор и отсутствие разрядки на метке
  assert(/cursor-pointer/.test(sel), 'пункт без курсора-поинтера')
  assert(!code.includes('tracking-wide'), 'вернулась разрядка на метке')

  // Триггер той же высоты, что Input md — 40px
  assert(/h-10 items-center justify-between/.test(sel) && /flex/.test(sel), 'триггер не 40px')
})

test('DropdownMenu: строка 32px, радиус панели, шорткат без разрядки', () => {
  const dm = fs.readFileSync(path.join(UI, 'dropdown-menu.tsx'), 'utf8')

  // 20px line box + 6px сверху/снизу = 32px; горизонтальные 8px остаются
  // в тех же пропорциях. Группы вариантов наследуют itemBase.
  assert(/px-2 py-1\.5/.test(dm), 'DropdownMenu itemBase должен иметь 6px вертикального воздуха')
  assert(/leading-5/.test(dm), 'нет явного интерлиньяжa 20px')

  // Одна поверхность — один радиус: меню, диалог, панель
  assert(/dropdown-menu-content[\s\S]{0,400}radius-panel/.test(dm), 'у меню не радиус панели')

  // Шорткат: разрядка ломает «⌘O»
  {
    const code = dm.split('\n').filter((l) => !l.trim().startsWith('//')).join('\n')
    assert(!code.includes('tracking-widest'), 'вернулась разрядка на шорткатах')
  }
  assert(/tabular-nums/.test(dm), 'шорткаты без табличных цифр')

  // Шорткат — «код» клавиши, а не проза меню: моноширинный шрифт у всех
  // четырёх меню одинаковый, иначе ⌘S в Menubar и в DropdownMenu набраны
  // разными шрифтами. Раньше DropdownMenu был font-ui против трёх font-mono.
  for (const file of ['dropdown-menu.tsx', 'context-menu.tsx', 'menubar.tsx']) {
    const src = fs.readFileSync(path.join(UI, file), 'utf8')
    assert(/font-mono[^"]*tabular-nums|tabular-nums[^"]*font-mono/.test(src), `${file}: шорткат не моноширинный`)
  }

  // Меню кликабельно — курсор-поинтер, а не default
  assert(/cursor-pointer/.test(dm), 'пункт меню без курсора-поинтера')
})

test('Tooltip: контраст через тему, а не фиксированные цвета', () => {
  const tt = fs.readFileSync(path.join(UI, 'tooltip.tsx'), 'utf8')

  // Подсказка была светло-серой в обеих темах: в светлой она висела
  // на почти белом фоне с контрастом 1.0. Инверсия через пару
  // foreground/background даёт ~28:1 на тексте и ~11:1 к странице.
  assert(/bg-foreground text-background/.test(tt), 'подсказка не инвертирует тему')
  assert(!/--on-dark|#F4F4F4/.test(tt), 'вернулись фиксированные цвета')
  assert(!/shadow-/.test(tt), 'у подсказки появилась тень')

  // Только проявление: подсказка — реплика, а не событие.
  assert(!/zoom-in/.test(tt), 'подсказка масштабируется')

  // 320px — это абзац, подсказка на 256 читается
  assert(/max-w-\[16rem\]/.test(tt), 'ширина подсказки не ограничена 16rem')

  // Закрытие короче появления
  assert(/data-\[state=closed\]:duration-\[var\(--motion-instant\)\]/.test(tt), 'закрытие не быстрее появления')

  // Стрелка опциональна: у далёкой подсказки нужна, у ближней — шум
  assert(/arrow\?:\s*boolean/.test(tt) && /TooltipArrow/.test(tt), 'нет стрелки')
})

test('AlertDialog: тон задаёт кнопку, поверхность остаётся нейтральной', () => {
  const ad = fs.readFileSync(path.join(UI, 'alert-dialog.tsx'), 'utf8')

  // Публичные тона сохранены, но ни один из них не рисует декоративную полосу.
  for (const tone of ['info', 'warning', 'destructive']) {
    assert(ad.includes(tone + ':'), `нет тона ${tone}`)
  }
  assert(!/before:absolute|before:bg-(info|warning|destructive)/.test(ad), 'вернулась цветная полоса')
  assert(/surface-glass p-6 font-ui text-foreground/.test(ad), 'сверху остался лишний отступ под полосу')

  // Тон идёт в действие: удаление красное, обычное подтверждение — primary.
  assert(/TONE_TO_ACTION/.test(ad), 'кнопка действия не следует тону')
  assert(/destructive: "destructive"/.test(ad), 'у destructive нет красной кнопки')
  assert(/AlertDialogToneContext/.test(ad), 'тон не доходит до кнопки')
  assert(/TONE_TO_ACTION\[tone/.test(ad), 'кнопка не читает тон из контекста')

  // Заголовок — та же шкала, что у Dialog.
  assert(!/text-lg font-semibold/.test(ad), 'старая шкала заголовка')
  assert(/text-h3/.test(ad), 'заголовок не на text-h3')

  // busy: Esc не закрывает во время операции.
  assert(/busy\?:\s*boolean/.test(ad), 'нет пропа busy')
  assert(/if \(busy\) event\.preventDefault\(\)/.test(ad), 'Esc закрывает во время операции')
  assert(!/onPointerDownOutside/.test(ad), 'клик мимо снова закрывает подтверждение')
  assert(!/shadow-/.test(ad), 'у подтверждения появилась тень')

  const dialog = fs.readFileSync(path.join(UI, 'dialog.tsx'), 'utf8')
  assert(/bg-muted text-muted-foreground/.test(dialog), 'иконка Dialog не нейтральная')
  assert(!/bg-(info|success|warning|destructive)\/15/.test(dialog), 'tone Dialog рисует лишнюю цветную плашку')
})

test('Статусы не зависят от цветных декоративных точек', () => {
  const avatar = fs.readFileSync(path.join(UI, 'avatar.tsx'), 'utf8')
  assert(/bg-muted text-muted-foreground/.test(avatar), 'AvatarFallback не нейтральный')
  assert(!/FALLBACK_TINTS|bg-(info|success|warning)\/20/.test(avatar), 'AvatarFallback раздаёт случайные цвета')

  const marker = fs.readFileSync(path.join(UI, 'marker.tsx'), 'utf8')
  assert(/children/.test(marker), 'Marker не показывает текст статуса')
  assert(!/dotVariants|rounded-full bg-(success|warning|destructive|info)/.test(marker), 'Marker рисует цветную точку')

  const trace = fs.readFileSync(path.join(UI, 'trace.tsx'), 'utf8')
  assert(/style\.label/.test(trace), 'Trace не показывает текстовое состояние')
  assert(/style\.color/.test(trace), 'Trace потерял семантическую окраску реального состояния')
  assert(!/style\.dot|rounded-full bg-(success|destructive)/.test(trace), 'Trace использует цветную точку вместо статуса')
})

test('Примеры и Typography имеют отступы в оболочке, не в текстовом примитиве', () => {
  const demo = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'lib', 'ui.tsx'), 'utf8')
  assert(/px-5 py-6 sm:px-6 sm:py-8/.test(demo), 'у поля примера нет внутренних отступов')
  assert(/border-t border-border px-5 py-4/.test(demo), 'код в Demo прижат к границе')
  assert(!/bg-\[color-mix|bg-muted\/90/.test(demo), 'Demo снова собирается из нескольких фоновых слоёв')

  assert(/ResizablePanelGroup direction="horizontal"/.test(demo) && /ResizableHandle withHandle/.test(demo), 'нет desktop-разделителя preview/code')
  assert(/<Tabs\b/.test(demo) && /<TabsTrigger value="preview"/.test(demo) && /<TabsTrigger value="code"/.test(demo), 'на мобильном нет переключателя превью и кода')
  assert(/<TabsContent value="preview" forceMount/.test(demo) && /<TabsContent value="code" forceMount/.test(demo) && /data-\[state=inactive\]:hidden/.test(demo), 'переключение вкладок теряет состояние демо или показывает обе панели')
  assert(/<CodeBlock/.test(demo) && /filename=\{filename\}/.test(demo), 'splitter не показывает код с именем файла')

  const typography = fs.readFileSync(path.join(UI, 'typography.tsx'), 'utf8')
  assert(!/px-5|py-6/.test(typography), 'padding витринной оболочки попал в Typography')
})

test('Мобильная навигация следует паттерну shadcn', () => {
  const app = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'App.tsx'), 'utf8')
  const css = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'styles.css'), 'utf8')
  const topNav = app.slice(app.indexOf('const TOP_LINKS'), app.indexOf('] as const', app.indexOf('const TOP_LINKS')))

  assert(/const TOP_LINKS =/.test(app) && /aria-label="Главная навигация"/.test(app) && /TOP_LINKS\.map/.test(app), 'нет общей верхней навигации для всех страниц')
  for (const label of ['Обзор', 'Документация', 'Компоненты', 'Блоки', 'Токены', 'Типографика', 'ИИ']) {
    assert(topNav.includes(`label: "${label}"`), `нет ссылки верхней навигации ${label}`)
  }
  assert(/!isHome && \([\s\S]*?<aside\b/.test(app), 'боковая навигация документации скрыта или показана на главной')

  assert(/<Popover open=\{mobileMenuOpen\} onOpenChange=\{setMobileMenuOpen\}>/.test(app), 'мобильное меню не управляется Popover')
  assert(/<PopoverTrigger asChild>/.test(app) && /<PopoverContent/.test(app), 'у Popover нет триггера или панели')
  assert(!/<Sheet(?:Trigger|Content|Header|Title)?\b/.test(app), 'мобильная навигация всё ещё использует Sheet')
  assert(/align="start"/.test(app) && /alignOffset=\{-16\}/.test(app) && /side="bottom"/.test(app) && /sideOffset=\{10\}/.test(app), 'Popover не выравнивается в полноэкранную панель под шапкой')
  assert(/h-\(--radix-popper-available-height\)/.test(app) && /w-\(--radix-popper-available-width\)/.test(app) && /overflow-y-auto overscroll-contain/.test(app), 'мобильная панель не занимает доступную область или не прокручивается')
  assert(/aria-label="Мобильная навигация Trikern UI"/.test(app) && /aria-expanded=\{mobileMenuOpen\}/.test(app) && /aria-haspopup="dialog"/.test(app), 'состояние или имя мобильной панели не объявлено доступно')
  const mobileTrigger = app.slice(app.indexOf('<PopoverTrigger asChild>'), app.indexOf('</PopoverTrigger>'))
  assert((mobileTrigger.match(/className=\{cn\(/g) || []).length === 2, 'бургер должен состоять ровно из двух линий')
  assert(/mobileMenuOpen \? "top-1\/2 -translate-y-1\/2 -rotate-45" : "top-1"/.test(mobileTrigger) && /mobileMenuOpen \? "top-1\/2 -translate-y-1\/2 rotate-45" : "top-2.5"/.test(mobileTrigger), 'две линии бургера не складываются в крестик в шапке')
  assert(/aria-label=\{mobileMenuOpen \? "Закрыть меню" : "Открыть меню"\}/.test(mobileTrigger), 'у переключателя не меняется доступная подпись')
  assert(/motion-safe:transition-\[top,transform\]/.test(mobileTrigger) && /motion-safe:duration-\[var\(--motion-instant\)\]/.test(mobileTrigger) && !/transition-all/.test(mobileTrigger), 'анимация бургера не ограничена нужными свойствами и быстрым motion-токеном')
  assert(/className="mobile-nav-popover/.test(app), 'у панели нет отдельного слоя оформления')
  assert(/\.mobile-nav-popover\s*\{[^}]*background-color:\s*color-mix\([^;]*var\(--background\) 90%/s.test(css), 'панель не использует полупрозрачную тематическую поверхность')
  assert(/\.mobile-nav-popover\s*\{[^}]*-webkit-backdrop-filter:\s*blur\(8px\);[^}]*backdrop-filter:\s*blur\(8px\)/s.test(css), 'у Popover нет мягкого blur')
  assert(/\.mobile-nav-popover\[data-state="open"\][\s\S]*?animation:\s*none/s.test(css), 'на полноэкранном меню осталась тяжёлая анимация входа')
  assert(!/mobile-nav-overlay|mobile-nav-panel/.test(css), 'остались стили старого Sheet')
  for (const title of ['Меню', 'Разделы', 'Компоненты']) {
    assert(app.includes(`>${title}</h2>`), `в мобильном меню нет группы ${title}`)
  }
  assert(/MOBILE_SECTIONS = NAV_SECTIONS/.test(app) && /MOBILE_SECTIONS\.map/.test(app), 'разделы не сгруппированы по текущей навигации')
  assert(/componentGroups\.map/.test(app) && /COMPONENT_CATEGORIES\.map/.test(app), 'страницы Wiki не сгруппированы по категориям')
  assert(/function MobileNavigationContent/.test(app) && /React\.useMemo/.test(app), 'список из 73 компонентов пересоздаётся при каждом рендере оболочки')
  assert(/safe-area-inset-bottom/.test(app) && /demo-topbar[^\n]*\n[^\n]*padding-top:\s*env\(safe-area-inset-top/s.test(css), 'шапка или панель не учитывают safe areas')
  assert(/text-h2 font-medium tracking-tight/.test(app) && /aria-current=\{isActive \? "page" : undefined\}/.test(app), 'ссылки не получили шрифт и состояние текущей страницы')
  assert(/matchMedia\("\(min-width: 64rem\)"\)[\s\S]*?addEventListener\("change", closeOnDesktop\)[\s\S]*?removeEventListener\("change", closeOnDesktop\)/.test(app), 'открытый мобильный Popover не закрывается при переходе на desktop')
  assert(/const openRoute = \(id: string\) => \{[\s\S]*?setMobileMenuOpen\(false\)/.test(app), 'переход из меню не закрывает Popover')
  assert(!/MOBILE_TABS|mobile-bottom-nav|sectionsQuery|Найти раздел или компонент|<Drawer\b/.test(app), 'осталась старая нижняя навигация или встроенный фильтр')
  assert(!/mobile-bottom-nav|mobile-drawer-content/.test(css), 'CSS оставил стили удалённого нижнего меню')
})

test('Индекс каталога отделяет метаданные от MDX-страниц', () => {
  const app = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'App.tsx'), 'utf8')
  const index = JSON.parse(fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'lib', 'component-doc-index.json'), 'utf8'))
  const indexSource = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'lib', 'component-doc-index.ts'), 'utf8')
  const docs = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'lib', 'component-docs.ts'), 'utf8')
  const vite = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'vite.config.ts'), 'utf8')
  const generator = fs.readFileSync(path.join(ROOT, '..', '..', 'scripts', 'generate-component-doc-index.mjs'), 'utf8')
  const packageJson = JSON.parse(fs.readFileSync(path.join(ROOT, '..', '..', 'package.json'), 'utf8'))

  assert(index.length === 73 && index.every((doc) => doc.slug && doc.title && doc.category && doc.summary && doc.related?.length && doc.sections?.length), 'индекс не содержит метаданные и связи всех 73 компонентов')
  assert(/component-doc-index/.test(app) && !/from "\.\/lib\/component-docs"/.test(app), 'оболочка загружает MDX-страницы вместо компактного каталога')
  assert(/COMPONENT_DOCS_BY_SLUG/.test(indexSource) && /componentDocIndex/.test(indexSource), 'каталог не строится из сгенерированных метаданных')
  assert(/import\.meta\.glob\("\.\.\/\.\.\/wiki\/components\/\*\.mdx"\)/.test(docs) && !/eager:\s*true/.test(docs), 'MDX-страницы снова попадают в стартовый чанк')
  assert(/export async function loadComponentDoc/.test(docs) && /await loadSource\(\)/.test(docs) && /default: Content/.test(docs), 'MDX-страница не компилируется и не загружается по запросу')
  assert(/@mdx-js\/rollup/.test(vite) && /remarkFrontmatter/.test(vite) && /remarkGfm/.test(vite), 'Vite не компилирует MDX/frontmatter/GFM')
  assert(/--check/.test(generator) && packageJson.scripts['docs:index'] && /generate-component-doc-index\.mjs --check/.test(packageJson.scripts['docs:check']), 'индекс нельзя проверить и обновить командами документации')
})

test('Страницы, поиск и график загружаются по мере необходимости', () => {
  const app = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'App.tsx'), 'utf8')
  const home = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'pages', 'Home.tsx'), 'utf8')
  const chart = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'components', 'HomeActivityChart.tsx'), 'utf8')
  const search = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'components', 'ComponentSearchDialog.tsx'), 'utf8')
  const homeShaderDemo = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'components', 'HomeBrandShaderDemo.tsx'), 'utf8')
  const overlayContext = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'lib', 'overlay-context.ts'), 'utf8')
  const aiPage = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'pages', 'AIPage.tsx'), 'utf8')
  const docsPage = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'pages', 'ComponentDocsPage.tsx'), 'utf8')
  const routing = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'lib', 'routing.ts'), 'utf8')
  const vite = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'vite.config.ts'), 'utf8')

  assert(/React\.lazy\(\(\) => import\("\.\/pages\/Home"\)\)/.test(app), 'главная страница попала в стартовый модуль')
  assert((app.match(/React\.lazy\(\(\) => import\("\.\/pages\//g) || []).length === 17, 'не все страницы разделены по маршрутам')
  assert((app.match(/React\.memo\(React\.lazy\(/g) || []).length === 17 && /const PAGES: Record<PageId, React\.ElementType>/.test(app), 'изменение состояния оболочки перерисовывает ленивые страницы документации')
  assert(/<React\.Suspense fallback=\{<PageLoading \/>\}>/.test(app) && /role="status" aria-live="polite"[^>]*min-h-28/.test(app), 'для маршрута нет компактного статуса загрузки')
  assert(/from "\.\/lib\/routing"/.test(app) && !/from "\.\/lib\/ui"/.test(app) && /export function useHashRoute/.test(routing), 'оболочка маршрутов всё ещё тянет тяжёлую библиотеку примеров')
  assert(/loadComponentDoc\(slug\)/.test(docsPage) && /role="status"/.test(docsPage) && /setRetryCount/.test(docsPage), 'страница Wiki не показывает загрузку и возможность повтора')
  assert(/React\.lazy\(\(\) => import\("\.\.\/components\/HomeActivityChart"\)\)/.test(home), 'график главной не вынесен в отдельный чанк')
  assert(/function useNearViewport/.test(home) && /new IntersectionObserver/.test(home) && /scheduleWhenIdle/.test(home), 'видимые по прокрутке модули не ждут idle перед монтированием')
  assert(/useNearViewport<HTMLDivElement>\("0px"\)/.test(home), 'график начинает загружаться до попадания во viewport')
  assert(/className="h-44 min-w-0 overflow-hidden"/.test(home) && /bg-muted\/40/.test(home), 'для графика нет заглушки фиксированной высоты')
  assert(/React\.lazy\(\(\) => import\("\.\.\/components\/HomeDatePicker"\)\)/.test(home) && /React\.lazy\(\(\) => import\("\.\.\/components\/HomeBrandShaderDemo"\)\)/.test(home), 'тяжёлые элементы домашней мозаики загружаются сразу')
  assert(/useNearViewport<HTMLDivElement>\("160px"\)/.test(home) && /<HomeDatePicker/.test(home) && /<HomeBrandShaderDemo/.test(home), 'DatePicker и shader preview не откладываются до прокрутки')
  assert(!/from "recharts"/.test(home) && /from "recharts"/.test(chart), 'Recharts попал в чанк главной')
  assert(/manualChunks\(id\)/.test(vite) && /id\.includes\("@tanstack"\)/.test(vite) && /id\.includes\("react-day-picker"\)/.test(vite) && !/id\.includes\("recharts"\)/.test(vite), 'ручные группы чанков удалены или Recharts привязан к стартовой оболочке')
  assert(!/clientPort:\s*443/.test(vite), 'Vite HMR принудительно указывает на 443 и ломает прямой локальный dev-сервер')
  assert(/const loadComponentSearchDialog = \(\) => import\("\.\/components\/ComponentSearchDialog"\)/.test(app) && /React\.lazy\(loadComponentSearchDialog\)/.test(app) && /searchOpen && \([\s\S]*?<ComponentSearchDialog/.test(app), 'палитра поиска загружается вместе со стартовой оболочкой')
  assert((app.match(/onPointerEnter=\{preloadComponentSearchDialog\}/g) || []).length === 2 && (app.match(/onFocus=\{preloadComponentSearchDialog\}/g) || []).length === 2, 'поиск не прогревается по намерению указателя и клавиатурного фокуса')
  assert(/createContext\(false\)/.test(overlayContext) && /<DemoOverlayOpenContext\.Provider value=\{mobileMenuOpen \|\| searchOpen\}>/.test(app) && /React\.useContext\(DemoOverlayOpenContext\)/.test(homeShaderDemo) && /BrandShader paused=\{isOverlayOpen\}/.test(homeShaderDemo), 'живой WebGL-превью не приостанавливается под Popover/Dialog')
  assert(/<CommandDialog/.test(search) && /<CommandInput/.test(search) && /onNavigate\(`components\/\$\{doc\.slug\}`\)/.test(search), 'глобальный поиск разделов и компонентов потерян')
  assert(!/<p\b[^>]*>\s*<BubbleContent\b/.test(aiPage), 'AI-витрина вкладывает блочный BubbleContent внутрь абзаца')
  assert(/onClick=\{openSearch\}/.test(app) && /event\.key\.toLowerCase\(\) !== "k"/.test(app), 'поиск или горячая клавиша Ctrl/Cmd+K пропали')
})

test('Главная — hero и мозаика собраны из компонентов библиотеки', () => {
  const home = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'pages', 'Home.tsx'), 'utf8')
  const homeChart = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'components', 'HomeActivityChart.tsx'), 'utf8')
  const homeShaderDemo = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'components', 'HomeBrandShaderDemo.tsx'), 'utf8')
  const css = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'styles.css'), 'utf8')
  assert(/Основа для вашей дизайн-системы/.test(home), 'пропал hero-заголовок')
  assert(/Начать работу/.test(home) && /Смотреть компоненты/.test(home) && /home-showcase-title/.test(home), 'hero потерял shadcn-порядок заголовка, действий и каталога')
  assert(/<Card/.test(home) && /<Button/.test(home) && /ChartContainer/.test(homeChart), 'мозаика не использует @trikern/ui')
  assert(/HomeBrandShaderDemoSlot/.test(home) && /BrandShader/.test(homeShaderDemo) && /ResizableCodePreview/.test(homeShaderDemo), 'отложенное демонстрационное превью градиента пропало')
  const chart = fs.readFileSync(path.join(UI, 'chart.tsx'), 'utf8')
  assert(/flex min-w-0 aspect-video/.test(chart), 'ChartContainer не сжимается в узкой сетке')
  assert(/min-w-0 overflow-hidden/.test(home) && /grid-cols-\[minmax\(0,1fr\)\]/.test(home), 'график может вытолкнуть соседнюю карточку')
  assert(/\.home-mosaic > \[data-slot="card"\]\s*\{\s*min-width:\s*0/.test(css), 'карточки мозаики сохраняют автоматическую min-content ширину')
  assert(!/h-1 w-full bg-primary/.test(home), 'на hero появилась декоративная цветная полоса')
  assert(!/Live preview|rounded-full bg-success/.test(home), 'на главной появился фиктивный цветной статус')
})

test('Страница бренда нейтральна; градиент показан на главной', () => {
  const brand = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'pages', 'BrandPage.tsx'), 'utf8')
  const home = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'pages', 'Home.tsx'), 'utf8')
  const shaderDemo = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'components', 'HomeBrandShaderDemo.tsx'), 'utf8')
  assert(/BrandMark/.test(brand), 'страница бренда потеряла логотип')
  const jsx = brand.replace(/`[\s\S]*?`/g, '``')
  assert(!/<BrandShader\b|<BrandSection\b/.test(jsx), 'страница бренда начала рендерить градиент')
  assert(/BrandShader.*BrandSection/s.test(brand), 'описание API BrandShader / BrandSection пропало')
  assert(/не отображается/.test(brand), 'не указано, почему нет визуального превью градиента')
  assert(/HomeBrandShaderDemoSlot/.test(home) && /BrandShader/.test(shaderDemo) && /ResizableCodePreview/.test(shaderDemo), 'градиент отсутствует в отложенной демонстрации на главной')
})

test('Витрина использует SVG-логотипы для шапки и темы футера', () => {
  const app = fs.readFileSync(path.join(ROOT, '..', 'ui-demo', 'src', 'App.tsx'), 'utf8')
  assert(/import\.meta\.env\.BASE_URL/.test(app), 'логотипы не учитывают подпуть GitHub Pages')
  assert(/logos\/WebsiteHeaderLogo\.svg/.test(app), 'в шапке не используется WebsiteHeaderLogo.svg')
  assert(/dark \? "WhiteTextTrikern\.svg" : "BlackTextTrikern\.svg"/.test(app), 'футер не выбирает светлый/тёмный логотип по теме')
})

test('Sheet скругляет только внутреннюю кромку и держит фокус', () => {
  const sh = fs.readFileSync(path.join(UI, 'sheet.tsx'), 'utf8')

  // Панель прижата к краю экрана: скруглять наружные углы — рисовать их
  // в пустоте. У правой панели скруглён только левый край.
  assert(/side: "right", size: "compact"..*rounded-l-/.test(sh) || /rounded-l-\[var\(--radius-panel\)\]/.test(sh), 'нет скругления внутренней кромки')
  assert(!/^\s*rounded-\[var\(--radius-panel\)\]"?,\s*$/m.test(sh), 'скругление задано на все углы')

  // Размер — через min(), иначе панель шире экрана на телефоне
  assert(/w-\[min\(/.test(sh), 'ширина без min() — панель вылезет за экран')

  // Прокрутка принадлежит телу
  assert(/data-slot="sheet-body"/.test(sh), 'нет SheetBody')
  assert(/onOpenAutoFocus/.test(sh) && /preventDefault/.test(sh), 'фокус не перехвачен на панель')
  assert(/overlayClassName\?:\s*string/.test(sh) && /<SheetOverlay className=\{overlayClassName\}/.test(sh), 'нельзя отключить дорогой blur подложки для полноэкранной навигации')

  // busy: ни Esc, ни клик мимо, ни крестик
  assert(/busy\?:\s*boolean/.test(sh), 'нет пропа busy')
  assert((sh.match(/if \(busy\) event\.preventDefault\(\)/g) || []).length === 2, 'Esc и клик мимо не блокируются')
  assert(/showCloseButton && !busy/.test(sh), 'крестик виден во время запроса')
  assert(/data-slot="sheet-close"/.test(sh) && /absolute top-5 right-5/.test(sh), 'крестик закрытия не находится внутри панели')

  // Тени не нужны
  assert(!/shadow-/.test(sh), 'у панели появилась тень')
})


console.log('\nДвижение')

test('ни одна длительность не превышает 300 мс', () => {
  const bad = []
  for (const { file, text } of readUi()) {
    for (const m of text.matchAll(/duration-\[(\d+)ms\]/g)) {
      if (+m[1] > 300) bad.push(`${file}: ${m[1]}ms`)
    }
  }
  assert(bad.length === 0, `слишком долго: ${bad.join(', ')}`)
})

test('ядро использует motion-токены, а не числа', () => {
  const core = ['button.tsx', 'select.tsx', 'dialog.tsx', 'dropdown-menu.tsx', 'tabs.tsx', 'tooltip.tsx', 'toast.tsx', 'card.tsx', 'input.tsx']
  for (const file of core) {
    const text = fs.readFileSync(path.join(UI, file), 'utf8')
    assert(text.includes('var(--motion-'), `${file}: нет ни одного var(--motion-*)`)
  }
})

test('все интерактивные компоненты ходят на motion-токенах', () => {
  // Компоненты, у которых есть видимое состояние перехода. Статичные
  // (typography, kbd, separator) в список не входят: им двигаться нечему.
  const interactive = [
    'button.tsx', 'input.tsx', 'textarea.tsx', 'select.tsx', 'checkbox.tsx', 'switch.tsx',
    'radio-group.tsx', 'slider.tsx', 'toggle.tsx', 'toggle-group.tsx', 'select.tsx',
    'dialog.tsx', 'dropdown-menu.tsx', 'context-menu.tsx', 'menubar.tsx', 'popover.tsx',
    'tooltip.tsx', 'hover-card.tsx', 'sheet.tsx', 'navigation-menu.tsx', 'tabs.tsx',
    'accordion.tsx', 'collapsible.tsx', 'toast.tsx', 'table.tsx', 'sidebar.tsx',
    'pagination.tsx', 'breadcrumb.tsx', 'command.tsx',
    'input-otp.tsx', 'progress.tsx', 'card.tsx',
  ]
  // Поля берут transition из общей фабрики — она в input.tsx, и её
  // наличие проверяется там. Требовать копию токена в каждом файле
  // значит требовать копию класса, от которой мы как раз ушли.
  const fromFactory = ['textarea.tsx', 'select.tsx']
  const factoryHasMotion = fs.readFileSync(path.join(UI, 'input.tsx'), 'utf8').includes('var(--motion-')
  const bad = interactive.filter((file) => {
    const text = fs.readFileSync(path.join(UI, file), 'utf8')
    if (fromFactory.includes(file) && factoryHasMotion) return false
    return !text.includes('var(--motion-')
  })
  assert(bad.length === 0, `без motion-токенов: ${bad.join(', ')}`)
})

test('transition-all не используется — только конкретные свойства', () => {
  const bad = []
  for (const { file, text } of readUi()) {
    // Комментарии не в счёт: там слово может стоять в объяснении.
    const code = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')
    if (/transition-all/.test(code)) bad.push(file)
  }
  assert(bad.length === 0, `transition-all в: ${bad.join(', ')}`)
})

test('фокус-кольцо задано токенами, а не литералами', () => {
  // Кольцо фокуса — системный сигнал: ширина и цвет живут в токенах
  // --focus-ring-width / --focus-ring-color, а не в паре классов
  // ring-[3px] ring-ring/45, повторённой в 31 месте. Литерал в компоненте —
  // значит кто-то снова захардкодил кольцо мимо токенов.
  const bad = []
  for (const { file, text } of readUi()) {
    if (/focus-(visible|within):ring-\[3px\]/.test(text)) bad.push(`${file}: ring-[3px]`)
    if (/focus-(visible|within):ring-ring\/\d+/.test(text)) bad.push(`${file}: ring-ring/N`)
    if (/ring-ring\/(?!15\b)\d+/.test(text)) bad.push(`${file}: ring-ring/N`)
  }
  assert(bad.length === 0, `кольцо фокуса мимо токенов: ${bad.slice(0, 5).join(', ')}`)
  // Сами токены объявлены и пересчитаны в тёмной теме
  assert(/--focus-ring-width:\s*3px/.test(styles), 'нет --focus-ring-width')
  assert(/--focus-ring-color:\s*var\(--ring\)/.test(styles), 'нет --focus-ring-color')
  const dark = styles.slice(styles.indexOf('.dark,'), styles.indexOf('@theme', styles.indexOf('.dark,')))
  assert(/--focus-ring-color/.test(dark), 'кольцо не пересчитано в тёмной теме')
})

test('анимации уважают prefers-reduced-motion', () => {
  const bad = []
  for (const { file, text } of readUi()) {
    // Анимация состояния обязана быть либо под motion-safe:, либо гаситься
    // motion-reduce:. Оба способа законны, «просто animate-in» — нет.
    const animated = /data-\[state=\w+\]:animate-(in|out)|data-\[motion/.test(text)
    if (animated && !/motion-safe:data-\[/.test(text) && !/motion-reduce/.test(text)) {
      bad.push(file)
    }
  }
  assert(bad.length === 0, `без motion-reduce: ${bad.join(', ')}`)
})

test('каждый animate-* класс объявлен в styles.css', () => {
  // Класс вида animate-foo без `--animate-foo` — тихий баг: он ничего не
  // делает, и это не видно ни в типах, ни в тестах. Проверяем явно.
  const missing = []
  for (const { file, text } of readUi()) {
    for (const m of text.matchAll(/\banimate-([a-z][\w-]*)/g)) {
      const name = m[1]
      // 'accordion-' — префикс в строках вида animate-accordion-down/up,
      // которые сами по себе объявлены ниже; такие обрывки пропускаем.
      if (name.endsWith('-')) continue
      // Встроенные утилиты Tailwind и tw-animate-css объявлять не нужно
      const builtin = ['spin', 'ping', 'pulse', 'bounce', 'in', 'out', 'none', 'caret-blink']
      if (builtin.includes(name)) continue
      if (!styles.includes(`--animate-${name}:`)) missing.push(`${file}: animate-${name}`)
    }
  }
  assert(missing.length === 0, `нет объявления: ${[...new Set(missing)].slice(0, 5).join(', ')}`)
})

console.log('\nЧистота исходников')

test('нет следов генератора брендбука', () => {
  const bad = []
  for (const { file, text } of readUi()) {
    if (/brandbook/i.test(text)) bad.push(file)
  }
  assert(bad.length === 0, `упоминают brandbook: ${bad.join(', ')}`)
})

test('NativeSelect — единственный обёрнутый нативный select', () => {
  const components = readUi()
  const unexpected = components.filter(({ file, text }) => file !== 'native-select.tsx' && /<select\b/.test(text))
  assert(unexpected.length === 0, `сырой <select> вне NativeSelect: ${unexpected.map(({ file }) => file).join(', ')}`)

  const nativeSelect = components.find(({ file }) => file === 'native-select.tsx')
  assert(nativeSelect, 'native-select.tsx не существует')
  assert(/<select\b/.test(nativeSelect.text), 'NativeSelect не оборачивает HTML select')
  assert(/function NativeSelectOption/.test(nativeSelect.text), 'нет компонента опции')
  assert(/function NativeSelectOptGroup/.test(nativeSelect.text), 'нет группировки опций')
})

test('нет зашитых hex-цветов в компонентах', () => {
  const allowed = new Set(['#fff', '#ffffff', '#000', '#000000'])
  const bad = []
  for (const { file, text } of readUi()) {
    for (const m of text.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
      if (!allowed.has(m[0].toLowerCase())) bad.push(`${file}: ${m[0]}`)
    }
  }
  assert(bad.length === 0, `цвета вне токенов: ${bad.slice(0, 5).join(', ')}`)
})

test('нет захардкоженных bg-black / bg-white вместо токенов', () => {
  // Подложка оверлея и прочие «чёрные с прозрачностью» обязаны идти через
  // токен темы: на тёмной теме чёрная шторка не отделяет панель от фона.
  // Исключение — brand-section: его плашка лежит поверх градиента и
  // обязана быть тёмной независимо от темы, иначе текст на градиенте
  // потеряет контраст.
  const allowed = new Set(['brand-section.tsx'])
  const bad = []
  for (const { file, text } of readUi()) {
    if (allowed.has(file)) continue
    const code = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')
    if (/\bbg-black\/|\bbg-white\//.test(code)) bad.push(file)
  }
  assert(bad.length === 0, `жёсткий чёрный/белый: ${bad.join(', ')}`)
})

test('витрина не дублирует значения токенов хардкодом', () => {
  // Страница токенов когда-то держала hex'ы в коде и после смены палитры
  // продолжала показывать старые цвета. Любой hex в демо-страницах, кроме
  // белого/чёрного для контраста на плашках, теперь считается дефектом.
  const demoPages = path.resolve(ROOT, '..', 'ui-demo', 'src', 'pages')
  if (!fs.existsSync(demoPages)) return
  const allowed = new Set(['#fff', '#ffffff', '#000', '#000000'])
  const bad = []
  for (const file of fs.readdirSync(demoPages)) {
    if (!file.endsWith('.tsx')) continue
    const text = fs.readFileSync(path.join(demoPages, file), 'utf8')
    let code = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')
    // Строки-описания в JSX и в объектах — это проза для читателя
    // («Акцент #1957FB финальный»), а не значение токена. Убираем
    // содержимое строковых литералов, оставляя только код.
    code = code.replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:[^'\\]|\\.)*'/g, "''")
    code = code.replace(/`(?:[^`\\]|\\.)*`/g, '``')
    for (const m of code.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
      if (!allowed.has(m[0].toLowerCase())) bad.push(`${file}: ${m[0]}`)
    }
  }
  assert(bad.length === 0, `hex в витрине: ${[...new Set(bad)].slice(0, 6).join(', ')}`)
})

test('шейдеры не пишутся вручную: GLSL только через hazeglow', () => {
  const shader = fs.readFileSync(path.join(UI, 'brand-shader.tsx'), 'utf8')
  assert(/import\s+type\s+\{\s*GradientConfig\s*\}\s+from\s+["']hazeglow["']/.test(shader) && /import\(["']hazeglow["']\)/.test(shader), 'brand-shader не типизирует конфиг или не откладывает WebGL-движок hazeglow')
  assert(!/gl_FragColor|precision mediump|attribute vec2|uniform sampler2D/.test(shader), 'в исходнике остался свой GLSL')
  const all = readUi().filter(({ file }) => file !== 'brand-shader.tsx')
  for (const { file, text } of all) {
    assert(!/gl_FragColor/.test(text), `${file}: свой GLSL`)
  }
})

test('экспорт NativeSelect присутствует в index.ts', () => {
  const index = fs.readFileSync(path.join(SRC, 'index.ts'), 'utf8')
  assert(index.includes('./components/ui/native-select'), 'NativeSelect не экспортирован')
  assert(index.includes('./components/ui/input-group'), 'InputGroup не экспортирован')
})

test('InputGroup exposes inline and block addons with shared grid layout', () => {
  const source = fs.readFileSync(path.join(UI, 'input-group.tsx'), 'utf8')
  assert(/data-slot="input-group"/.test(source), 'нет root InputGroup')
  assert(/data-slot="input-group-control"/.test(source), 'нет data-slot контрола')
  assert(/inline-start/.test(source) && /inline-end/.test(source), 'нет inline-размещения')
  assert(/block-start/.test(source) && /block-end/.test(source), 'нет block-размещения')
  assert(/grid-template-columns: max-content minmax\(0, 1fr\) max-content/.test(styles), 'нет сетки для двух inline-addon')
  assert(/data-align="block-start"/.test(styles) && /data-align="block-end"/.test(styles), 'нет стилей block-addon')
  assert(/data-slot="input-group-control"\]\[aria-invalid="true"/.test(styles), 'ошибка контрола не подсвечивает общую рамку')
})

test('CSS theme presets опциональны и меняют только заданные токены', () => {
  assert(/:root\[data-accent="violet"\]/.test(styles), 'нет violet preset')
  assert(/:root\[data-accent="forest"\]/.test(styles), 'нет forest preset')
  assert(/:root\[data-shape="sharp"\]/.test(styles), 'нет sharp preset')
  assert(/:root\[data-shape="soft"\]/.test(styles), 'нет soft preset')
  const basePrimary = tokensIn(':root {').primary
  const brandBlue = [0x19 / 255, 0x57 / 255, 0xfb / 255]
  assert(basePrimary && basePrimary.every((value, index) => Math.abs(value - brandBlue[index]) < 0.02), 'основная тема больше не Trikern blue')
})

test('обычная link-кнопка нейтральна, выбранные состояния остаются синими', () => {
  const button = fs.readFileSync(path.join(UI, 'button.tsx'), 'utf8')
  const linkVariant = button.match(/link:\s*(["'][^\n]+["'])/)
  assert(linkVariant, 'нет link-варианта Button')
  assert(/text-foreground/.test(linkVariant[1]), 'link-вариант не нейтральный')
  assert(!/text-primary|bg-primary/.test(linkVariant[1]), 'синий используется у обычной link-кнопки')

  const selectedStates = [
    ['checkbox.tsx', 'data-[state=checked]:bg-primary'],
    ['switch.tsx', 'data-[state=checked]:bg-primary'],
    ['tabs.tsx', 'data-[state=active]:bg-primary'],
    ['sidebar.tsx', 'data-[active=true]:text-brand-700 dark:data-[active=true]:text-brand-300'],
    ['calendar.tsx', 'modifiers.selected && "bg-primary'],
    ['radio-group.tsx', 'data-[state=checked]:border-brand-700'],
    ['toggle.tsx', 'data-[state=on]:bg-primary/10 data-[state=on]:text-brand-700 dark:data-[state=on]:text-brand-300'],
    ['table.tsx', 'data-[state=selected]:bg-primary/10'],
    ['command.tsx', 'data-[selected=true]:bg-primary/10 data-[selected=true]:text-brand-700 dark:data-[selected=true]:text-brand-300'],
    ['navigation-menu.tsx', 'data-[active=true]:bg-primary/10 data-[active=true]:text-brand-700 dark:data-[active=true]:text-brand-300'],
  ]
  for (const [file, state] of selectedStates) {
    const source = fs.readFileSync(path.join(UI, file), 'utf8')
    assert(source.includes(state), `${file}: синий пропал у выбранного состояния`)
  }

  const light = tokensIn(':root {')
  const dark = tokensIn('[data-theme="dark"] {')
  const blend = (overlay, surface, alpha) => overlay.map((channel, i) => channel * alpha + surface[i] * (1 - alpha))
  assert(contrast(light['brand-700'], blend(light.primary, light.card, 0.1)) >= 4.5, 'light: selected blue text falls below AA')
  assert(contrast(light['brand-300'], blend(dark.primary, dark.card, 0.1)) >= 4.5, 'dark: selected blue text falls below AA')
  assert(contrast(light['brand-300'], dark.accent) >= 4.5, 'dark: selected mobile tab text falls below AA')
})

test('каждый компонент в src экспортируется из index.ts', () => {
  const index = fs.readFileSync(path.join(SRC, 'index.ts'), 'utf8')
  const missing = []
  for (const { file } of readUi()) {
    const name = file.replace(/\.tsx$/, '')
    if (!index.includes(`./components/ui/${name}`)) missing.push(file)
  }
  assert(missing.length === 0, `не экспортированы: ${missing.join(', ')}`)
})


test('нет нейрослопных подписей: капса-надзаголовка и точек-разделителей', () => {
  // Два признака, по которым узнаётся сгенерированная вёрстка:
  //   1. «ГЛАВНАЯ» капсом над заголовком (eyebrow) — ярлык, который ничего
  //      не добавляет: заголовок и так говорит, о чём раздел;
  //   2. «·» как декоративный разделитель между словами в интерфейсе —
  //      вместо запятой, двоеточия или пробела.
  // Оба — редфлаг: так пишет генератор, человек выбирает знак по смыслу.
  const offenders = []
  for (const f of fs.readdirSync(UI).filter((x) => x.endsWith('.tsx'))) {
    const src = fs.readFileSync(path.join(UI, f), 'utf8')
    if (/\buppercase\b/.test(src)) offenders.push(`${f}: uppercase`)
  }
  const demo = path.resolve(ROOT, '..', 'ui-demo', 'src')
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (/\.(tsx?|css)$/.test(entry.name)) {
        const src = fs.readFileSync(full, 'utf8')
        if (src.includes('\u00b7')) offenders.push(`${path.relative(demo, full)}: точка-разделитель`)
      }
    }
  }
  walk(demo)
  const readme = fs.readFileSync(path.resolve(ROOT, '..', '..', 'README.md'), 'utf8')
  if (readme.includes('\u00b7')) offenders.push('README.md: точка-разделитель')
  assert(offenders.length === 0, `вернулся признак: ${[...new Set(offenders)].slice(0, 8).join(', ')}`)
})

test('нет признаков генерации: сырых цветов, эмодзи-иконок, движения без guard', () => {
  // По каталогу «признаков ИИ» (avoid-ai-design, 90 телов с ранжированием):
  //  - K2/C4: сырая палитра Tailwind вместо токенов бренда — «emerald-500»
  //    читается как чужая библиотека рядом с #1957FB;
  //  - I2: эмодзи или глиф-символ вместо иконки — самый быстрый способ
  //    выдать генерацию (☀ ☾ ✉ ☰ ★ ▦ ▲);
  //  - M6: анимация без prefers-reduced-motion — провал «качества пола».
  const bad = []
  const uiFiles = fs.readdirSync(UI).filter((f) => f.endsWith('.tsx'))
  const palette = /\b(?:bg|text|border|ring|fill|stroke)-(?:emerald|amber|red|green|blue|slate|zinc|gray|stone|neutral|violet|indigo|purple|orange|yellow|sky|cyan|teal|lime|rose|pink|fuchsia)-\d{2,3}\b/
  for (const f of uiFiles) {
    const src = fs.readFileSync(path.join(UI, f), 'utf8')
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')
    if (palette.test(code)) bad.push(`${f}: цвет не из токенов`)
    if (/animate-/.test(code) && !/motion-safe|motion-reduce/.test(code)) bad.push(`${f}: animate без guard`)
    // Глиф-иконки (эмодзи и пиктограммы), но не клавиатурные ⌘ ↵
    const glyphs = code.match(/[\u2600-\u27bf\u25a0-\u25ff\u2190-\u21ff]/g)
    if (glyphs) bad.push(`${f}: глиф-иконка ${[...new Set(glyphs)].join(' ')}`)
  }
  const demo = path.resolve(ROOT, '..', 'ui-demo', 'src')
  if (fs.existsSync(demo)) {
    const walk = (dir) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name)
        if (e.isDirectory()) walk(full)
        else if (/\.tsx$/.test(e.name)) {
          const code = fs.readFileSync(full, 'utf8')
          const glyphs = code.match(/[\u2600-\u27bf\u25a0-\u25ff]/g)
          if (glyphs) bad.push(`${path.relative(demo, full)}: глиф-иконка ${[...new Set(glyphs)].join(' ')}`)
          if (palette.test(code)) bad.push(`${path.relative(demo, full)}: цвет не из токенов`)
        }
      }
    }
    walk(demo)
  }
  assert(bad.length === 0, bad.slice(0, 6).join(', '))
})

test('базовый слой: схема темы, выделение и переносы заданы', () => {
  // color-scheme — чтобы нативные части (скроллбары Safari, поля, фокус)
  // знали про тёмную тему; ::selection — акцентом, а не системным синим;
  // text-wrap: balance/pretty — без одинокой буквы в конце строки.
  assert(/color-scheme:\s*light/.test(styles), 'нет color-scheme: light')
  assert(/color-scheme:\s*dark/.test(styles), 'нет color-scheme: dark')
  assert(/::selection/.test(styles), 'нет ::selection')
  assert(/text-wrap:\s*balance/.test(styles), 'нет text-wrap: balance')
  assert(/text-wrap:\s*pretty/.test(styles), 'нет text-wrap: pretty')
})

console.log('\nДокументация')

test('числа в документации совпадают с исходником', () => {
  // Доки успели разойтись: README и GUIDE говорили «70 компонентов»,
  // SKILL.md — «31». Откуда 70: `input` экспортировался из index.ts
  // дважды, и счётчик по строкам попадал в ровное число. Теперь цифры
  // считаются из файлов, а не на память.
  const ui = fs.readdirSync(UI).filter((f) => f.endsWith('.tsx'))
  const readme = fs.readFileSync(path.resolve(ROOT, 'README.md'), 'utf8')
  const skill = fs.readFileSync(path.resolve(ROOT, 'SKILL.md'), 'utf8')
  const guide = fs.readFileSync(path.resolve(ROOT, 'GUIDE.md'), 'utf8')

  // Русское склонение проверяется по числу файлов: 71 компонент, 73 компонента.
  // Не зашивай число в текст — используй plural() выше.
  const plural = (n) => {
    if (n % 10 === 1 && n % 100 !== 11) return `${n} компонент`
    if ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) return `${n} компонента`
    return `${n} компонентов`
  }
  assert(readme.includes(plural(ui.length)), `README: не «${plural(ui.length)}»`)
  assert(skill.includes(plural(ui.length)), `SKILL.md: не «${plural(ui.length)}»`)
  assert(guide.includes(plural(ui.length)), `GUIDE.md: не «${plural(ui.length)}»`)

  // Мета-описание витрины — тоже документация: оно уезжает в поиск и в
  // превью ссылок. Там ещё стояло «31 компонент».
  const demoIndex = path.resolve(ROOT, '..', 'ui-demo', 'index.html')
  if (fs.existsSync(demoIndex)) {
    const html = fs.readFileSync(demoIndex, 'utf8')
    const stale = html.match(/(\d+)\s+компонент/gi) || []
    for (const m of stale) {
      const n = parseInt(m, 10)
      assert(n === ui.length, `витрина index.html: «${m}» вместо ${ui.length}`)
    }
  }
})

test('index.ts экспортирует каждый модуль один раз', () => {
  // Дубль экспорта не видно глазами и он не ломает сборку — но именно
  // из-за него родилось «70 компонентов» при 69 файлах.
  const index = fs.readFileSync(path.join(SRC, 'index.ts'), 'utf8')
  const modules = [...index.matchAll(/^export \* from "\.\/components\/ui\/([^"]+)"/gm)].map((m) => m[1])
  const seen = new Set()
  const dup = []
  for (const m of modules) {
    if (seen.has(m)) dup.push(m)
    seen.add(m)
  }
  assert(dup.length === 0, `повторный экспорт: ${[...new Set(dup)].join(', ')}`)

  // И каждый файл в ui/ должен быть экспортирован, иначе компонент есть,
  // но достать его из пакета нельзя.
  const files = fs.readdirSync(UI).filter((f) => f.endsWith('.tsx')).map((f) => f.replace('.tsx', ''))
  const missing = files.filter((f) => !seen.has(f))
  assert(missing.length === 0, `не экспортированы: ${missing.join(', ')}`)
})

test('кнопки не меньше 24px — цель попадается пальцем', () => {
  // WCAG 2.2 (2.5.8 Target Size) требует цель от 24px. Проверяем иконные
  // кнопки: обёртка p-1 вокруг иконки 14px даёт 22px, и это легко не
  // заметить глазами — на десктопе мышью попадёшь, на тач-экране нет.
  //
  // size-* и h-* с числом меньше 6 (24px) в интерактивном контексте —
  // дефект. Иконки внутри (size-3.5, size-4) под правило не попадают:
  // они не цель, а содержимое.
  const interactive = [
    'attachment.tsx', 'data-table.tsx', 'pagination.tsx',
    'command.tsx', 'toast.tsx', 'sidebar.tsx',
  ]
  const offenders = []
  for (const f of interactive) {
    const src = fs.readFileSync(path.join(UI, f), 'utf8')
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
    // Кнопка — от <button до конца тега. Смотрим только её атрибуты класса.
    for (const m of code.matchAll(/<button[\s\S]{0,600}?>/g)) {
      const tag = m[0]
      const sizing = tag.match(/\b(?:size|h|w|min-h|min-w)-(\d+(?:\.\d+)?)\b/g) || []
      for (const cls of sizing) {
        const n = parseFloat(cls.match(/(\d+(?:\.\d+)?)$/)[1])
        // 7 = 28px, 8 = 32px. 6 = 24px — граница, допускается.
        if (n < 6) offenders.push(`${f}: ${cls}`)
      }
      // size-3.5 и т.п. — иконка внутри кнопки, не сама кнопка.
      //
      // Отдельный случай: размер может складываться из padding и иконки —
      // p-1 + иконка 14px = 22px, меньше порога, хотя ни один класс сам
      // по себе этого не показывает. Считаем габарит.
      const pad = tag.match(/\bp-(\d+(?:\.\d+)?)\b/)
      const icon = tag.match(/<[A-Z][A-Za-z]*(?:Icon|)[^>]*\bsize-(\d+(?:\.\d+)?)\b/) ||
                   (src.match(/<[A-Z][A-Za-z]*\s+className="size-(\d+(?:\.\d+)?)"/) || null)
      if (pad && !/\bsize-\d/.test(tag) && !/\bh-\d/.test(tag)) {
        // p-1 = 4px с каждой стороны; иконка по умолчанию 14–16px
        const iconPx = 14
        const total = iconPx + parseFloat(pad[1]) * 8
        if (total < 24) offenders.push(`${f}: p-${pad[1]} + иконка = ${total}px`)
      }
    }
  }
  assert(offenders.length === 0, `цель меньше 24px: ${[...new Set(offenders)].slice(0, 6).join(', ')}`)
})

test('сортировка в таблице: состояние для скринридера, а не только иконка', () => {
  // Три кнопки с одинаковым aria-label="Сортировать" скринридер не
  // различит, а направление сортировки было видно только по иконке.
  const src = fs.readFileSync(path.join(UI, 'data-table.tsx'), 'utf8')
  assert(/aria-sort=/.test(src), 'нет aria-sort — состояние сортировки не озвучивается')
  assert(/Сортировать: /.test(src), 'имя кнопки не содержит колонку')
  assert(/h-8/.test(src), 'кнопка сортировки ниже 24px')
})

test('витрина тоже живёт по шкале, а не на text-xs/text-sm', () => {
  // Правило действовало только на components/ui, а витрина держала 59
  // дефолтных Tailwind-кеглей: text-xs и text-sm без своего
  // интерлиньяжа и трекинга. Рядом со шкалой они и выглядели по-своему.
  const demo = path.resolve(ROOT, '..', 'ui-demo', 'src')
  const offenders = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(p)
      else if (/\.tsx?$/.test(entry.name)) {
        const code = fs.readFileSync(p, 'utf8')
          .replace(/\/\*[\s\S]*?\*\//g, '')
          .replace(/\/\/.*$/gm, '')
        // Не только xs/sm: text-lg…text-6xl — тоже дефолты Tailwind со
        // своим трекингом. После того как Typography перевели на шкалу
        // --text-*, весь разнобой вида text-5xl в витрине стал виден.
        for (const m of code.matchAll(/\btext-(xs|sm|lg|xl|[2-6]xl)\b/g)) {
          offenders.push(`${entry.name}: ${m[0]}`)
        }
      }
    }
  }
  if (fs.existsSync(demo)) walk(demo)
  assert(offenders.length === 0, `кегли вне шкалы: ${[...new Set(offenders)].slice(0, 6).join(', ')}`)
})

test('собранный dist не лежит в git', () => {
  // dist коммитился в каждом коммите — 346 файлов и 1.8 МБ. Это не просто
  // лишний вес: витрина читает dist через workspace-ссылку, и правки в
  // src в ней не видны, пока не пересоберёшь. Собранная копия в ветке
  // давала ровно ту же иллюзию — «вроде поменял, а выглядит по-старому».
  const gitignore = fs.readFileSync(path.resolve(ROOT, '..', '..', '.gitignore'), 'utf8')
  assert(/\/packages\/ui\/dist/.test(gitignore), 'dist не в .gitignore')

  // Настоящая проверка — индекс git. Читаем файл не через child_process
  // (тесты должны работать без git), а через .git/index не выйдет:
  // формат двоичный. Поэтому спрашиваем сам git, если он есть.
  const root = path.resolve(ROOT, '..', '..')
  if (!fs.existsSync(path.join(root, '.git'))) return
  let out
  try {
    out = execSync('git ls-files packages/ui/dist', { cwd: root, encoding: 'utf8' })
  } catch {
    return // git недоступен — проверки .gitignore достаточно
  }
  {
    const tracked = out.trim().split('\n').filter(Boolean)
    assert(tracked.length === 0, `dist в git: ${tracked.length} файлов, например ${tracked[0]}`)
  }
})

test('Choice держит связи, а не повторяет разметку', () => {
  // Смысл компонента один: id генерируется, htmlFor ставится, описание
  // связывается через aria-describedby. Если хоть одно звено пропадёт,
  // клик по подписи перестанет работать, а скринридер прочтёт «флажок»
  // без имени — и это не падает и не видно глазами.
  const src = fs.readFileSync(path.join(UI, 'choice.tsx'), 'utf8')
  const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')

  assert(/useId\(\)/.test(code), 'id не генерируется')
  assert(/htmlFor=\{id\}/.test(code), 'нет htmlFor — подпись не связана с контролом')
  assert(/aria-describedby/.test(code), 'описание не связано')
  assert(/disabled/.test(code), 'disabled не доезжает до подписи')

  // Три вида контрола: флажок, переключатель, радиокнопка.
  for (const k of ['checkbox', 'switch', 'radio']) {
    assert(new RegExp(`"${k}"`).test(code), `нет вида ${k}`)
  }

  // Своя разметка не нужна: label берётся пропсом, а не children.
  assert(/label: React\.ReactNode/.test(src), 'подпись не пропс')

  // Импорт, а не require: файл — ESM, require внутри упадёт в рантайме.
  assert(!/require\(/.test(code), 'require внутри ESM-модуля')
  assert(/from "\.\/checkbox"/.test(code), 'Checkbox не импортирован')
})

test('ChoiceGroup: ошибка принадлежит группе, а не флажку', () => {
  const src = fs.readFileSync(path.join(UI, 'choice.tsx'), 'utf8')
  const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
  // «Выберите хотя бы один» относится ко всем сразу: role=group,
  // подпись через aria-labelledby, ошибка через role=alert.
  assert(/role="group"/.test(code), 'нет role=group')
  assert(/aria-labelledby/.test(code), 'группа не связана с подписью')
  assert(/role="alert"/.test(code), 'ошибка группы не объявляется')
})

test('документация не врёт про палитру', () => {
  // README описывал «синие подтоны нейтралей» как свойство всей системы,
  // хотя тёмная тема — чёрная палитра X с хромой 0. Владелец прочёл и
  // спросил, почему в README то, чего быть не должно.
  //
  // Правило: если документ говорит «холодный монохром / синий подтон»,
  // он обязан оговорить, что это светлая тема, и упомянуть чёрную тёмную.
  const readme = fs.readFileSync(path.resolve(ROOT, '..', '..', 'README.md'), 'utf8')
  const pkgReadme = fs.readFileSync(path.resolve(ROOT, 'README.md'), 'utf8')

  for (const [name, text] of [['README.md', readme], ['packages/ui/README.md', pkgReadme]]) {
    // Запрещённая формулировка: подтон как свойство всей системы, без
    // разделения тем. Ищем «синие подтоны» без слова «светл» рядом.
    // Точка внутри «хрома ~0.005» рвёт наивный [^.], поэтому смотрим
    // окно без учёта точек, а границей служит конец предложения из
    // завершающей точки с пробелом.
    const bad = /синие подтоны[\s\S]{0,120}?(выглядят чистым холодным|рядом с акцентом)/i.test(text)
    assert(!bad, `${name}: подтон описан как свойство всей системы`)

    if (/синий подтон|холодный монохром/i.test(text)) {
      assert(/светл/i.test(text), `${name}: подтон упомянут без оговорки про светлую тему`)
      assert(/тёмн|черн|чёрн/i.test(text), `${name}: нет упоминания тёмной темы`)
      assert(/хрома 0|хромой 0|0 0 0/.test(text), `${name}: не сказано, что в тёмной хрома 0`)
    }
  }

  // И факт из styles.css: в тёмной теме нейтрали без оттенка.
  const dark = styles.slice(styles.indexOf('.dark,'))
  assert(/--background: oklch\(0 0 0\)/.test(dark), 'фон тёмной темы не чистый чёрный')
  assert(/--card: oklch\(0\.204 0 0\)/.test(dark), 'карточка тёмной темы с оттенком')
})

test('страницы витрины единообразны: PageHeader, один h1, один контейнер', () => {
  // Витрина — тоже продукт: сгенерированная страница узнаётся по разнобою
  // шапок. Правило простое:
  //   1. у всех страниц, кроме Home, шапка — <PageHeader …> (он рендерит
  //      единственный h1 и задаёт ритм «заголовок — пояснение»);
  //   2. ни одна страница не пишет свой <h1> — иначе на экране два главных
  //      заголовка, и скринридер не знает, о чём страница;
  //   3. корневой контейнер — один .grid.gap-8: вертикальный ритм задаёт
  //      одна строка, а не 20 разных gap-* по страницам.
  const demo = path.resolve(ROOT, '..', 'ui-demo', 'src', 'pages')
  const files = fs.readdirSync(demo).filter((f) => f.endsWith('.tsx'))
  assert(files.length >= 14, `страниц витрины всего ${files.length} — проверка ослепла`)
  const offenders = []
  for (const name of files) {
    const src = fs.readFileSync(path.join(demo, name), 'utf8')
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
    if (name === 'Home.tsx') {
      // У Home своя композиция, но h1 — ровно один.
      const h1 = (code.match(/<h1\b/g) || []).length
      if (h1 !== 1) offenders.push(`Home.tsx: h1 встречается ${h1} раз`)
      continue
    }
    if (!code.includes('<PageHeader')) offenders.push(`${name}: нет <PageHeader`)
    if (/<h1\b/.test(code)) offenders.push(`${name}: свой <h1> при PageHeader`)
    if (!/className="grid gap-8"/.test(code)) offenders.push(`${name}: корневой контейнер не grid gap-8`)
  }
  assert(offenders.length === 0, offenders.slice(0, 8).join('; '))
})

test('в className нет литералов вида {WORD}: подстановка, пережившая шаблон', () => {
  // Склейка строк через f-string/python однажды оставила в className
  // литерал "{INST}" вместо утилиты: className валиден для TS, но браузер
  // молча выбрасывает неизвестный класс. Ловим сам шаблон: фигурные скобки
  // с идентификатором внутри строкового className — это всегда промах
  // шаблонизатора, а не Tailwind (у Tailwind скобки идут в [..] и (..)).
  const dirs = [
    path.join(SRC, 'components', 'ui'),
    path.join(ROOT, '..', 'ui-demo', 'src'),
  ]
  const offenders = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (/\.tsx?$/.test(entry.name)) {
        const src = fs.readFileSync(full, 'utf8')
        for (const m of src.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\})/g)) {
          const body = m[1] ?? m[2] ?? ''
          if (/\{[A-Za-z_][A-Za-z0-9_]*\}/.test(body)) {
            offenders.push(`${path.relative(ROOT, full)}: ${m[0].slice(0, 60)}`)
          }
        }
      }
    }
  }
  dirs.forEach(walk)
  assert(offenders.length === 0, offenders.slice(0, 5).join(' | '))
})

test('SKILL.md перечисляет все экспорты пакета, и только их', () => {
  // Список «что есть» в SKILL.md раньше разошёлся с пакетом, а
  // BRAND_SHADER_DEFAULTS к тому моменту уже не существовал. Сверяем
  // список с исходниками: ценности, которые экспортируют модули ui/
  // и утилиты. Типы (ButtonProps и т.п.) не перечисляем — они в .d.ts.
  const valueExports = (file) => {
    const t = fs.readFileSync(file, 'utf8')
    const out = new Set()
    for (const m of t.matchAll(/^export (?:declare )?(?:function|const|class|let|var|enum) ([A-Za-z0-9_]+)/gm)) out.add(m[1])
    for (const m of t.matchAll(/^export \{(?!\s*type)([^}]+)\}/gm)) {
      for (const n of m[1].split(',')) {
        const v = n.trim()
        if (!v || v.startsWith('type ')) continue
        out.add(v.split(/\s+as\s+/).pop().trim())
      }
    }
    return [...out]
  }
  const actual = new Set()
  for (const dir of [UI]) {
    for (const f of fs.readdirSync(dir).filter((f) => /\.tsx?$/.test(f))) {
      for (const n of valueExports(path.join(dir, f))) actual.add(n)
    }
  }
  for (const n of valueExports(path.join(SRC, 'lib', 'utils.ts'))) if (n !== 'twMerge') actual.add(n)
  for (const n of valueExports(path.join(SRC, 'design-system', 'tokens.ts'))) actual.add(n)

  const skill = fs.readFileSync(path.join(ROOT, 'SKILL.md'), 'utf8')
  const block = skill.match(/```ts\n([\s\S]*?)```/)[1]
  // Строки-комментарии-заголовки групп — разделители, а не имена.
  const listed = new Set(
    block.replace(/^\/\/.*$/gm, ',').replace(/\s+/g, ' ').split(',').map((x) => x.trim()).filter(Boolean),
  )
  const missing = [...actual].filter((n) => !listed.has(n)).sort()
  const extra = [...listed].filter((n) => !actual.has(n)).sort()
  assert(missing.length === 0, `SKILL.md не перечисляет ${missing.length}: ${missing.slice(0, 10).join(', ')}`)
  assert(extra.length === 0, `SKILL.md перечисляет лишнее: ${extra.slice(0, 10).join(', ')}`)
  assert(listed.size === actual.size, `SKILL.md: ${listed.size} имён против ${actual.size} в исходниках`)
})

test('hex в документации есть в палитре styles.css', () => {
  // Доки показывали палитру ДО правок контраста: success #4ADE80, фон
  // #F4F4F4, панель #141218 — значения, которых в styles.css уже нет.
  // Записанный hex не падает и не мигает — его просто читают и верят.
  // Правило: каждый хекс в README пакета, SKILL.md и brand/trikern.json
  // обязан существовать в styles.css — буквально или как oklch→sRGB.
  const toHex = (l, c, hDeg) => {
    const rgb = oklchToRgb(l, c, hDeg)
    return '#' + rgb.map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase()
  }
  const allowed = new Set()
  for (const m of styles.matchAll(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)/g)) {
    allowed.add(toHex(+m[1], +m[2], +m[3]))
  }
  for (const m of styles.matchAll(/#[0-9a-fA-F]{6}\b/g)) allowed.add(m[0].toUpperCase())

  const docs = [
    path.join(ROOT, 'README.md'),
    path.join(ROOT, 'SKILL.md'),
    path.join(ROOT, 'brand', 'trikern.json'),
  ]
  const offenders = []
  for (const file of docs) {
    const text = fs.readFileSync(file, 'utf8')
    for (const line of text.split('\n')) {
      if (/img\.shields\.io/.test(line)) continue // бейджи — не токены
      for (const m of line.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
        if (!allowed.has(m[0].toUpperCase())) offenders.push(`${path.basename(file)}: ${m[0]}`)
      }
    }
  }
  assert(offenders.length === 0, `нет в styles.css: ${[...new Set(offenders)].slice(0, 8).join(', ')}`)
})

test('JS-токены совпадают со styles.css', () => {
  // tokens.ts — ручная проекция styles.css, и она разъезжалась: secondary
  // был #211F26 (старая тёмная поверхность), statuses — чужие oklch,
  // baseSize 15 при --text-base 14px, shadow "soft" при полном отказе от
  // теней. Сверяем то, что читает витрина и код.
  const t = fs.readFileSync(path.join(SRC, 'design-system', 'tokens.ts'), 'utf8')
  const val = (re) => (t.match(re) || [])[1]
  assert(val(/primary:\s*"(#[0-9A-Fa-f]{6})"/) === '#1957FB', 'tokens.color.primary ≠ #1957FB')

  const light = styles.slice(0, styles.indexOf('.dark,'))
  const lightVal = (name) => (light.match(new RegExp(`--${name}:\\s*([^;]+);`)) || [])[1]?.trim()
  assert(val(/secondary:\s*"([^"]+)"/) === lightVal('secondary'), `tokens.color.secondary ≠ --secondary (${lightVal('secondary')})`)
  assert(val(/accent:\s*"([^"]+)"/) === lightVal('accent'), `tokens.color.accent ≠ --accent (${lightVal('accent')})`)
  for (const n of ['success', 'warning', 'destructive', 'info']) {
    const inTs = val(new RegExp(`${n}:\\s*"(oklch\\([^)]+\\))"`))
    assert(inTs === lightVal(n), `tokens.color.semantic.${n} = ${inTs}, в styles.css ${lightVal(n)}`)
  }
  const baseRem = styles.match(/--text-base:\s*([\d.]+)rem/)
  assert(+val(/baseSize:\s*(\d+)/) === +baseRem[1] * 16, `baseSize ${val(/baseSize:\s*(\d+)/)} ≠ --text-base ${+baseRem[1] * 16}px`)
  assert(/shadow:\s*"none"/.test(t), 'tokens.shape.shadow должен быть "none": теней в системе нет')
})

// ── Итог ────────────────────────────────────────────────────────────────────
const total = passed + failures.length
console.log(`\n${passed}/${total} тестов прошло`)
if (failures.length) {
  console.log('\nПровалились:')
  for (const f of failures) console.log(`  · ${f.name}`)
  process.exitCode = 1
} else {
  console.log('Всё чисто.')
}
