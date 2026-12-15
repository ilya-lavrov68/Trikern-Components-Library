---
version: alpha
name: Trikern
description: >-
  Дизайн-система Trikern: один герой-цвет #1957FB, нейтральные поверхности
  в двух темах (светлая — холодный монохром, тёмная — чёрная палитра X),
  семантические цвета только для реальных состояний, шкала движения
  90/140/200/280 мс и стекло только у парящих слоёв.
  Источник правды — packages/ui/src/styles.css; этот файл — контракт для агентов.
colors:
  primary: "#1957FB"
  light:
    background: "oklch(0.973 0.003 264)"
    foreground: "oklch(0.221 0.013 264)"
    card: "oklch(0.995 0 0)"
    card-foreground: "oklch(0.221 0.013 264)"
    popover: "oklch(0.995 0 0)"
    popover-foreground: "oklch(0.221 0.013 264)"
    primary-foreground: "oklch(0.985 0 0)"
    secondary: "oklch(0.951 0.005 264)"
    secondary-foreground: "oklch(0.35 0.012 264)"
    muted: "oklch(0.951 0.005 264)"
    muted-foreground: "oklch(0.53 0.012 264)"
    accent: "oklch(0.951 0.005 264)"
    accent-foreground: "oklch(0.221 0.013 264)"
    destructive: "oklch(0.46 0.194 25.5)"
    destructive-foreground: "oklch(0.985 0 0)"
    success: "oklch(0.44 0.132 152)"
    success-foreground: "oklch(0.985 0 0)"
    warning: "oklch(0.465 0.118 72)"
    warning-foreground: "oklch(0.985 0 0)"
    info: "oklch(0.47 0.148 264)"
    info-foreground: "oklch(0.985 0 0)"
    border: "oklch(0.905 0.006 264)"
    input: "oklch(0.905 0.006 264)"
    ring: "oklch(0.55 0.196 264)"
  dark:
    background: "oklch(0 0 0)"
    foreground: "oklch(0.929 0.001 264)"
    card: "oklch(0.204 0 0)"
    card-foreground: "oklch(0.929 0.001 264)"
    popover: "oklch(0.233 0 0)"
    popover-foreground: "oklch(0.929 0.001 264)"
    primary-foreground: "oklch(0.985 0 0)"
    secondary: "oklch(0.257 0 0)"
    secondary-foreground: "oklch(0.929 0.001 264)"
    muted: "oklch(0.282 0 0)"
    muted-foreground: "oklch(0.66 0.003 264)"
    accent: "oklch(0.257 0 0)"
    accent-foreground: "oklch(0.929 0.001 264)"
    destructive: "oklch(0.805 0.166 25.5)"
    destructive-foreground: "oklch(0.16 0 0)"
    success: "oklch(0.74 0.140 152)"
    success-foreground: "oklch(0.16 0 0)"
    warning: "oklch(0.765 0.130 72)"
    warning-foreground: "oklch(0.16 0 0)"
    info: "oklch(0.765 0.130 264)"
    info-foreground: "oklch(0.16 0 0)"
    border: "oklch(0.282 0.002 264)"
    input: "oklch(0.282 0.002 264)"
    ring: "#487AFF"
  accent-active: "#487AFF"
typography:
  nano:
    fontFamily: Geist
    fontSize: 11px
    lineHeight: 16px
    letterSpacing: 0.02em
  micro:
    fontFamily: Geist
    fontSize: 12px
    lineHeight: 18px
    letterSpacing: 0.01em
  small:
    fontFamily: Geist
    fontSize: 13px
    lineHeight: 20px
  base:
    fontFamily: Inter
    fontSize: 14px
    lineHeight: 24px
  lead:
    fontFamily: Inter
    fontSize: 16px
    lineHeight: 26px
  h3:
    fontFamily: Sora
    fontSize: 18px
    lineHeight: 24px
    letterSpacing: -0.01em
  h2:
    fontFamily: Sora
    fontSize: 22px
    lineHeight: 28px
    letterSpacing: -0.015em
  h1:
    fontFamily: Sora
    fontSize: 28px
    lineHeight: 34px
    letterSpacing: -0.022em
  display:
    fontFamily: Sora
    fontSize: 36px
    lineHeight: 40px
    letterSpacing: -0.03em
  ui:
    fontFamily: Geist
    fontSize: 14px
    lineHeight: 24px
  mono:
    fontFamily: Geist Mono
    fontSize: 13px
    lineHeight: 20px
