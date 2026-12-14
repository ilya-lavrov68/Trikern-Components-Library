<div align="center">

<img src="site/assets/logo-original.svg" alt="Trikern" width="112" height="112" />

# Trikern

**Дизайн-система на React + Tailwind. Написана руками, под один бренд.**

[![Компоненты](https://img.shields.io/badge/компонентов-71-1957FB?style=flat-square)](packages/ui)
[![Блоки](https://img.shields.io/badge/блоков-9-1957FB?style=flat-square)](packages/ui/src/components/blocks)
[![Тесты](https://img.shields.io/badge/тесты-85%2F85-4ADE80?style=flat-square)](packages/ui/tests/run.js)
[![Лицензия](https://img.shields.io/badge/лицензия-MIT-8EADFF?style=flat-square)](LICENSE)

[**Витрина компонентов**](https://ilya-lavrov68.github.io/Trikern-Components-Library/),
[Пакет](packages/ui),
[Для агентов](AGENTS.md),
[DESIGN.md](DESIGN.md)

</div>

---

## Что это

Библиотека компонентов под конкретный бренд. Не тема поверх shadcn/ui и не
генератор: исходник лежит в `packages/ui/src` и правится руками. Генератора
нет — он удалён вместе с шаблонами, потому что бренд требует решений, а не
подстановок.

Три правила держат интерфейс целым.

### 1. Цвет: светлая — Stripe, тёмная — X

Один герой-цвет `#1957FB` на всю систему. Всё остальное — нейтрали, и **они
разные в двух темах**, потому что задача у них разная.

**Светлая: холодный монохром Stripe.** Нейтрали с очень слабым синим
подтоном, хрома 0.003–0.013:

| Токен | Значение | sRGB |
|---|---|---|
| `--background` | `oklch(0.973 0.003 264)` | `#F5F6F8` |
| `--card` | `oklch(0.995 0 0)` | `#FDFDFD` |
| `--border` | `oklch(0.905 0.006 264)` | `#DDE0E4` |

Разница каналов 3–11 из 255. Этого хватает, чтобы серый не выглядел грязным
рядом с синим акцентом, и недостаточно, чтобы читаться как синий.

**Тёмная: чёрная палитра X, хрома 0.** Никакого синего подтона — только
четыре уровня чёрного:

| Токен | Значение | sRGB |
|---|---|---|
| `--background` | `oklch(0 0 0)` | `#000000` |
| `--card` | `oklch(0.204 0 0)` | `#171717` |
| `--popover` | `oklch(0.233 0 0)` | `#1E1E1E` |
| `--border` | `oklch(0.282 0.002 264)` | `#29292A` |

Разброс каналов в тёмной теме 0–3 из 255, то есть ноль на практике. Текст
`#E7E9EA` вместо чистого белого: 21:1 на чёрном утомляет быстрее, чем 17:1.

**Почему так, а не одинаково в обеих темах.** На светлом фоне холодный серый
читается как чистый — тёплый рядом с синим выглядит пыльным. На чёрном
любой подтон превращается в грязь: чёрный не «оттеняется», он либо чёрный,
либо уже не чёрный. Обе логики проверены тестом: светлая не должна уехать
в тёплую зону, тёмная — получить оттенок.

Серия для графиков (`--chart-1…5`) в светлой — холодная, в тёмной — один тон
разной светлоты. Пять шагов отличаются светлотой и хромой, а не цветовым
тоном, поэтому диаграмма не превращается в радугу.

### 2. Скорость — часть дизайна

Единая шкала движения: 90 / 140 / 200 / 280 мс, и ничего дольше 300.

| Токен | Значение | Где |
|---|---|---|
| `--motion-instant` | 90 мс | нажатие, галочка, подсветка пункта меню |
| `--motion-fast` | 140 мс | hover, фокус, вход поповеров |
| `--motion-base` | 200 мс | появление поверхностей: диалог, тост, вкладка |
| `--motion-slow` | 280 мс | вход шита, появление градиента |

Кнопка при нажатии не смещается и не масштабируется — состояние видно
цветом: сдвиг сбивает клик по соседям. Поповеры входят за 140 и выходят за
90, то есть интерфейс отвечает раньше, чем глаз это заметит.

Easing — `--ease-brand: cubic-bezier(0.22, 1, 0.36, 1)` для входа и
`--ease-brand-in-out` для выхода.

Это не рекомендация: тест падает на `duration-[400ms]` и на `transition-all`.

### 3. Плоскость

Теней в системе нет — ни у кнопок, ни у карточек, ни у меню. Тень работает
только на одном фоне: на светлом читается, на тёмном исчезает, и ни на
одном не помогает понять, что перед тобой.

Глубину держат три вещи: контраст поверхностей, граница 1px и цвет
действия. Поэтому в `styles.css` нет ни одного токена `--shadow-*`, а тест
не даст им вернуться.

**Парящие слои — стекло.** Диалоги, меню, поповеры, селекты, дровер, тост и
шапки используют `surface-glass`: полупрозрачная заливка, размытие и
**кромка 1px приглушённого серого**. Невидимость края — вопрос цвета, а не
толщины: полупрозрачный серый на границе с размытием читается как ослабление
самого стекла, а 1px чистого цвета выглядел бы рамкой. Сверху — внутренний
блик: с ним поверхность читается слоем материала, а не плоскостью с
обводкой.

Карточки и поля намеренно **не** стеклянные: там читаемость важнее глубины,
и это тоже проверяется тестом.

### 4. Никаких нативных контролов

Системные `<select>`, `<input type=date>` и ползунки прокрутки в интерфейсе
не появляются: `native-select` удалён из библиотеки, поля выбора собраны на
Radix, скроллбары брендовые тонкие.

---

## Монорепозиторий

| Пакет | Что это |
|---|---|
| <img src="site/assets/favicon.svg" width="20" align="top" /> **[`@trikern/ui`](packages/ui)** | Библиотека: 71 компонент и 9 блоков, токены, логотип, градиентный фон |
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

**В npm пакета нет.** `npm i @trikern/ui` вернёт 404 — ставится тарболлом,
собранным из репозитория:

```bash
# 1. собрать тарболл
git clone https://github.com/ilya-lavrov68/Trikern-Components-Library.git
cd Trikern-Components-Library
npm install && npm run build
npm pack -w @trikern/ui        # → trikern-ui-0.1.0.tgz

# 2. поставить в свой проект
npm i /путь/до/trikern-ui-0.1.0.tgz
```

Тарболла в репозитории нет: `*.tgz` в `.gitignore`, потому что это артефакт
сборки.

Пакет требует **React 18/19** и **Tailwind v4** у потребителя:

```css
/* ваш globals.css */
@import "tailwindcss";
@import "tw-animate-css";   /* animate-in / fade-in — их используют оверлеи */
@import "@trikern/ui/styles.css";
```

Порядок обязателен: `tailwindcss` строго до `@trikern/ui/styles.css`.

```tsx
import { Button, Dialog, DialogContent, DialogTrigger } from "@trikern/ui"
```

Внутри — свои примитивы на Radix, `cn` на clsx + tailwind-merge, тема через
CSS-переменные. Тёмная тема включается классом `.dark` или
`data-theme="dark"` — обе записи поддерживаются.

`tw-animate-css` объявлен как необязательный peer: без него компоненты
работают, но оверлеи появляются без анимации.

### Компоненты

**База** — Button, Badge, Input, Textarea, Label, Field, Choice, ChoiceGroup, Card (+7 частей), Typography, ColorPalette

**Бренд** — BrandMark, BrandShader, BrandSection

**Данные** — Table (+10 частей), DataTable, Progress, Avatar, Skeleton, Separator, Accordion, Tabs, Chart

**Формы** — Select, Combobox, Checkbox, Switch, RadioGroup, Slider, InputOTP, Calendar, DatePicker, Toggle, ToggleGroup, ButtonGroup

**Оверлеи** — Dialog, AlertDialog, Sheet, Drawer, DropdownMenu, ContextMenu, Menubar, Popover, Tooltip, HoverCard, NavigationMenu, Command, Toast, Toaster

**Отклик** — Alert (+3 части), Spinner, Empty

**Компоновка** — Sidebar, Item, ResizablePanelGroup, ScrollArea, Collapsible, AspectRatio, Breadcrumb, Pagination, Kbd

**Код и ИИ** — CodeBlock, Message, Bubble, MessageScroller, Attachment, Marker, Questionnaire, Trace, Carousel

**Утилиты** — `cn`, `tokens`, варианты (`buttonVariants`, …)

Каждый компонент — на [витрине](https://ilya-lavrov68.github.io/Trikern-Components-Library/)
с живым примером и кодом.

### Блоки

Секции страниц. Контракт один: **блок — это раскладка и данные, а не
поверхность**. Кромку, радиус, фон, метки и панели дают примитивы (`Card`,
`Badge`, `Sheet`, `Separator`), а блок отвечает за композицию и слоты
(`actions`, `media`, `left/center/right`). Разбор расхождений с shadcn и
правила для новых блоков — в [packages/ui/BLOCKS.md](packages/ui/BLOCKS.md).

`Section`, `SectionHeading`, `Navbar`, `Hero`, `LogoCloud`, `PricingCard`, `PricingGrid`, `ProductCard`, `CTA`, `Footer`

**Вертикальный ритм держит `Section`.** Отступы заданы padding, а не margin:
у margin соседних блоков поля схлопываются, и два блока по 48px дают на
стыке 48, а не 96. Padding складывается честно.

```tsx
<Section title="Тарифы" description="Без скрытых лимитов">
  <PricingGrid columns={3}>
    <PricingCard name="Старт" price="0 ₽" period="/мес" features={[…]} />
  </PricingGrid>
</Section>
```

---

## Градиентный фон: hazeglow

**За шейдеры отвечает [`hazeglow`](https://github.com/hazeglow/hazeglow), не мы.**
Свой GLSL не пишем и не поддерживаем. `hazeglow` — WebGL2-рендерер
градиентных фонов с зерном и мягким движением, ~13 КБ, смешивает цвета в Oklab.

**Конфиг градиента собирается в [генераторе hazeglow](https://hazeglow.dev/generator)**,
а не пишется руками: в `brand-shader.tsx` лежит share-строка из ссылки `#c=…`
и разворачивается `decodeConfig` из пакета. Другой градиент — собрать в
генераторе и заменить строку.

`BrandShader` — тонкая обёртка, чтобы страницы не зависели от деталей пакета:

```tsx
<BrandShader />                       {/* абсолютный фон в родителе */}
<BrandShader background />            {/* фиксированный фон приложения */}
<BrandShader grain={0.3} speed={0.4} />
```

Если WebGL2 недоступен или устройство рисует программно, обёртка показывает
приближение градиента обычным CSS из токенов `--shader-*` (они совпадают с
палитрой конфига, это проверяет тест) — контент никогда не остаётся на
пустом фоне.

---

## Разработка

```bash
npm run build        # packages/ui: tsc (esm + cjs) + dist/styles.css
npm test             # 85 инвариантов исходников
npm run scan         # сканер признаков ИИ (avoid-ai-design, вендорен)
npm run demo         # витрина на :5173 — требует npm run build до запуска
npm run typecheck    # ui + ui-demo
npm run demo:build   # сборка витрины в packages/ui-demo/dist
```

**`dist` пакета не коммитится** — это артефакт сборки, он в `.gitignore`.

Витрина импортирует `@trikern/ui` через workspace-ссылку, а она резолвится
в `main`/`module`/`types` пакета, то есть в `dist`. Значит правки в `src`
витрина увидит только после `npm run build`. По той же причине CI собирает
пакет перед typecheck и сборкой витрины.

Если компонент в витрине выглядит не так, как в исходнике — первым делом
`npm run build`.

### Тесты

`packages/ui/tests/run.js` — без раннера и зависимостей, меньше секунды.
Проверяет инварианты, которые легко нарушить незаметно:

- **Токены** — шкала движения определена, возрастает и не выходит за 300 мс.
- **Контраст** — oklch переводится в sRGB, яркость линеаризуется, текст
  проверяется по AA/AAA в обеих темах.
- **Палитра** — светлая не уехала в тёплую зону, тёмная не получила оттенок.
- **Кегли** — только шаги шкалы, в компонентах и в витрине.
- **Цель нажатия** — не меньше 24px (WCAG 2.2), считается по габариту.
- **Стекло** — во всех 12 парящих слоях, кромка 1px, блик на месте.
- **Блоки** — не задают внешние отступы, не вводят вторую шкалу отступов.
- **Документация** — числа в README и SKILL.md совпадают с числом файлов.
- **Чистота** — нет следов генератора, нет `<select>`, нет hex вне токенов,
  нет своего GLSL, `dist` не в git.

Тест падает на реальной регрессии, а не на стиле кода. Новый компонент
добавляется в `src/index.ts` — тест проверит, что экспорт не забыт.

---

## Структура

```
packages/
├─ ui/                          @trikern/ui — библиотека
│  ├─ src/components/ui/        71 компонент, исходник правится руками
│  ├─ src/components/blocks/    9 блоков страниц
│  ├─ src/styles.css            токены: цвет, радиусы, движение, прокрутка
│  ├─ brand/trikern.json        справка по бренду (не конфиг генератора)
│  ├─ tests/run.js              85 тестов инвариантов
│  └─ dist/                     сборка, НЕ коммитится (npm run build)
├─ ui-demo/                     витрина → GitHub Pages
DESIGN.md                       контракт токенов для агентов (lint: @google/design.md)
scripts/
├─ import-logo.js               SVG дизайнера → logo-data.ts
└─ finalize-dist.js             пост-обработка dist (стили, ESM-расширения)
site/assets/                    логотип и фавикон
```

---

<div align="center">

<img src="site/assets/logo-white.svg" alt="" width="28" height="28" />

**MIT**. Сделано в Trikern

</div>
