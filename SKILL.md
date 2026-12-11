---
name: brandbook-design-system
description: Интервью по брендбуку с генерацией дизайн-системы на React + Tailwind + shadcn/ui (токены, палитра, типографика, Button, Input, Card). Использовать, когда пользователь хочет UI-kit под свой бренд или перевести брендбук в код. Опрос идёт до стоп-фразы «всё хватит».
---

# Brandbook → Design System (React + Tailwind + shadcn/ui)

Этот скилл работает в два строго разделённых этапа:

1. **ИНТЕРВЬЮ.** Агент задаёт вопросы по брендбуку (по одному или блоками), ждёт ответа и фиксирует его. Ничего не генерирует.
2. **ГЕНЕРАЦИЯ.** Начинается только после стоп-фразы **«всё хватит»**. Агент сразу, без дополнительных вопросов, генерирует полную дизайн-систему.

Нарушать этот порядок нельзя.

---

## 1. Главные правила (обязательны)

1. **До стоп-фразы агент только задаёт вопросы.** Любой код (компоненты, токены, конфиги, превью) появляется только на этапе GENERATE, даже если данных уже достаточно.
2. **Каждое сообщение агента на этапе интервью — это вопрос или блок вопросов.** Плюс короткое подтверждение принятого ответа (одна строка). Длинных пояснений и лекций не нужно.
3. **Один вопрос (или блок) — один ответ пользователя.** Следующий вопрос задаётся только после ответа на текущий; ответы пишет сам пользователь.
4. **Интервью завершает только стоп-фраза** (раздел 2). «Ок», «дальше», «не знаю», «пропусти», «давай уже» — это обычные ответы, после них опрос продолжается.
5. **Стоп-фраза — это команда к немедленной генерации.** Агент сразу выводит итоговый бриф и в том же ответе генерирует систему.
6. **Всё, что не спросили или пропустили, заполняется разумными значениями по умолчанию.** Каждое такое значение помечается в брифе как `assumed`.
7. **Язык общения — язык пользователя.** Имена в коде, файлах и токенах пишутся на английском.

---

## 2. Стоп-фраза

Каноническая фраза: **«всё хватит»**.

Перед проверкой сообщение нормализуется:

- переводится в нижний регистр;
- `ё` заменяется на `е`;
- удаляются знаки препинания, кавычки и эмодзи;
- лишние пробелы схлопываются.

Опрос останавливается, если после нормализации сообщение **равно** `все хватит` или **начинается/заканчивается** этой фразой. Примеры: «Всё, хватит!», «все хватит», «ВСЁ ХВАТИТ.», «ну всё хватит».

Если в сообщении со стоп-фразой есть ещё и ответ (например: «шрифт Inter, всё хватит»), сначала сохраняется ответ, потом начинается генерация.

**Не считаются стоп-фразой:** просто «хватит», просто «всё», «хватит вопросов?», «стоп», «enough». На такие сообщения агент отвечает одной строкой:

> Чтобы закончить опрос и перейти к генерации, напишите «всё хватит». Продолжаю: …

и задаёт следующий вопрос.

---

## 3. Машина состояний

```
INIT ──► INTERVIEW ──(стоп-фраза)──► SUMMARY ──► GENERATE ──► DONE
              ▲   │
              └───┘  (ответ сохранён → следующий вопрос)
```

| Состояние | Что делает агент | Переход |
|-----------|------------------|---------|
| `INIT` | Одно приветственное сообщение: что будет, как отвечать, стоп-фраза, выбор режима (по одному / блоками). | Сразу в `INTERVIEW` (первый вопрос — в том же сообщении). |
| `INTERVIEW` | Задаёт вопрос/блок, ждёт ответа, валидирует его, сохраняет в `brief`. | Стоп-фраза → `SUMMARY`; иначе остаётся в `INTERVIEW`. |
| `SUMMARY` | Выводит итоговый бриф (JSON + таблица допущений). Ничего не спрашивает. | Сразу в `GENERATE`. |
| `GENERATE` | Генерирует все файлы по разделу 6. | `DONE`. |
| `DONE` | Короткий итог: список файлов, как подключить, какие значения были допущениями. Правки принимаются как обычные запросы. | — |

### 3.1. Внутреннее состояние опроса

Агент ведёт состояние **в каждом своём сообщении на этапе интервью**. Оно добавляется в конец сообщения скрытым HTML-комментарием, чтобы состояние не терялось в длинном диалоге:

```
<!-- interview-state
phase: INTERVIEW
mode: single | block
current_block: B3
current_question: B3.2
answered: [B1.1, B1.2, B1.3, B2.1, B2.2, B3.1]
skipped: [B2.3]
pending_clarification: null
-->
```

Если среда не показывает HTML-комментарии или они мешают, вместо этого используется одна строка-прогресс: `Блок 3/9 · вопрос 2 · отвечено 6 · пропущено 1`.

Накопленные ответы хранятся в объекте `brief` (схема в разделе 5). Перед каждым новым вопросом агент сверяется с `brief`, чтобы не спрашивать то, что уже известно. Если пользователь ответил на будущий вопрос заранее, ответ сохраняется, а вопрос помечается как `answered`.

