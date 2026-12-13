<div align="center">

<img src="site/assets/logo-original.svg" alt="Trikern" width="112" height="112" />

# Trikern

**Дизайн-система на React + Tailwind. Написана руками, под один бренд.**

[![Компоненты](https://img.shields.io/badge/компонентов-70-1957FB?style=flat-square)](packages/ui)
[![Тесты](https://img.shields.io/badge/тесты-22%2F22-4ADE80?style=flat-square)](packages/ui/tests/run.js)
[![Лицензия](https://img.shields.io/badge/лицензия-MIT-8EADFF?style=flat-square)](LICENSE)

[**Витрина компонентов**](https://ilya-lavrov68.github.io/Trikern-Components-Library/) ·
[Пакет](packages/ui) ·
[Для агентов](AGENTS.md)

</div>

---

## Что это

Библиотека компонентов под конкретный бренд. Не тема поверх shadcn/ui и не
генератор: исходник компонентов лежит в `packages/ui/src` и правится руками.
Генератора нет — он удалён вместе с шаблонами, потому что бренд требует
решений, а не подстановок.

Визуальный язык — холодный монохром и один герой-цвет. Референсы: Helium
Browser и Revolut. Отсюда три правила, которые держат интерфейс целым:

**1. Один цвет.** `#1957FB` — единственный акцент. Нейтрали не серые «из
коробки», а синие подтоны (hue 264, хрома ~0.005): рядом с акцентом они
выглядят чистым холодным серым, а не грязной тенью. Серия для графиков
(`--chart-1…5`) — тоже холодная: пять шагов отличаются светлотой и хромой,
а не цветовым тоном, поэтому диаграмма не превращается в радугу.

**2. Скорость — часть дизайна.** Единая шкала движения: 90 / 140 / 200 / 280 мс
и ничего дольше 300. Кнопка при нажатии не смещается и не масштабируется —
состояние видно цветом и тенью: сдвиг сбивает клик по соседям. Поповеры
входят за 140 мс и выходят за 90 — интерфейс отвечает раньше, чем вы успеваете
это заметить. Всё это проверяется тестом, а не на глаз.

**3. Никаких нативных контролов.** Системные `<select>`, `<input type=date>`
и ползунки прокрутки в интерфейсе не появляются: native-select удалён из
библиотеки, поля выбора собраны на Radix, скроллбары — брендовые тонкие.

---

## Монорепозиторий

| Пакет | Что это |
|---|---|
| <img src="site/assets/favicon.svg" width="20" align="top" /> **[`@trikern/ui`](packages/ui)** | Библиотека: 70 компонентов, токены, логотип, градиентный фон. Обычный исходник |
| [`@trikern/ui-demo`](packages/ui-demo) | Витрина → GitHub Pages |

```
packages/
  ui/          библиотека @trikern/ui: src (руками), dist (собирается), brand/
  ui-demo/     витрина
scripts/       import-logo.js, finalize-dist.js (пост-обработка сборки)
site/assets/   логотип и фавикон для README
```

---

## @trikern/ui

### Установка

```bash
npm i @trikern/ui
```

Пакет требует React 18/19 и Tailwind v4 у потребителя:

```css
/* ваш globals.css */
@import "tailwindcss";
@import "tw-animate-css";   /* нужен для animate-in / animate-out */
@import "@trikern/ui/styles.css";
```

```tsx
import { Button, Dialog, DialogContent, DialogTrigger } from "@trikern/ui"
```

Внутри — свои примитивы на Radix, `cn` на clsx + tailwind-merge, тема через
CSS-переменные. Тёмная тема включается классом `.dark` или
`data-theme="dark"` — обе записи поддерживаются.

### Скорость

Токены движения лежат в `styles.css` и используются компонентами напрямую:

| Токен | Значение | Где |
|---|---|---|
| `--motion-instant` | 90 мс | нажатие, подсветка пункта меню |
| `--motion-fast` | 140 мс | hover, фокус, вход поповеров |
| `--motion-base` | 200 мс | появление поверхностей: диалог, тост, вкладка |
| `--motion-slow` | 280 мс | вход шита, появление градиента |

Движение на практике: нажатие сжимает кнопку на 1px за 90 мс, галочка
чекбокса прорастает за 90, ручка свитча доезжает за 140 с лёгким перелётом,
подсветка строки таблицы и пункта меню — мгновенная. Прогресс догоняет
значение за 200: это фон, а не действие.

Easing — `--ease-brand: cubic-bezier(0.22, 1, 0.36, 1)` для входа и
`--ease-brand-in-out` для выхода. Правило простое: **hover и press не могут
быть медленнее `fast`, поверхности — медленнее `base`, ничего — дольше 300 мс.**
Это не рекомендация: тест `npm test` падает, если в компоненте появится
`duration-[400ms]`.

---

## Градиентный фон: hazeglow

**За шейдеры отвечает [`hazeglow`](https://github.com/hazeglow/hazeglow), не мы.**
Свой GLSL не пишем и не поддерживаем. `hazeglow` — WebGL2-рендерер
меш-градиентов с зерном и мягким движением, ~13 КБ, смешивает цвета в Oklab.

`BrandShader` — тонкая обёртка, чтобы страницы не зависели от деталей пакета:

```tsx
<BrandShader />                       {/* абсолютный фон в родителе */}
<BrandShader background />            {/* фиксированный фон приложения */}
<BrandShader grain={0.3} speed={0.4} />
```

Палитра берётся из токенов темы (`--primary`, `--shader-*`), поэтому фон сам
следует за светлой и тёмной темой и не содержит зашитых цветов. Если WebGL2
недоступен или устройство рисует программно, обёртка показывает тот же
градиент обычным CSS — контент никогда не остаётся на пустом фоне.

Свойства `intro()` и `emphasize()` остались стабильными: перерисовка
перезапускается, а не меняет API у потребителя.

---

## Компоненты

<table>
<tr><td valign="top" width="33%">

**База**
- Button · Badge
- Input · Textarea · Label
- Field
- Card (+7 частей)
- Typography
- ColorPalette

**Бренд**
- BrandMark
- BrandShader
- BrandSection

</td><td valign="top" width="33%">

**Данные**
- Table (+10 частей)
- Progress
- Avatar
- Skeleton
- Separator
- Accordion
- Tabs

**Формы**
- Select · Checkbox
- Switch · RadioGroup

</td><td valign="top" width="33%">

**Оверлеи**
- Dialog · Sheet
- DropdownMenu
- Popover · Tooltip
- Toast · Toaster

**Отклик**
- Alert (+3 части)

**Утилиты**
- `cn` · `tokens`
- варианты (`buttonVariants`, …)

</td></tr>
</table>

Каждый компонент — на [витрине](https://ilya-lavrov68.github.io/Trikern-Components-Library/)
с живым примером и кодом.

---

## Разработка

```bash
npm run build        # packages/ui: tsc (esm + cjs) + dist/styles.css
npm test             # токены, контраст, движение, чистота исходников
npm run demo         # витрина на :5173
npm run typecheck    # ui + ui-demo
npm run demo:build   # сборка витрины в packages/ui-demo/dist
```

`dist` пакета коммитится: витрина и потребители проверяют ровно то, что лежит
в ветке. После правок в `src` — `npm run build`.

### Тесты

`packages/ui/tests/run.js` — без раннера и зависимостей, меньше секунды. Он
проверяет инварианты, которые легко нарушить незаметно:

- **Токены** — шкала движения определена, возрастает и не выходит за 300 мс.
- **Контраст** — oklch переводится в sRGB, яркость линеаризуется, и текст
  проверяется по AA/AAA в обеих темах.
- **Цвет** — `--primary` действительно `#1957FB`, а поверхности не уехали в
  тёплую зону.
- **Прокрутка** — системные ползунки заменены, меню используют `.scrollbar-thin`.
- **Движение** — ни одна длительность не больше 300 мс, ядро на motion-токенах,
  анимации гасятся при `prefers-reduced-motion`.
- **Чистота** — нет следов генератора, нет `<select>`, нет hex-цветов вне
  токенов, нет своего GLSL.

Тест падает на реальной регрессии, а не на стиле кода. Новый компонент
добавляется в `src/index.ts` — тест сам проверит, что экспорт не забыт.

---

## Структура

```
packages/
├─ ui/                        @trikern/ui — библиотека
│  ├─ src/components/ui/      70 компонентов, исходник правится руками
│  ├─ src/styles.css          токены: цвет, радиусы, движение, прокрутка
│  ├─ brand/trikern.json      справка по бренду (не конфиг генератора)
│  ├─ tests/run.js            тесты инвариантов
│  └─ dist/                   сборка, коммитится
├─ ui-demo/                   витрина → GitHub Pages
scripts/
├─ import-logo.js             SVG дизайнера → logo-data.ts
└─ finalize-dist.js           пост-обработка dist (стили, ESM-расширения)
site/assets/                  логотип и фавикон
AGENTS.md                     указатель для ИИ-агентов
```

---

<div align="center">

<img src="site/assets/logo-white.svg" alt="" width="28" height="28" />

**MIT** · Сделано в Trikern

Компоненты — производные от [shadcn/ui](https://ui.shadcn.com), см. [NOTICE](packages/ui/NOTICE).
Градиент — [hazeglow](https://github.com/hazeglow/hazeglow) (MIT).

</div>