rounded:
  micro: 4px
  control: 8px
  item: 12px
  inner: 16px
  panel: 20px
  pill: 9999px
spacing:
  1: 4px
  2: 8px
  3: 12px
  4: 16px
  6: 24px
  8: 32px
  12: 48px
  16: 64px
motion:
  instant:
    duration: 90ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  fast:
    duration: 140ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  base:
    duration: 200ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  slow:
    duration: 280ms
    timingFunction: cubic-bezier(0.65, 0, 0.35, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.light.primary-foreground}"
    rounded: "{rounded.pill}"
    height: 40px
    typography: "{typography.ui}"
  button-primary-hover:
    backgroundColor: "color-mix(in oklab, {colors.primary} 92%, white)"
    textColor: "{colors.light.primary-foreground}"
  button-primary-active:
    backgroundColor: "color-mix(in oklab, {colors.primary} 88%, black)"
    textColor: "{colors.light.primary-foreground}"
  button-destructive:
    backgroundColor: "{colors.light.destructive}"
    textColor: "{colors.light.destructive-foreground}"
    rounded: "{rounded.pill}"
    height: 40px
  button-outline:
    backgroundColor: "{colors.light.card}"
    textColor: "{colors.light.foreground}"
    rounded: "{rounded.pill}"
    height: 40px
  input:
    backgroundColor: "{colors.light.card}"
    textColor: "{colors.light.foreground}"
    rounded: "{rounded.control}"
    height: 40px
  card:
    backgroundColor: "{colors.light.card}"
    textColor: "{colors.light.card-foreground}"
    rounded: "{rounded.item}"
  badge:
    backgroundColor: "color-mix(in oklab, {colors.primary} 15%, transparent)"
    textColor: "{colors.primary}"
    rounded: "{rounded.micro}"
  alert-destructive:
    backgroundColor: "color-mix(in oklab, {colors.light.destructive} 15%, transparent)"
    textColor: "{colors.light.destructive}"
    rounded: "{rounded.item}"
  dialog:
    backgroundColor: "{colors.light.popover}"
    textColor: "{colors.light.popover-foreground}"
    rounded: "{rounded.panel}"
  button-secondary:
    backgroundColor: "{colors.light.secondary}"
    textColor: "{colors.light.secondary-foreground}"
    rounded: "{rounded.pill}"
    height: 40px
  button-ghost:
    backgroundColor: "{colors.light.background}"
    textColor: "{colors.light.foreground}"
    rounded: "{rounded.pill}"
    height: 40px
  button-ghost-hover:
    backgroundColor: "{colors.light.accent}"
    textColor: "{colors.light.accent-foreground}"
  tabs-trigger-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.light.primary-foreground}"
    rounded: "{rounded.pill}"
    height: 32px
  badge-success:
    backgroundColor: "color-mix(in oklab, {colors.light.success} 15%, transparent)"
    textColor: "{colors.light.success}"
    rounded: "{rounded.micro}"
  badge-warning:
    backgroundColor: "color-mix(in oklab, {colors.light.warning} 15%, transparent)"
    textColor: "{colors.light.warning}"
    rounded: "{rounded.micro}"
  badge-info:
    backgroundColor: "color-mix(in oklab, {colors.light.info} 15%, transparent)"
    textColor: "{colors.light.info}"
    rounded: "{rounded.micro}"
  alert-success:
    backgroundColor: "color-mix(in oklab, {colors.light.success} 15%, transparent)"
    textColor: "{colors.light.success}"
    rounded: "{rounded.item}"
  alert-warning:
    backgroundColor: "color-mix(in oklab, {colors.light.warning} 15%, transparent)"
    textColor: "{colors.light.warning}"
    rounded: "{rounded.item}"
  alert-info:
    backgroundColor: "color-mix(in oklab, {colors.light.info} 15%, transparent)"
    textColor: "{colors.light.info}"
    rounded: "{rounded.item}"
  error-state:
    backgroundColor: "color-mix(in oklab, {colors.light.destructive} 5%, transparent)"
    textColor: "{colors.light.foreground}"
    rounded: "{rounded.item}"
  table-row-hover:
    backgroundColor: "{colors.light.secondary}"
    textColor: "{colors.light.secondary-foreground}"
  toast:
    backgroundColor: "{colors.light.popover}"
    textColor: "{colors.light.popover-foreground}"
    rounded: "{rounded.item}"
  popover:
    backgroundColor: "{colors.light.popover}"
    textColor: "{colors.light.popover-foreground}"
    rounded: "{rounded.item}"
  tooltip:
    backgroundColor: "{colors.light.foreground}"
    textColor: "{colors.light.background}"
    rounded: "{rounded.control}"
  checkbox:
    backgroundColor: "{colors.light.card}"
    textColor: "{colors.light.foreground}"
    rounded: "{rounded.micro}"
    size: 16px
  checkbox-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.light.primary-foreground}"
    rounded: "{rounded.micro}"
    size: 16px
  switch-track:
    backgroundColor: "{colors.light.input}"
    textColor: "{colors.light.foreground}"
    rounded: "{rounded.pill}"
    height: 20px
  skeleton:
    backgroundColor: "{colors.light.muted}"
    rounded: "{rounded.item}"
  progress-track:
    backgroundColor: "{colors.light.secondary}"
    rounded: "{rounded.pill}"
    height: 8px
  progress-indicator:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.pill}"
  input-dark:
    backgroundColor: "{colors.dark.card}"
    textColor: "{colors.dark.foreground}"
    rounded: "{rounded.control}"
    height: 40px
  card-dark:
    backgroundColor: "{colors.dark.card}"
    textColor: "{colors.dark.card-foreground}"
    rounded: "{rounded.item}"
  button-primary-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.dark.primary-foreground}"
    rounded: "{rounded.pill}"
    height: 40px
  alert-destructive-dark:
    backgroundColor: "color-mix(in oklab, {colors.dark.destructive} 15%, transparent)"
    textColor: "{colors.dark.destructive}"
    rounded: "{rounded.item}"
  badge-dark:
    backgroundColor: "{colors.dark.accent}"
    textColor: "{colors.dark.accent-foreground}"
    rounded: "{rounded.micro}"
  toast-dark:
    backgroundColor: "{colors.dark.popover}"
    textColor: "{colors.dark.popover-foreground}"
    rounded: "{rounded.item}"
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.foreground}"
  muted-text-dark:
    backgroundColor: "{colors.dark.muted}"
    textColor: "{colors.dark.muted-foreground}"
  alert-success-dark:
    backgroundColor: "color-mix(in oklab, {colors.dark.success} 15%, transparent)"
    textColor: "{colors.dark.success}"
    rounded: "{rounded.item}"
  alert-warning-dark:
    backgroundColor: "color-mix(in oklab, {colors.dark.warning} 15%, transparent)"
    textColor: "{colors.dark.warning}"
    rounded: "{rounded.item}"
  alert-info-dark:
    backgroundColor: "color-mix(in oklab, {colors.dark.info} 15%, transparent)"
    textColor: "{colors.dark.info}"
    rounded: "{rounded.item}"
  card-muted-text:
    backgroundColor: "{colors.light.card}"
    textColor: "{colors.light.muted-foreground}"
    rounded: "{rounded.item}"
  badge-success-solid:
    backgroundColor: "{colors.light.success}"
    textColor: "{colors.light.success-foreground}"
    rounded: "{rounded.micro}"
  badge-warning-solid:
    backgroundColor: "{colors.light.warning}"
    textColor: "{colors.light.warning-foreground}"
    rounded: "{rounded.micro}"
  badge-info-solid:
    backgroundColor: "{colors.light.info}"
    textColor: "{colors.light.info-foreground}"
    rounded: "{rounded.micro}"
  badge-success-solid-dark:
    backgroundColor: "{colors.dark.success}"
    textColor: "{colors.dark.success-foreground}"
    rounded: "{rounded.micro}"
  badge-warning-solid-dark:
    backgroundColor: "{colors.dark.warning}"
    textColor: "{colors.dark.warning-foreground}"
    rounded: "{rounded.micro}"
  badge-info-solid-dark:
    backgroundColor: "{colors.dark.info}"
    textColor: "{colors.dark.info-foreground}"
    rounded: "{rounded.micro}"
  button-destructive-dark:
    backgroundColor: "{colors.dark.destructive}"
    textColor: "{colors.dark.destructive-foreground}"
    rounded: "{rounded.pill}"
    height: 40px
  button-secondary-dark:
    backgroundColor: "{colors.dark.secondary}"
    textColor: "{colors.dark.secondary-foreground}"
    rounded: "{rounded.pill}"
    height: 40px
  divider:
    backgroundColor: "{colors.light.border}"
    height: 1px
  divider-dark:
    backgroundColor: "{colors.dark.border}"
    height: 1px
  switch-track-dark:
    backgroundColor: "{colors.dark.input}"
    textColor: "{colors.dark.foreground}"
    rounded: "{rounded.pill}"
    height: 20px
  focus-ring-light:
    backgroundColor: "{colors.light.ring}"
    rounded: "{rounded.pill}"
    height: 3px
  focus-ring-dark:
    backgroundColor: "{colors.dark.ring}"
    rounded: "{rounded.pill}"
    height: 3px
  accent-active-swatch:
    backgroundColor: "{colors.accent-active}"
    rounded: "{rounded.item}"