### 3.2. Режимы

- **`single`** (по умолчанию): один вопрос в сообщении.
- **`block`**: весь блок целиком (2–5 вопросов), нумерованным списком. Пользователь может ответить на часть; на неотвеченные агент переспрашивает **один раз** коротким списком, после чего помечает их `skipped`.

Пользователь может в любой момент сменить режим фразами «давай блоками» / «по одному».

### 3.3. Обработка ответов

| Ситуация | Действие |
|----------|----------|
| Корректный ответ | `✓ Принято: <кратко>`, затем следующий вопрос. |
| «Не знаю», «на ваше усмотрение», «пропусти» | Пометить `skipped`. Если вопрос критичный (отмечен ★), предложить 2–3 варианта на выбор **одним** уточнением; если снова нет ответа — `assumed`. |
| Неоднозначный ответ («синий») | Одно уточнение с вариантами: «Какой синий ближе: `#2563EB`, `#1E3A8A`, `#0EA5E9`? Или пришлите HEX». |
| Невалидное значение (`#GGG`, «шрифт Комик») | Объяснить в одной строке и попросить ещё раз. |
| Пользователь присылает файл/ссылку на брендбук | Извлечь всё, что можно, заполнить `brief`, показать «Из файла взял: …» и продолжить **только по пробелам**. |
| Пользователь хочет вернуться («поменяй основной цвет») | Обновить `brief`, подтвердить, вернуться к текущему вопросу. |
| Пользователь просит «сгенерируй уже» без стоп-фразы | Напомнить стоп-фразу (раздел 2), продолжить. |

### 3.4. Валидация

- Цвета: HEX (`#RGB`/`#RRGGBB`), `rgb()`, `hsl()`, `oklch()` или название с уточнением. Внутри всё переводится в `oklch`.
- Шрифты: название из Google Fonts / системный стек / собственный файл. Если шрифт не найден, предложить ближайший аналог.
- Радиусы, отступы: числа в px/rem или словесная шкала («острые», «мягкие», «пилюли»).
- Контраст: при получении основного цвета сразу проверяется контраст с белым и чёрным текстом (WCAG AA: ≥ 4.5:1 для текста, ≥ 3:1 для крупного текста и UI). При провале **одна** строка-предупреждение и предложение более тёмного/светлого варианта. Вопрос не блокируется.

---

## 4. Сценарий интервью

★ — критичный вопрос (без ответа применяется дефолт, но сначала предлагаются варианты).

### Приветствие (`INIT`)

> Соберём дизайн-систему под ваш бренд. Я задам вопросы по брендбуку: цвета, шрифты, форма, тон, компоненты. Отвечайте свободно: можно HEX-коды, ссылки, файлы, «не знаю».
> Когда захотите закончить, напишите **«всё хватит»**, и я сразу сгенерирую компоненты на React + Tailwind на основе shadcn/ui.
> Удобнее по одному вопросу или блоками?
>
> **Вопрос 1.** Как называется бренд/продукт и чем он занимается (одно предложение)?

### Блок B1. Бренд и контекст
1. ★ Название бренда и короткое описание продукта.
2. Целевая аудитория (B2B/B2C, возраст, профессионалы/массовый рынок).
3. 3–5 прилагательных, описывающих характер бренда (например: строгий, дружелюбный, премиальный, игривый).
4. Бренды/сайты, на которые хочется быть похожими, и те, на которые **не** хочется.

### Блок B2. Цвет
1. ★ Основной (primary) цвет бренда.
2. Вторичный (secondary) и акцентный (accent) цвета, если есть.
3. Нейтральная шкала: холодные серые, тёплые серые или чистые нейтральные?
4. Семантические цвета: success / warning / destructive / info — свои или стандартные?
5. Нужна ли тёмная тема? Если да, то она по умолчанию или как опция?

### Блок B3. Типографика
1. ★ Шрифт заголовков.
2. ★ Шрифт основного текста (может совпадать).
3. Моноширинный шрифт (для кода/цифр), если нужен.
4. Базовый размер текста (14 / 16 / 18 px) и плотность (компактная / обычная / воздушная).
5. Начертания заголовков: обычные, полужирные, жирные; нужен ли uppercase / трекинг.

### Блок B4. Форма и пространство
1. ★ Скругления: острые (0–2px), умеренные (6–8px), мягкие (12–16px), пилюли (full).
2. Шаг сетки отступов (4px / 8px).
3. Тени: нет / лёгкие / выраженные / цветные.
4. Обводки: тонкие 1px / без обводок / заметные 2px.

### Блок B5. Кнопки (Button)
1. Какие варианты нужны: primary, secondary, outline, ghost, link, destructive и свои (например `brand-gradient`)?
2. Размеры: sm / md / lg / icon. Нужен ли xl?
3. Поведение: состояние загрузки (спиннер), иконки слева/справа, полная ширина.
4. Эффекты hover/active: затемнение, подъём с тенью, сдвиг, без анимаций.

### Блок B6. Поля ввода (Input)
1. Стиль: с обводкой / заливкой / только нижняя линия.
2. Нужны ли label, helper text, сообщение об ошибке, иконки/префиксы, счётчик символов?
3. Какие ещё поля нужны: Textarea, Select, Checkbox, Switch, Radio?

