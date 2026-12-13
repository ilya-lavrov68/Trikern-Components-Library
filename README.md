<div align="center">

<img src="site/assets/logo-original.svg" alt="Trikern" width="112" height="112" />

# Trikern

**Дизайн-система из брендбука: интервью → токены и компоненты на React + Tailwind**

[![Компоненты](https://img.shields.io/badge/компонентов-31-1957FB?style=flat-square)](packages/ui)
[![Экспорты](https://img.shields.io/badge/экспортов-126-1957FB?style=flat-square)](packages/ui/src/index.ts)
[![Тесты](https://img.shields.io/badge/тесты-60%2F60-4ADE80?style=flat-square)](tests/run.js)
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

## Два продукта в одном репозитории

|  | Что это | Для кого |
|---|---|---|
| <img src="site/assets/favicon.svg" width="20" align="top" /> **[`@trikern/ui`](packages/ui)** | Готовый пакет дизайн-системы: 31 компонент, токены, логотип, WebGL2-шейдер | приложения Trikern |
| **`trikern-brandbook`** | Генератор: интервью по брендбуку → токены и компоненты в ваш проект | свои брендбуки |

Пакет собирается **из тех же шаблонов**, что и генератор, — код один. Если
шаблон правится, обе стороны получают изменение.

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
node tests/run.js                    # 60 тестов
npm run ui:build                     # шаблоны → packages/ui/src → dist
npm run ui:check                     # src не разошёлся с шаблонами
npm run ui:demo                      # витрина на :5173
```

Сборка пакета детерминирована: 206 файлов побайтово идентичны между прогонами.

| Проверка | Результат |
|---|---|
| `publint` | All good |
| `@arethetypeswrong` | зелёный в node10 / node16 (CJS и ESM) / bundler |
| Тесты репозитория | 60/60 |
| SSR-рендер | 8/8 |
| Витрина, страницы | 9/9 |

---

## Генератор `trikern-brandbook`

Брендовая дизайн-система из брендбука: интервью → токены и компоненты.
Работает как CLI и как скилл для агента ([`SKILL.md`](SKILL.md)).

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
├─ packages/ui/            пакет @trikern/ui (src генерируется, dist коммитится)
├─ packages/ui-demo/       витрина → GitHub Pages
├─ templates/              источник компонентов (генератор и пакет — один код)
├─ lib/                    ядро: токены, каталог, рендер, генерация
├─ brand/trikern.json      канонический бриф Trikern
├─ scripts/                сборщик пакета
├─ site/assets/            логотип, фавикон
└─ SKILL.md, AGENTS.md     инструкции для ИИ-агентов
```

---

<div align="center">

<img src="site/assets/logo-white.svg" alt="" width="28" height="28" />

**MIT** · Сделано в Trikern

Шаблоны компонентов — производные от [shadcn/ui](https://ui.shadcn.com)

</div>