---

## Overview

Trikern — библиотека компонентов под один бренд, а не тема поверх shadcn/ui. Всё
держится на трёх решениях владельца: **один герой-цвет** `#1957FB` (он же
`--primary`, он же `--ring` светлой темы); **разные нейтрали в двух темах** —
светлая это холодный монохром в духе Stripe (хрома нейтралей ≤ 0.013), тёмная —
чёрная палитра X с **хромой 0**; **движение по шкале** 90 / 140 / 200 / 280 мс,
и ничего дольше 300.

Светлая тема — «бумага»: фон `oklch(0.973 0.003 264)`, карточка почти белая.
Тёмная — «Lights Out»: фон чистый чёрный, карточка `oklch(0.204 0 0)`.

## Colors

Разметка — по ролям, не по оттенкам: `bg-primary`, `text-muted-foreground`,
`border-border`, `bg-success/15`. Сырые цвета Tailwind (`emerald-500`,
`zinc-900`) и зашитые hex в компонентах запрещены тестом.

- **Primary (#1957FB)** — главное действие и реальные выбранные состояния.
  Залитые состояния используют `primary` + `primary-foreground`; мягкие
  выделения — `bg-primary/10`. Для текста на них берётся `brand-700` в светлой
  теме и `brand-300` в тёмной, чтобы синий сохранял контраст AA.
  Отдельного цвета нажатия нет — `:active` в библиотеке не используется.
- **Accent** — нейтральная поверхность наведения и временной клавиатурной
  подсветки. Синий не используется для обычного hover.
- **Статусы** (`destructive`, `success`, `warning`, `info`) — только по смыслу.
  В светлой теме их светлота 0.44–0.47: статусный цвет служит и текстом на
  15–20%-подложке (`Badge`, `Alert`, `Avatar`), а при 0.55 давал 3.7–4.3:1.
  В тёмной — 0.74–0.80, а `*-foreground` (чернила на заливке) тёмные, `0.16`:
  белый на ярком статусе давал 2.0–2.6:1.
- **Muted-foreground** — вторичный текст. В светлой `0.53` (4.58:1 на muted),
  в тёмной `0.66` (4.66:1 на muted, 6.75:1 на чёрном).
- **Ring** — цвет фокус-кольца; в светлой `oklch(0.55 0.196 264)`, в тёмной
  `#487AFF`. Кольцо рисуется токенами `--focus-ring-width` (3px) и
  `--focus-ring-color` (`color-mix(in oklab, var(--ring) 45%, transparent)`).

Правило контраста: текст на любой поверхности (`background`, `card`, `popover`,
`muted`, `secondary`) — ≥ 4.5:1, статус на тонированной подложке 15–20% —
≥ 4.5:1, чернила `*-foreground` на залитом статусе — ≥ 4.5:1. Всё это
проверяется тестом, а не на глаз.

## Typography

Четыре роли шрифта: **Sora** — витринные и секционные заголовки (`display`,
`heading`), **Geist** — интерфейс (`ui`: кнопки, меню, бейджи, поля),
**Inter** — основной текст, **Geist Mono** — только код и табличные цифры.

Шкала модульная, коэффициент ≈ 1.25: `nano 11` → `micro 12` → `small 13` →
`base 14` → `lead 16` → `h3 18` → `h2 22` → `h1 28` → `display 36–56`. Кегли
вне шкалы (`text-sm`, `text-lg`, `text-3xl`, `text-[10px]`) запрещены тестом.
Интерлиньяж падает с ростом кегля, трекинг крупных заголовков отрицательный,
мелких подписей — положительный.

## Layout

Сетка на `--space-*`: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px. Расстояния
задаются gap и padding, а не margin: margin соседних секций схлопывается,
и два шага по 48px дают на стыке 48, а не 96.

**Ритм строк:** пункты `DropdownMenu`, `ContextMenu`, `Command`, `Menubar` и
`Select` имеют высоту 32px: `leading-5` (20px) + `py-1.5` (по 6px сверху и
снизу), с 8px по горизонтали; сама полоска Menubar — 40px, триггер — 32px,
внутренний отступ — 4px. `ButtonGroup` соединяет независимые кнопки в одну
сегментированную полосу; если выбирается активный режим, используйте
`ToggleGroup`. Меню не сплющивается до высоты строки текста;
заголовки групп, разделители и панель сохраняют отдельные шаги 6 / 4 / 4px.
Таблица задаёт одинаковую высоту содержимого шапки и строк в трёх режимах:
`compact 36`, `normal 44`, `relaxed 56px`; нижний 1px divider — линия, а не
добавочный отступ. Для компактных бейджей и inline-кода меньшие отступы
намеренные: они не являются строками выбора.

Контент центрируется колонкой `min(94%, 84rem)`. Поля (`Input`, `Select`,
`Textarea`) одной высоты: `sm 32 / md 40`, кнопки — `sm 32 / md 40 / lg 48`.
Цель нажатия — не меньше 24px.

## Elevation & Depth

**Теней в системе нет** — проверяется тестом (`shadow-*` запрещены). Глубина
показывается светлотой поверхности и границей: всплывающая панель светлее
подложки (`popover`), оверлеи отличаются от фона кромкой 1px. Единственное
исключение — стекло, и у него не тень, а внутренний блик края.

Стекло (`surface-glass`, `surface-glass-soft`, `surface-glass-bar`) — материал
парящих слоёв: панели оверлеев, уведомления Sonner/Radix и шапка. Три градации
по размытию (16 / 12 / 24 px) и плотности заливки. Кромка — `inset`-тенью,
не `border`: рамка сдвигает геометрию. У Sonner сброшены внешняя тень и линия,
а та же 1px-кромка сохранена scoped-правилом поверх его стилей. Без
`backdrop-filter` — плотная подложка `--surface-container`. В `forced-colors`
и на печати стекло становится непрозрачным без размытия.

## Shapes

Шесть радиусов, у каждого одна роль — без дублей вида `radius-input ≡
radius-control`:

- `micro 4px` — чекбокс, радио, бейдж, kbd, триггер меню;
- `control 8px` — поле, кнопка-иконка;
- `item 12px` — карточка, поповер, тост, пункт меню в панели с p-2;
- `inner 16px` — пункт меню в панели 20px с p-1 (20 − 4);
- `panel 20px` — секция, шит, большой контейнер, меню;
- `pill 9999px` — кнопка, чип, ползунок, аватар.

Вложенные радиусы концентричны: **внутренний = внешний − отступ**. Панель
20px с `p-1` (4px) даёт пунктам 16px, с `p-2` (8px) — 12px; пункт 12px
внутри панели 20px без отступа выглядел бы «приплюснутым» к углу.
Углы квадратные там, где форма несёт смысл (чекбокс), и круглые там, где
элемент — «пилюля» действия (кнопка). Промежуточных значений нет: если
радиуса нет в шкале, его не пишут — ни `rounded-lg`, ни `rounded-sm`.

## Motion & Micro-interaction

Шкала: `instant 90` (нажатие, смена иконки) → `fast 140` (hover, focus, цвет) →
`base 200` (появление поверхности, раскрытие) → `slow 280` (только
неблокирующее). Дольше 300 мс не бывает ничего — это тест.

Кривые: `--ease-brand` и `--ease-brand-emphasis` — `cubic-bezier(0.22, 1, 0.36,
1)` (out с торможением в конце, без перелёта — overshoot убран), `--ease-brand-in-out`
— `cubic-bezier(0.65, 0, 0.35, 1)` для раскрытия.

Правила отклика:

- **Нажатие** отдельным состоянием не выделяется: `:active` в библиотеке
  нет ни в одной форме (`active:`, `group-active:`, `:active` в CSS) —
  это проверяется тестом. Состояния элемента — `hover`, `focus-visible`,
  `disabled`/`selected`; `active:translate-*` и `active:scale-*` запрещены
  вместе с остальными `active:`-вариантами.
- **Hover не двигает**: карточка не поднимается, меняется цвет границы/фона.
- **`prefers-reduced-motion`**: анимации либо под `motion-safe:`, либо гасятся
  `motion-reduce:` — ни одна не остаётся без guard'а.

## Voice & Content Strategy

Текст говорит, что произошло и что делать дальше. Запрещено:

- «Начать бесплатно», «Без карты. Отмена в один клик», «14 дней бесплатно» —
  шаблонный SaaS-копирайт; кнопка называет действие («Смотреть компоненты»,
  «Токены бренда»).
- «Что-то пошло не так», «Неизвестная ошибка» — не сообщают ничего. Состояние
  ошибки — `ErrorState`: что упало, почему и следующее действие обязательны
  (`title`, `description`, `action`), технический код — в `detail`.
- Капс-надзаголовок (eyebrow), `A · B · C` через среднюю точку, `WORD —
  фрагмент` — шаблонная «хромированная» вёрстка; проверяются тестом.
- Заголовок с одним выделенным словом и «Не X. Y.» — слоганы-рефлексы.

`ErrorState` и `Empty` различаются по смыслу: `Empty` — нормальное «пока
ничего нет», `ErrorState` — сломанное состояние, и без действия он не
существует.

## Components

Компоненты — в `packages/ui/src/components/ui/` (73 штуки).
Каждый с анатомией, состояниями и тестом.

Базовые роли:

- **Button** — `default | secondary | outline | ghost | link | destructive`,
  размеры `sm | md | lg | icon`; состояния `hover`, `focus-visible`,
  `disabled`, `aria-disabled`, `aria-invalid`, `loading`, `success`.
- **Input / Textarea / Select / NativeSelect** — общие состояния поля
  (`fieldBase`, `fieldStates`): `hover`, `focus-visible`, `aria-invalid`;
  Radix `Select` оставляет доступным поиск, `NativeSelect` — браузерный picker.
- **InputGroup** — inline- и block-addon, кнопки и текст в общей рамке;
  addon располагается после контрола в DOM, чтобы сохранить порядок чтения.
- **Card** — `default | interactive | featured | media`, при наведении
  темнеет граница, а не поднимается карточка.
- **Badge / Alert** — статус тоном `bg-<status>/15` + `text-<status>`;
  иконка статуса — Solar linear, не эмодзи.
- **Empty / ErrorState / Skeleton** — состояния экрана: пусто, сломано, ждём.
- **Dialog / Sheet / Popover / Toast** — парящие слои на стекле, фокус на
  панель, закрытие — жестом, кнопкой и `Esc`.

## Do's and Don'ts

**Делайте**

- Цвет — только токеном (`bg-primary`, `text-muted-foreground`, `border-border`);
  оттенок — смешением (`color-mix(in oklab, …)`), а не новым hex.
- Кегль — только шагом шкалы (`text-micro` … `text-display`).
- Фокус — `focus-visible:ring-(length:--focus-ring-width)
  focus-visible:ring-(--focus-ring-color)` плюс `outline-none`.
- Анимацию — на токенах `--motion-*` / `--ease-brand*`, с `motion-reduce:`
  или `motion-safe:`.
- Глубину — светлотой поверхности и кромкой, а не тенью.
- Ошибку — `ErrorState` с тремя полями (что, почему, действие).

**Не делайте**

- Не зашивайте hex, `bg-black`/`bg-white` (кроме разрешённых случаев),
  сырые Tailwind-цвета и дефолтные кегли.
- Не ставьте тень, `hover:-translate-y`, `hover:scale` на карточку.
- Не используйте `transition-all` — только конкретные свойства.
- Не пишите «Get started», «Learn more», «Something went wrong», «Что-то пошло
  не так», «Начать бесплатно», «14 дней бесплатно».
- Не добавляйте `active:` (в том числе `group-active:` и `:active` в CSS):
  состояния элемента — `hover`, `focus-visible`, `disabled`/`selected`.
- Не добавляйте эмодзи-иконки и глифы вместо иконок Solar linear.
- Не используйте `mesh`-шейдер с пустыми точками — конфиг градиента только из
  генератора hazeglow.