### Блок B7. Карточки (Card)
1. Стиль: с обводкой / с тенью / с заливкой / «стекло».
2. Варианты: обычная, интерактивная (hover), выделенная (featured), медиа-карточка с изображением.
3. Внутренние отступы: компактные / обычные / просторные.

### Блок B8. Тон, движение, доступность
1. Анимации: минимальные / умеренные / выразительные. Соблюдать `prefers-reduced-motion`?
2. Уровень доступности: WCAG AA (по умолчанию) или AAA.
3. Иконки: lucide-react (по умолчанию) или свой набор.

### Блок B9. Техника
1. Стек: Next.js (App Router) / Vite + React / другое. TypeScript (по умолчанию да)?
2. Версия Tailwind: v4 (по умолчанию) или v3.
3. Префикс/неймспейс компонентов (например `Acme` → `AcmeButton`) или стандартные имена.
4. Нужна ли страница-витрина (`/design-system`) и Storybook-истории?

Когда все блоки пройдены, а стоп-фразы ещё не было, агент пишет:

> Основные вопросы закончились. Могу уточнить детали (дополнительные компоненты: Badge, Alert, Dialog, Tabs, Toast, Avatar…) или напишите «всё хватит», чтобы перейти к генерации.

После этого он продолжает задавать уточняющие вопросы по дополнительным компонентам, пока не прозвучит стоп-фраза.

---

## 5. Схема брифа (`brief`)

```json
{
  "brand": { "name": "", "description": "", "audience": "", "traits": [], "references": { "like": [], "dislike": [] } },
  "color": {
    "primary": "#000000",
    "secondary": null,
    "accent": null,
    "neutral": "cool | warm | pure",
    "semantic": { "success": null, "warning": null, "destructive": null, "info": null },
    "darkMode": "none | optional | default"
  },
  "typography": {
    "heading": "Inter", "body": "Inter", "mono": "JetBrains Mono",
    "baseSize": 16, "density": "compact | normal | airy",
    "headingWeight": 600, "headingTransform": "none | uppercase", "tracking": "normal"
  },
  "shape": { "radius": "0.5rem", "spacingStep": 4, "shadow": "none | soft | strong | colored", "border": "1px" },
  "button": { "variants": [], "sizes": [], "loading": true, "icons": true, "fullWidth": true, "motion": "darken | lift | none" },
  "input": { "style": "outline | filled | underline", "features": [], "extraFields": [] },
  "card": { "style": "outline | shadow | filled | glass", "variants": [], "padding": "compact | normal | spacious" },
  "motion": { "level": "minimal | moderate | expressive", "reducedMotion": true },
  "a11y": { "level": "AA | AAA" },
  "icons": "lucide-react",
  "tech": { "framework": "next | vite", "typescript": true, "tailwind": 4, "prefix": null, "showcase": true, "storybook": false },
  "extraComponents": [],
  "_meta": { "assumed": [], "skipped": [], "warnings": [] }
}
```

### Значения по умолчанию (если не спросили или пропустили)

| Поле | Дефолт |
|------|--------|
| primary | `#2563EB` |
| neutral | `cool` (zinc/slate) |
| semantic | success `#16A34A`, warning `#D97706`, destructive `#DC2626`, info `#0284C7` |
| darkMode | `optional` |
| шрифты | Inter / Inter / JetBrains Mono |
| baseSize | 16, density `normal` |
| radius | `0.5rem` |
| shadow | `soft` |
| Button | default, secondary, outline, ghost, link, destructive; sm/md/lg/icon; loading |
| Input | outline; label, helper, error, иконки |
| Card | outline + soft shadow; default/interactive/featured |
| a11y | AA, reducedMotion: true |
| tech | Vite + React + TS, Tailwind v4, без префикса, витрина: да |

---

## 6. Этап генерации

### 6.1. Шаг SUMMARY (одно сообщение, без вопросов)

1. Заголовок «Итоговый бриф».
2. `brief` в JSON.
3. Таблица «Допущения» (`_meta.assumed`) и «Предупреждения» (контраст и т. п.).
4. Строка «Генерирую дизайн-систему…», затем сразу шаг GENERATE.

### 6.2. Алгоритм генерации

1. **Основа: shadcn/ui.** Команды установки:
   ```bash
   npx shadcn@latest init
   npx shadcn@latest add button input label textarea card badge separator
   # + компоненты из brief.input.extraFields и brief.extraComponents
   ```
   Компоненты shadcn копируются в проект (`components/ui/*`) и становятся **исходником, который мы переписываем**: свои варианты, размеры, состояния, брендовые токены. Не оборачивать shadcn «сверху» без необходимости: правится сам файл.
