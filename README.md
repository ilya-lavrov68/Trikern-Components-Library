# brandbook

Брендовая дизайн-система из брендбука: интервью → токены и компоненты на
**React + TypeScript + Tailwind + shadcn/ui**. Работает как CLI-библиотека
(npm / pnpm / bun) и как скилл для агента (`SKILL.md`).

Главное отличие от «промпт-скилла»: **состояние интервью хранится в файлах**
`.brandbook/` в проекте пользователя. Агент перечитывает его каждый ход —
контекст не теряется ни между сообщениями, ни между сессиями, а генерация
детерминирована: один и тот же бриф всегда даёт одинаковые файлы.

**Два продукта в одном репозитории:**

| | Что это | Кому |
|---|---|---|
| `trikern-brandbook` | генератор: интервью → токены и компоненты в ваш проект | свои брендбуки |
| [`@trikern/ui`](packages/ui) | готовый пакет дизайн-системы Trikern: 31 компонент, токены, логотип, шейдер | приложения Trikern |

Пакет `@trikern/ui` собирается **из тех же шаблонов**, что и генератор, — код
один. См. [packages/ui/README.md](packages/ui/README.md).

Агентам: [AGENTS.md](AGENTS.md) — что читать под какую задачу.

## Установка

```bash
npm i -D trikern-brandbook  # или: pnpm add -D trikern-brandbook / bun add -d trikern-brandbook
# без установки (текущий репозиторий):
node bin/brandbook.js doctor
```

Требуется Node.js ≥ 18.17. Никаких других зависимостей у CLI нет.

## Быстрый старт

```bash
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

## Что генерируется

```
src/
├─ styles/globals.css          токены (oklch) + @theme inline (Tailwind v4)
├─ lib/utils.ts                cn()
├─ components/ui/
│  ├─ button.tsx               варианты/размеры из брифа, loading, иконки, asChild
│  ├─ input.tsx                outline/filled/underline, startIcon/endIcon
│  ├─ field.tsx                label + helper/error + aria
│  ├─ card.tsx                 default/interactive/featured/media, padding
│  ├─ badge.tsx, typography.tsx, color-palette.tsx, label.tsx
│  ├─ brand-mark.tsx           логотип-сквиркл (brand/dark/light/mono/outline)
│  ├─ brand-shader.tsx         живой WebGL2-шейдер (idle/intro/emphasize)
│  ├─ brand-section.tsx        шейдер + стеклянная плашка
│  ├─ alert, dialog, tabs, toast, avatar, select, checkbox, switch,
│  │  tooltip, skeleton, separator, textarea,
│  │  table, progress, radio-group, accordion, sheet,
│  │  dropdown-menu, popover, sonner        (по выбору в интервью)
│  └─ index.ts                 публичный экспорт (только существующих файлов)
├─ design-system/
│  ├─ tokens.ts                те же токены в TS
│  └─ showcase.tsx             витрина (light/dark, все состояния)
└─ docs/design-system.md       инструкция по подключению
```

Плюс, по брифу: `tailwind.config.ts` (v3), `app/design-system/page.tsx` (Next.js),
Storybook-истории, `src/components/<prefix>/index.ts` (префикс компонентов).

## Пакет @trikern/ui

Готовые компоненты для приложений Trikern — отдельный пакет, не CLI.

```bash
cd packages/ui
npm run build          # генерирует src из brand/trikern.json → dist/esm + dist/cjs + styles.css
npm run typecheck
npm pack               # trikern-ui-0.1.0.tgz
```

```tsx
import "@trikern/ui/styles.css";
import { Button, Card, BrandShader, cn } from "@trikern/ui";
```

- **126 экспортов**, двойной формат (ESM + CJS), типы `.d.ts`, отдельный CSS с токенами.
- **В npm пакета нет** — ставится тарболлом `packages/ui/trikern-ui-0.1.0.tgz`.
  См. [packages/ui/SKILL.md](packages/ui/SKILL.md) — инструкции для ИИ-агентов.
- Бренд зафиксирован в [`brand/trikern.json`](brand/trikern.json): акцент `#1957FB`
  (`exactPrimary` — не подменяется шагом шкалы), active-accent `#487AFF`.
- Источник правды — шаблоны. `node scripts/build-ui-package.js --check` показывает,
  не разошёлся ли `packages/ui/src` с шаблонами.

## Команды

| Команда | Назначение |
|---|---|
| `init [--stack vite\|next] [--force]` | создать `.brandbook/` |
| `status [--json]` | фаза, прогресс по блокам, следующий шаг |
| `next [--json]` | следующий вопрос или действие |
| `answer <id> "<текст>"` | сохранить ответ (валидация + patch брифа) |
| `stop` | стоп-фраза → SUMMARY + печать брифа |
| `brief [--json\|--markdown]` | бриф; `brief --set <поле> <знач.>` — точечная правка |
| `mode single\|block` | режим интервью |
| `generate [--force] [--dry-run]` | генерация; `--force` перезапишет ваши правки |
| `verify [--json] [--verbose]` | проверки результата |
| `doctor` | окружение и стек проекта |
| `transcript` | журнал интервью |
| `diff --from <brief.json>` | что изменилось в брифе |
| `import figma --file <key> [--apply]` | токены из Figma Variables |
| `sample [--preset …]` | демо-бриф |
| `upgrade [--from <path>]` | обновить шаблоны в `.brandbook/templates` |
| `selftest` | внутренние тесты |

## Безопасность ваших правок

`generate` запоминает хэши сгенерированных файлов в `.brandbook/manifest.json`.
Если файл изменён вручную, повторная генерация:

- **не тронет** файл, если бриф не менялся;
- **сохранит бэкап** `.brandbook/backup/<timestamp>/…` и перезапишет, только если
  бриф изменился (или с `--force`).

## Скилл для агента

`SKILL.md` — процесс без амнезии: файловая машина состояний, обязательный
контекстный блок в сообщении, стоп-фраза, запрет кода до генерации.
`references/protocol.md` — протокол памяти, `references/interview.md` — сценарий,
`references/figma.md` — импорт из Figma Variables.

## Ограничения

- Figma: только Variables (REST API), без стилей текста и компонентов.
- Storybook: истории для Button и Card (остальные — по запросу);
  зависимости Radix подключаются только под выбранные компоненты.
- Tailwind v3: поддерживается (`tailwind.config.ts` + `tailwindcss-animate`),
  но проверялся в первую очередь v4.
- `verify` проверяет контраст AA/AAA, `use client` для Next, отсутствие HEX в
  компонентах и незаполненных плейсхолдеров; визуальную регрессию — нет.

## Лицензия

MIT. Шаблоны компонентов — производные от [shadcn/ui](https://ui.shadcn.com) (MIT);
при переносе в проект сохраняйте уведомление.
