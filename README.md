<div align="center">

<img src="site/assets/logo-original.svg" alt="Trikern" width="112" height="112" />

# Trikern

**Дизайн-система из брендбука: интервью → токены и компоненты на React + Tailwind**

[![Компоненты](https://img.shields.io/badge/компонентов-31-1957FB?style=flat-square)](packages/ui)
[![Экспорты](https://img.shields.io/badge/экспортов-126-1957FB?style=flat-square)](packages/ui/src/index.ts)
[![Тесты](https://img.shields.io/badge/тесты-63%2F63-4ADE80?style=flat-square)](packages/brandbook/tests/run.js)
[![Лицензия](https://img.shields.io/badge/лицензия-MIT-8EADFF?style=flat-square)](LICENSE)

[**Витрина компонентов**](https://ilya-lavrov68.github.io/Trikern-Components-Library/) ·
[Пакет](packages/ui) ·
[Генератор](#генератор-trikern-brandbook) ·
[Для агентов](AGENTS.md)

</div>

---

<div align="center">
  <img src="site/assets/logo-white.svg" alt="" width="20" height="20" />
</div>

## Монорепозиторий

| Пакет | Что это | Кому |
|---|---|---|
| <img src="site/assets/favicon.svg" width="20" align="top" /> **[`@trikern/ui`](packages/ui)** | Библиотека дизайн-системы: компоненты, токены, логотип, WebGL2-шейдер. Обычный исходник — правится руками | приложениям Trikern |
| [`@trikern/ui-demo`](packages/ui-demo) | Витрина → GitHub Pages | тем, кто смотрит, как это выглядит |
| **[`trikern-brandbook`](packages/brandbook)** | Генератор: интервью по брендбуку → токены и компоненты в ваш проект. Отдельный инструмент | своим брендбукам и новым библиотекам |

```
packages/
  ui/          библиотека — независимая, живёт своей жизнью
  ui-demo/     витрина
  brandbook/   генератор: свой CLI, шаблоны, бриф, тесты
```

**Библиотека и генератор развязаны.** `packages/ui/src` — это исходник, а не
сгенерированный каталог: правки компонентов не затираются сборкой. Генератор
умеет **синхронизировать** свои шаблоны в библиотеку (`npm run sync`), но это
явное действие, а не побочный эффект `build`. Расхождение показывает
`npm run sync:check`.

Так новую библиотеку под другой бренд можно поднять, не трогая эту: генератор
запускается в отдельный проект или пакет и приносит свои токены и компоненты.

---

## @trikern/ui

<table>
<tr>
<td width="50%" valign="top">

### Установка

```bash
# в npm пакета пока нет — тарболлом
npm i ./packages/ui/trikern-ui-0.1.0.tgz
```

```tsx
import "@trikern/ui/styles.css";
import { Button, Card, BrandMark } from "@trikern/ui";
```

</td>
<td width="50%" valign="top">

### Что внутри

- **126 экспортов**, 31 компонент
- **ESM + CJS** со своими типами
- **`dist/styles.css`** — токены и утилиты
- **Radix UI** под капотом: доступность из коробки
- **0 зависимостей** от Tailwind v3

</td>
</tr>
</table>

### CSS — три строки, порядок важен

```css
@import "tailwindcss";        /* всегда первым */
@import "tw-animate-css";     /* анимации оверлеев */
@import "@trikern/ui/styles.css";
```

`styles.css` сам подключает `@source "./esm/**/*.js"` — Tailwind v4 не
сканирует `node_modules`, и без этого классы вариантов (`bg-primary`, `h-10`)
не попали бы в CSS.

### Бренд

| Токен | Значение | Где |
|---|---|---|
| BrandAccent | `#1957FB` | `bg-primary` |
| ActiveBrandAccent | `#487AFF` | `bg-accent-active` |
| Шейдер | тень `#071A66` → `#1957FB` → блик `#A0BCFF` | `BrandShader` |
| success / warning / destructive / info | `#4ADE80` / `#FBBF24` / `#F87171` / `#8EADFF` | `bg-success` … |
| Радиусы | 4 / 8 / 12 / 20 / 9999 px | micro · control · item · panel · pill |

Акцент зафиксирован: `--primary` — ровно `#1957FB`, не шаг шкалы.

### Типографика — три семейства, четыре роли

| Роль | Переменная | Семейство | Где |
|---|---|---|---|
| Display | `--font-display` | **Sora** | витринные заголовки, hero, крупные титулы |
| Heading | `--font-heading` | **Sora** | заголовки секций |
| UI | `--font-ui` | **Geist** | кнопки, меню, бейджи, подписи полей |
| Text | `--font-sans` | **Inter** | параграфы, описания, документация |
| Mono | `--font-mono` | **Geist Mono** | код, числа, идентификаторы |

Роли — отдельные переменные: семейство можно поменять в одной, не трогая
остальные. Утилиты Tailwind — `font-display`, `font-heading`, `font-ui`,
`font-sans`, `font-mono`.

Дисплейный шрифт и шрифт текста — разные вещи: Sora на 64px держит характер,
а тот же кегль в кнопке на 15px читался бы тяжело, поэтому интерфейс — Geist.
В бренде с одним семейством роли просто схлопываются в один стек.

**Подключение шрифтов — забота приложения**, не пакета: библиотека объявляет
только стеки, чтобы не тащить ~700 КБ вариативных шрифтов тем, у кого они
уже есть.

```bash
npm i @fontsource-variable/{inter,sora,geist,geist-mono}
```

```css
@import "@fontsource-variable/inter";
@import "@fontsource-variable/sora";
@import "@fontsource-variable/geist";
@import "@fontsource-variable/geist-mono";
@import "@trikern/ui/styles.css";
```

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

Каждый компонент — на [витрине](https://ilya-lavrov68.github.io/Trikern-Components-Library/) с живым примером и кодом.

---

## Разработка

```bash
npm run build        # packages/ui: tsc (esm + cjs) + dist/styles.css
npm test             # тесты генератора: 63
npm run demo         # витрина на :5173
npm run typecheck    # ui + ui-demo

npm run sync         # генератор → packages/ui/src (явное действие)
npm run sync:check   # показать расхождения шаблонов и библиотеки
```

Сборка пакета детерминирована: файлы побайтово идентичны между прогонами.

| Проверка | Результат |
|---|---|
| `publint` | All good |
| `@arethetypeswrong` | зелёный в node10 / node16 (CJS и ESM) / bundler |
| Тесты репозитория | 60/60 |
| SSR-рендер | 8/8 |
| Витрина, страницы | 9/9 |

---

## Генератор `trikern-brandbook`

Живёт отдельно — [`packages/brandbook`](packages/brandbook). Брендовая
дизайн-система из брендбука: интервью → токены и компоненты. Работает как CLI
и как скилл для агента ([`SKILL.md`](packages/brandbook/SKILL.md)).

**Это инструмент, а не часть библиотеки.** Он задумывался одноразовым — поднять
Trikern и забыть, — но оказался полезен: теперь им поднимают новые библиотеки
для других брендов. Поэтому генератор не встраивается в жизнь `@trikern/ui`:
библиотека правится как обычный код, а генератор догоняет её через `sync`.

Главное отличие от «промпт-скилла»: **состояние интервью хранится в файлах**
`.brandbook/` в проекте пользователя. Агент перечитывает его каждый ход —
контекст не теряется ни между сообщениями, ни между сессиями, а генерация
детерминирована: один и тот же бриф всегда даёт одинаковые файлы.

```bash
npm i -D trikern-brandbook
npx trikern-brandbook init                 # .brandbook/{state,brief}.json
npx trikern-brandbook next                 # следующий вопрос интервью
npx trikern-brandbook answer B2.1 "#2F6B3B"
npx trikern-brandbook stop                 # стоп-фраза «всё хватит» → SUMMARY
npx trikern-brandbook generate             # файлы дизайн-системы
npx trikern-brandbook verify               # контраст, плейсхолдеры, структура
```

Демо без интервью:

```bash
npx trikern-brandbook sample --preset organic   # fintech | organic | editorial
npx trikern-brandbook generate
npx trikern-brandbook verify
```

Требуется Node.js ≥ 18.17. Никаких других зависимостей у CLI нет.

<details>
<summary><b>Что генерируется</b></summary>

```
src/
├─ styles/globals.css          токены (oklch) + @theme inline (Tailwind v4)
├─ components/ui/              компоненты по каталогу брифа
├─ design-system/tokens.ts     токены для JS/TS
└─ lib/utils.ts                cn()
```

</details>

<details>
<summary><b>Команды</b></summary>

| Команда | Что делает |
|---|---|
| `init` | создаёт `.brandbook/` |
| `next` / `answer` | цикл интервью |
| `stop` | фиксирует бриф |
| `generate` | пишет файлы дизайн-системы |
| `verify` | проверяет контраст и плейсхолдеры |
| `status` | состояние интервью (JSON) |
| `doctor` | проверка окружения |
| `sample` | демо-бриф без интервью |
| `brief` | показывает/правит бриф |

</details>

<details>
<summary><b>Безопасность ваших правок</b></summary>

`generate` не перезаписывает файлы молча: перед изменением делает бэкап в
`.brandbook/backup/`. Правки, сделанные руками, видно в `verify`.

</details>

---

## Структура

```
packages/
├─ ui/                     @trikern/ui — библиотека: src, dist (коммитится)
├─ ui-demo/                витрина → GitHub Pages
└─ brandbook/              trikern-brandbook — генератор
   ├─ bin/ cli/ lib/        CLI и ядро: бриф, каталог, рендер, генерация, verify
   ├─ templates/            шаблоны компонентов и globals.css
   ├─ brand/trikern.json    канонический бриф Trikern
   ├─ tests/                тесты генератора
   ├─ build-ui-package.js   синхронизация шаблонов → packages/ui/src
   └─ SKILL.md              скилл для агента
scripts/import-logo.js      импорт SVG дизайнера → logo-data.ts
site/assets/                логотип, фавикон для README
AGENTS.md                   указатель для ИИ-агентов
```

---

<div align="center">

<img src="site/assets/logo-white.svg" alt="" width="28" height="28" />

**MIT** · Сделано в Trikern

Шаблоны компонентов — производные от [shadcn/ui](https://ui.shadcn.com)

</div>