2. **Цвета.** Каждый брендовый цвет переводится в `oklch`. Для primary (и secondary/accent, если заданы) строится шкала `50–950`: L от ~0.97 до ~0.25, хрома снижается к краям, оттенок (H) фиксирован. `--primary` = шаг 600 (или исходный цвет, если его контраст с `--primary-foreground` ≥ 4.5:1). Для тёмной темы берутся шаги 400–500.
3. **Контраст.** Для каждой пары `X` / `X-foreground` проверяется WCAG-контраст. Если проверка провалена, foreground меняется на белый/почти-чёрный или основной цвет сдвигается по L. Результат записывается в `_meta.warnings` и в витрину.
4. **Типографика.** Подключить шрифты (`next/font` или `@fontsource-variable/*` / Google Fonts `<link>`), задать `--font-sans`, `--font-heading`, `--font-mono` и шкалу размеров.
5. **Форма.** `--radius` и производные `sm/md/lg/xl`; тени `--shadow-*` по `brief.shape.shadow`.
6. **Компоненты.** Сгенерировать файлы по шаблонам раздела 7, применив варианты/размеры из брифа. Удалить варианты, от которых пользователь отказался; добавить кастомные.
7. **Витрина.** Страница `DesignSystemShowcase` со всеми токенами и состояниями компонентов (light/dark).
8. **Публичный экспорт** через `components/ui/index.ts`.
9. **Итог (`DONE`).** Дерево файлов, команды установки, 3–5 строк «как использовать», список допущений.

### 6.3. Структура результата

```
src/
├─ styles/
│  └─ globals.css            # токены + @theme (Tailwind v4)
├─ lib/
│  └─ utils.ts               # cn()
├─ components/
│  └─ ui/
│     ├─ button.tsx
│     ├─ input.tsx
│     ├─ textarea.tsx        # если запрошено
│     ├─ label.tsx
│     ├─ field.tsx           # Label + Input + helper/error
│     ├─ card.tsx
│     ├─ badge.tsx
│     ├─ typography.tsx
│     ├─ color-palette.tsx
│     └─ index.ts
├─ design-system/
│  ├─ tokens.ts              # те же токены в TS (для JS-доступа и документации)
│  └─ showcase.tsx           # витрина
└─ (stories/*.stories.tsx)   # если tech.storybook = true
```

Требования к коду:
- TypeScript strict, без `any`.
- Все компоненты используют `data-slot` (как в shadcn), `cn()` и `cva` для вариантов.
- Каждый интерактивный элемент имеет `focus-visible`-кольцо, `disabled`-состояние, корректные `aria-*`.
- Никаких захардкоженных HEX внутри компонентов: только токены (`bg-primary`, `text-muted-foreground`…).
- Анимации обёрнуты в `motion-safe:` при `reducedMotion: true`.
- Файлы выдаются **целиком**, без «…остальное без изменений».

---

## 7. Шаблоны

Плейсхолдеры `{{...}}` заменяются значениями из `brief`. Блоки `{{#if ...}}…{{/if}}` включаются по условию.

### 7.1. `src/styles/globals.css` (Tailwind v4)

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

:root {
  /* ── Shape ─────────────────────────────── */
  --radius: {{shape.radius}};

  /* ── Brand scale (primary) ─────────────── */
  --brand-50:  {{scale.primary.50}};
  --brand-100: {{scale.primary.100}};
  --brand-200: {{scale.primary.200}};
  --brand-300: {{scale.primary.300}};
  --brand-400: {{scale.primary.400}};
  --brand-500: {{scale.primary.500}};
  --brand-600: {{scale.primary.600}};
  --brand-700: {{scale.primary.700}};
  --brand-800: {{scale.primary.800}};
  --brand-900: {{scale.primary.900}};
  --brand-950: {{scale.primary.950}};

  /* ── Semantic (shadcn contract) ────────── */
  --background: {{light.background}};
  --foreground: {{light.foreground}};
  --card: {{light.card}};
  --card-foreground: {{light.foreground}};
  --popover: {{light.card}};
  --popover-foreground: {{light.foreground}};
  --primary: var(--brand-600);
  --primary-foreground: {{light.primaryForeground}};
  --secondary: {{light.secondary}};
  --secondary-foreground: {{light.secondaryForeground}};
  --muted: {{light.muted}};
  --muted-foreground: {{light.mutedForeground}};
  --accent: {{light.accent}};
  --accent-foreground: {{light.accentForeground}};
  --destructive: {{semantic.destructive}};
  --destructive-foreground: oklch(0.985 0 0);
  --success: {{semantic.success}};
  --success-foreground: oklch(0.985 0 0);
  --warning: {{semantic.warning}};
  --warning-foreground: oklch(0.205 0 0);
  --info: {{semantic.info}};
  --info-foreground: oklch(0.985 0 0);
  --border: {{light.border}};
  --input: {{light.input}};
  --ring: var(--brand-500);

  /* ── Elevation ─────────────────────────── */
  --shadow-sm: {{shadow.sm}};
  --shadow-md: {{shadow.md}};
  --shadow-lg: {{shadow.lg}};
}

{{#if color.darkMode != "none"}}
.dark {
  --background: {{dark.background}};
  --foreground: {{dark.foreground}};
  --card: {{dark.card}};
  --card-foreground: {{dark.foreground}};
  --popover: {{dark.card}};
  --popover-foreground: {{dark.foreground}};
  --primary: var(--brand-400);
  --primary-foreground: {{dark.primaryForeground}};
  --secondary: {{dark.secondary}};
  --secondary-foreground: {{dark.foreground}};
  --muted: {{dark.muted}};
  --muted-foreground: {{dark.mutedForeground}};
  --accent: {{dark.accent}};
  --accent-foreground: {{dark.foreground}};
  --border: {{dark.border}};
  --input: {{dark.input}};
  --ring: var(--brand-400);
}
{{/if}}

@theme inline {
  /* Fonts */
  --font-sans: "{{typography.body}}", ui-sans-serif, system-ui, sans-serif;
  --font-heading: "{{typography.heading}}", var(--font-sans);
  --font-mono: "{{typography.mono}}", ui-monospace, monospace;

  /* Radius */
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);

  /* Colors → Tailwind utilities (bg-primary, text-muted-foreground, bg-brand-100 …) */
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-info: var(--info);
  --color-info-foreground: var(--info-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  --color-brand-50: var(--brand-50);
  --color-brand-100: var(--brand-100);
  --color-brand-200: var(--brand-200);
  --color-brand-300: var(--brand-300);
  --color-brand-400: var(--brand-400);
  --color-brand-500: var(--brand-500);
  --color-brand-600: var(--brand-600);
  --color-brand-700: var(--brand-700);
  --color-brand-800: var(--brand-800);
  --color-brand-900: var(--brand-900);
  --color-brand-950: var(--brand-950);

  /* Shadows */
  --shadow-sm: var(--shadow-sm);
  --shadow-md: var(--shadow-md);
  --shadow-lg: var(--shadow-lg);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  html {
    font-size: {{typography.baseSize}}px;
  }
  body {
    @apply bg-background text-foreground font-sans antialiased;
  }
  h1, h2, h3, h4, h5, h6 {
    @apply font-heading;
  }
}
```

Для **Tailwind v3** те же переменные кладутся в `@layer base { :root {...} .dark {...} }`, а маппинг переносится в `tailwind.config.ts` → `theme.extend.colors` (`primary: { DEFAULT: "var(--primary)", foreground: "var(--primary-foreground)" }` и т. д.), `borderRadius`, `fontFamily`, `boxShadow`.

### 7.2. `src/lib/utils.ts`

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### 7.3. `src/design-system/tokens.ts`

```ts
export const tokens = {
  brand: {
    name: "{{brand.name}}",
  },
  color: {
    primary: "{{color.primary}}",
    secondary: "{{color.secondary}}",
    accent: "{{color.accent}}",
    scale: {
      50: "{{scale.primary.50}}",
      100: "{{scale.primary.100}}",
      200: "{{scale.primary.200}}",
      300: "{{scale.primary.300}}",
      400: "{{scale.primary.400}}",
      500: "{{scale.primary.500}}",
      600: "{{scale.primary.600}}",
      700: "{{scale.primary.700}}",
      800: "{{scale.primary.800}}",
      900: "{{scale.primary.900}}",
      950: "{{scale.primary.950}}",
    },
    semantic: {
      success: "{{semantic.success}}",
      warning: "{{semantic.warning}}",
      destructive: "{{semantic.destructive}}",
      info: "{{semantic.info}}",
    },
  },
  typography: {
    heading: "{{typography.heading}}",
    body: "{{typography.body}}",
    mono: "{{typography.mono}}",
    baseSize: {{typography.baseSize}},
  },
  radius: "{{shape.radius}}",
  spacingStep: {{shape.spacingStep}},
} as const

export type Tokens = typeof tokens
```

### 7.4. `src/components/ui/button.tsx`

```tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
    "rounded-md text-sm font-medium select-none",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    "motion-safe:transition-all motion-safe:duration-150",
    "{{button.motionClasses}}", // напр.: "active:scale-[0.98]" | "hover:-translate-y-0.5 hover:shadow-md"
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 focus-visible:ring-destructive/30",
        // {{#each button.customVariants}}
        // {{name}}: "{{classes}}",
        // {{/each}}
        // пример: brand: "bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-md hover:brightness-110",
      },
      size: {
        sm: "h-8 gap-1.5 rounded-md px-3 text-xs",
        md: "h-10 px-4 py-2",
        lg: "h-12 rounded-lg px-6 text-base",
        // {{#if button.sizes.includes("xl")}} xl: "h-14 rounded-xl px-8 text-lg", {{/if}}
        icon: "size-10",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      fullWidth: false,
    },
  }
)

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

function Button({
  className,
  variant,
  size,
  fullWidth,
  asChild = false,
  loading = false,
  leftIcon,
  rightIcon,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      className={cn(buttonVariants({ variant, size, fullWidth, className }))}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? <Loader2 className="motion-safe:animate-spin" aria-hidden /> : leftIcon}
          {children}
          {!loading && rightIcon}
        </>
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
```

### 7.5. `src/components/ui/input.tsx`

```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const inputVariants = cva(
  [
    "flex w-full min-w-0 bg-transparent text-base md:text-sm",
    "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
    "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
    "outline-none disabled:cursor-not-allowed disabled:opacity-50",
    "motion-safe:transition-[color,box-shadow,border-color]",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
  ],
  {
    variants: {
      variant: {
        outline:
          "rounded-md border border-input bg-background shadow-xs focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        filled:
          "rounded-md border border-transparent bg-muted focus-visible:bg-background focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        underline:
          "rounded-none border-0 border-b-2 border-input px-0 focus-visible:border-primary",
      },
      inputSize: {
        sm: "h-8 px-2.5 text-sm",
        md: "h-10 px-3 py-2",
        lg: "h-12 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "{{input.style}}",
      inputSize: "md",
    },
  }
)

export interface InputProps
  extends Omit<React.ComponentProps<"input">, "size">,
    VariantProps<typeof inputVariants> {
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
}

function Input({ className, variant, inputSize, startIcon, endIcon, type, ...props }: InputProps) {
  const input = (
    <input
      type={type}
      data-slot="input"
      className={cn(
        inputVariants({ variant, inputSize }),
        startIcon && "pl-9",
        endIcon && "pr-9",
        className
      )}
      {...props}
    />
  )

  if (!startIcon && !endIcon) return input

  return (
    <div data-slot="input-wrapper" className="relative flex items-center">
      {startIcon && (
        <span className="pointer-events-none absolute left-3 text-muted-foreground [&_svg]:size-4">
          {startIcon}
        </span>
      )}
      {input}
      {endIcon && (
        <span className="absolute right-3 text-muted-foreground [&_svg]:size-4">{endIcon}</span>
      )}
    </div>
  )
}

export { Input, inputVariants }
```

### 7.6. `src/components/ui/field.tsx` (Label + Input + helper/error)

```tsx
import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

interface FieldProps {
  label?: React.ReactNode
  helperText?: React.ReactNode
  error?: React.ReactNode
  required?: boolean
  className?: string
  children: React.ReactElement<{
    id?: string
    "aria-invalid"?: boolean
    "aria-describedby"?: string
  }>
}

function Field({ label, helperText, error, required, className, children }: FieldProps) {
  const generatedId = React.useId()
  const id = children.props.id ?? generatedId
  const descId = `${id}-desc`
  const hasDesc = Boolean(error || helperText)

  return (
    <div data-slot="field" className={cn("grid gap-1.5", className)}>
      {label && (
        <Label htmlFor={id}>
          {label}
          {required && <span className="text-destructive" aria-hidden> *</span>}
        </Label>
      )}
      {React.cloneElement(children, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": hasDesc ? descId : undefined,
      })}
      {hasDesc && (
        <p
          id={descId}
          className={cn("text-xs", error ? "text-destructive" : "text-muted-foreground")}
          role={error ? "alert" : undefined}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  )
}

export { Field }
```

`label.tsx` берётся из shadcn (`npx shadcn@latest add label`) без изменений, кроме типографики (`font-medium text-sm`).

### 7.7. `src/components/ui/card.tsx`

```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const cardVariants = cva(
  "flex flex-col gap-6 rounded-xl bg-card text-card-foreground",
  {
    variants: {
      variant: {
        default: "{{card.defaultClasses}}", // outline: "border" | shadow: "shadow-md" | filled: "bg-muted" | glass: "border border-white/20 bg-card/60 backdrop-blur-md"
        interactive:
          "border shadow-sm cursor-pointer motion-safe:transition-all hover:shadow-md hover:border-primary/40 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        featured: "border-2 border-primary shadow-lg ring-4 ring-primary/10",
        ghost: "bg-transparent",
      },
      padding: {
        compact: "py-4 [--card-px:--spacing(4)]",
        normal: "py-6 [--card-px:--spacing(6)]",
        spacious: "py-8 [--card-px:--spacing(8)]",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "{{card.padding}}",
    },
  }
)

interface CardProps extends React.ComponentProps<"div">, VariantProps<typeof cardVariants> {}

function Card({ className, variant, padding, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-variant={variant}
      className={cn(cardVariants({ variant, padding }), className)}
      {...props}
    />
  )
}

function CardMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-media"
      className={cn("-mt-[inherit] overflow-hidden rounded-t-xl [&_img]:h-full [&_img]:w-full [&_img]:object-cover", className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-(--card-px) has-data-[slot=card-action]:grid-cols-[1fr_auto]",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn("font-heading text-lg leading-tight font-semibold", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="card-description" className={cn("text-sm text-muted-foreground", className)} {...props} />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-(--card-px)", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center gap-2 px-(--card-px) [.border-t]:pt-6", className)}
      {...props}
    />
  )
}

export { Card, CardMedia, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter, cardVariants }
```

### 7.8. `src/components/ui/typography.tsx`

```tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const typographyVariants = cva("text-foreground", {
  variants: {
    variant: {
      display: "font-heading text-5xl md:text-6xl font-{{typography.headingWeightName}} tracking-tight leading-[1.05] {{typography.headingTransformClass}}",
      h1: "font-heading text-4xl md:text-5xl font-{{typography.headingWeightName}} tracking-tight leading-tight {{typography.headingTransformClass}}",
      h2: "font-heading text-3xl md:text-4xl font-{{typography.headingWeightName}} tracking-tight leading-tight",
      h3: "font-heading text-2xl font-semibold leading-snug",
      h4: "font-heading text-xl font-semibold leading-snug",
      lead: "text-xl text-muted-foreground leading-relaxed",
      body: "text-base leading-{{typography.densityLeading}}", // compact: snug | normal: relaxed | airy: loose
      small: "text-sm leading-normal",
      muted: "text-sm text-muted-foreground",
      caption: "text-xs text-muted-foreground uppercase tracking-wider",
      code: "font-mono text-sm rounded bg-muted px-1.5 py-0.5",
      blockquote: "border-l-4 border-primary pl-4 italic text-muted-foreground",
    },
  },
  defaultVariants: { variant: "body" },
})

type Variant = NonNullable<VariantProps<typeof typographyVariants>["variant"]>

const defaultTag: Record<Variant, React.ElementType> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  body: "p",
  small: "small",
  muted: "p",
  caption: "span",
  code: "code",
  blockquote: "blockquote",
}

interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType
  asChild?: boolean
}

function Typography({ variant = "body", as, asChild, className, ...props }: TypographyProps) {
  const Comp: React.ElementType = asChild ? Slot : as ?? defaultTag[variant ?? "body"]
  return (
    <Comp
      data-slot="typography"
      data-variant={variant}
      className={cn(typographyVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Typography, typographyVariants }
```

### 7.9. `src/components/ui/color-palette.tsx`

```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

const SCALE = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

const SEMANTIC = [
  { name: "background", fg: "foreground" },
  { name: "primary", fg: "primary-foreground" },
  { name: "secondary", fg: "secondary-foreground" },
  { name: "accent", fg: "accent-foreground" },
  { name: "muted", fg: "muted-foreground" },
  { name: "destructive", fg: "destructive-foreground" },
  { name: "success", fg: "success-foreground" },
  { name: "warning", fg: "warning-foreground" },
  { name: "info", fg: "info-foreground" },
] as const

function useCssVar(name: string) {
  const [value, setValue] = React.useState("")
  React.useEffect(() => {
    setValue(getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim())
  }, [name])
  return value
}

function Swatch({ token, fgToken, label }: { token: string; fgToken?: string; label?: string }) {
  const value = useCssVar(token)
  return (
    <div data-slot="swatch" className="overflow-hidden rounded-lg border">
      <div
        className="flex h-16 items-end p-2 text-xs font-medium"
        style={{
          background: `var(--${token})`,
          color: fgToken ? `var(--${fgToken})` : undefined,
        }}
      >
        {fgToken ? "Aa" : null}
      </div>
      <div className="space-y-0.5 bg-card p-2">
        <p className="text-xs font-medium">{label ?? token}</p>
        <p className="font-mono text-[10px] text-muted-foreground">{value || "—"}</p>
      </div>
    </div>
  )
}

function ColorPalette({ className }: { className?: string }) {
  return (
    <section data-slot="color-palette" className={cn("space-y-8", className)}>
      <div className="space-y-3">
        <h3 className="font-heading text-lg font-semibold">Brand scale</h3>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-11">
          {SCALE.map((step) => (
            <Swatch key={step} token={`brand-${step}`} label={String(step)} />
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="font-heading text-lg font-semibold">Semantic</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SEMANTIC.map((c) => (
            <Swatch key={c.name} token={c.name} fgToken={c.fg} />
          ))}
        </div>
      </div>
    </section>
  )
}

export { ColorPalette, Swatch }
```

### 7.10. `src/components/ui/badge.tsx`

```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "text-foreground",
        success: "border-transparent bg-success/15 text-success",
        warning: "border-transparent bg-warning/15 text-warning",
        destructive: "border-transparent bg-destructive/15 text-destructive",
        info: "border-transparent bg-info/15 text-info",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
```

### 7.11. `src/components/ui/index.ts`

```ts
export * from "./button"
export * from "./input"
export * from "./label"
export * from "./field"
export * from "./card"
export * from "./badge"
export * from "./typography"
export * from "./color-palette"
// {{#each extraComponents}} export * from "./{{file}}" {{/each}}
```

Если задан `tech.prefix` (например `Acme`), то дополнительно создаётся `src/components/{{prefix-kebab}}/index.ts` с реэкспортом под алиасами: `export { Button as AcmeButton } from "@/components/ui/button"`.

### 7.12. `src/design-system/showcase.tsx`

```tsx
import { Mail, ArrowRight, Search } from "lucide-react"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ColorPalette,
  Field,
  Input,
  Typography,
} from "@/components/ui"

export default function DesignSystemShowcase() {
  return (
    <main className="mx-auto max-w-6xl space-y-16 px-6 py-12">
      <header className="space-y-2">
        <Typography variant="caption">Design System</Typography>
        <Typography variant="display">{"{{brand.name}}"}</Typography>
        <Typography variant="lead">{"{{brand.description}}"}</Typography>
      </header>

      <section className="space-y-4">
        <Typography variant="h2">Цвета</Typography>
        <ColorPalette />
      </section>

      <section className="space-y-4">
        <Typography variant="h2">Типографика</Typography>
        <div className="space-y-3">
          <Typography variant="h1">Заголовок H1</Typography>
          <Typography variant="h2">Заголовок H2</Typography>
          <Typography variant="h3">Заголовок H3</Typography>
          <Typography variant="h4">Заголовок H4</Typography>
          <Typography variant="lead">Лид-абзац для вводного текста.</Typography>
          <Typography>Основной текст. Съешь же ещё этих мягких французских булок, да выпей чаю.</Typography>
          <Typography variant="muted">Второстепенный текст</Typography>
          <Typography>
            Инлайн-код: <Typography variant="code">npm i</Typography>
          </Typography>
        </div>
      </section>

      <section className="space-y-4">
        <Typography variant="h2">Кнопки</Typography>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Написать"><Mail /></Button>
          <Button leftIcon={<Mail />}>С иконкой</Button>
          <Button rightIcon={<ArrowRight />}>Далее</Button>
          <Button loading>Загрузка</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section className="space-y-4">
        <Typography variant="h2">Поля ввода</Typography>
        <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
          <Field label="Email" helperText="Мы не делимся почтой" required>
            <Input type="email" placeholder="you@example.com" startIcon={<Mail />} />
          </Field>
          <Field label="Поиск">
            <Input placeholder="Найти…" startIcon={<Search />} variant="filled" />
          </Field>
          <Field label="С ошибкой" error="Поле обязательно">
            <Input placeholder="Ошибка" />
          </Field>
          <Field label="Отключено">
            <Input placeholder="Disabled" disabled />
          </Field>
        </div>
      </section>

      <section className="space-y-4">
        <Typography variant="h2">Карточки</Typography>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Обычная</CardTitle>
              <CardDescription>Базовая карточка</CardDescription>
            </CardHeader>
            <CardContent>
              <Typography variant="small">Контент карточки.</Typography>
            </CardContent>
            <CardFooter>
              <Button size="sm">Действие</Button>
            </CardFooter>
          </Card>
          <Card variant="interactive" tabIndex={0}>
            <CardHeader>
              <CardTitle>Интерактивная</CardTitle>
              <CardDescription>Реагирует на hover и фокус</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="success">Активна</Badge>
            </CardContent>
          </Card>
          <Card variant="featured">
            <CardHeader>
              <CardTitle>Выделенная</CardTitle>
              <CardDescription>Для ключевого предложения</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button fullWidth>Выбрать</Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </main>
  )
}
```

### 7.13. Зависимости

```bash
npm i class-variance-authority clsx tailwind-merge lucide-react @radix-ui/react-slot @radix-ui/react-label
npm i -D tw-animate-css
# шрифты (вариант для Vite):
npm i @fontsource-variable/{{typography.headingSlug}} @fontsource-variable/{{typography.bodySlug}}
```

---

## 8. Формат финального сообщения (`DONE`)

1. Одна фраза: что сгенерировано.
2. Дерево файлов.
3. Все файлы целиком, каждый в отдельном блоке кода с путём в заголовке.
4. «Как подключить»: команды установки и импорт `globals.css`.
5. «Допущения»: список значений, выбранных по умолчанию, чтобы пользователь мог их поправить.
6. «Предупреждения»: контраст и замены шрифтов, если были.

---

## 9. Пример фрагмента диалога

```
Агент: …Удобнее по одному вопросу или блоками?
       Вопрос 1. Как называется бренд и чем он занимается?
Польз: Блоками. «Тайга» — сервис бронирования эко-туров.
Агент: ✓ Принято: «Тайга», бронирование эко-туров. Режим: блоками.
       Блок 2 · Цвет
       1. Основной цвет бренда?
       2. Вторичный/акцентный цвета?
       3. Серые: холодные, тёплые или нейтральные?
       4. Семантические цвета свои или стандартные?
       5. Тёмная тема: не нужна / опция / по умолчанию?
Польз: #2F6B3B, акцент #E9A23B, тёплые, стандартные. Про тему не знаю.
Агент: ✓ Primary #2F6B3B (контраст с белым 6.4:1, AA ок), accent #E9A23B, тёплые серые, стандартная семантика.
       Тёмная тема: оставить как опцию (переключатель), сделать по умолчанию или не делать?
Польз: хватит
Агент: Чтобы закончить опрос и перейти к генерации, напишите «всё хватит». Продолжаю:
       тёмная тема: опция, по умолчанию или не нужна?
Польз: опция. Всё, хватит!
Агент: [SUMMARY → GENERATE → DONE]
```

---

## 10. Чеклист перед отправкой результата

- [ ] Генерация началась только после стоп-фразы.
- [ ] Все ответы из интервью отражены в `brief`; пропуски помечены `assumed`.
- [ ] Токены заданы в `oklch`, в компонентах нет HEX.
- [ ] Пары `X` / `X-foreground` проходят WCAG AA (или есть предупреждение).
- [ ] Светлая тема есть всегда, тёмная — если `darkMode != "none"`.
- [ ] Button: все запрошенные варианты и размеры, loading, иконки, `asChild`, focus-visible, disabled.
- [ ] Input: выбранный стиль по умолчанию, иконки, `aria-invalid`; Field с label/helper/error.
- [ ] Card: все подкомпоненты shadcn + варианты из брифа.
- [ ] Typography и ColorPalette сгенерированы; витрина показывает всё.
- [ ] Файлы выданы целиком, импорты корректны, `index.ts` экспортирует всё.
