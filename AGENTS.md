# AGENTS.md — указатель для ИИ-агентов

В репозитории **два разных продукта**. Определи, с каким работаешь, — от этого
зависит документ и правила. Не смешивай их.

| Задача | Продукт | Читать |
|---|---|---|
| Собрать интерфейс на готовых компонентах Trikern | `@trikern/ui` (`packages/ui`) | [`packages/ui/SKILL.md`](packages/ui/SKILL.md) |
| Сделать дизайн-систему под **свой** бренд из брендбука | `trikern-brandbook` (генератор, CLI) | [`SKILL.md`](SKILL.md) |
| Поменять/посмотреть, как выглядит дизайн-система | витрина (`packages/ui-demo`) | `npm run ui:demo` → `:5173` |

**Публичная витрина:** https://ilya-lavrov68.github.io/Trikern-Components-Library/
(деплой — `.github/workflows/deploy-pages.yml`, из `main`).

## Три вещи, на которых спотыкаются чаще всего

1. **`@trikern/ui` нет в npm.** `npm i @trikern/ui` → 404. Ставится тарболлом
   `packages/ui/trikern-ui-0.1.0.tgz`. `npm i github:…` ставит **генератор**,
   а не пакет компонентов.
2. **Без `import "@trikern/ui/styles.css"` компоненты отрисуются без стилей.**
   Порядок: `@import "tailwindcss"` → `@import "@trikern/ui/styles.css"`.
3. **`packages/ui/src` генерируется и не правится вручную** — сборка удалит
   лишнее. Источник правды: `templates/` + `brand/trikern.json`.

## Проверки перед ответом «готово»

```bash
node tests/run.js                       # 57 тестов
node scripts/build-ui-package.js --check # src не разошёлся с шаблонами
npm run ui:build                         # пересборка src + dist
```

Если менял шаблоны или бриф — прогоняй все три. Если менял только демо или
документацию — достаточно `node tests/run.js`.

## Структура

```
SKILL.md                  скилл генератора (брендбук → дизайн-система)
packages/ui/SKILL.md      скилл использования компонентов @trikern/ui
brand/trikern.json        канонический бриф Trikern (акцент #1957FB и пр.)
scripts/build-ui-package.js  сборщик пакета: шаблоны → packages/ui/src → dist
templates/                источник компонентов (генератор и пакет — один код)
lib/                      ядро генератора: токены, каталог, рендер
packages/ui/src           СГЕНЕРИРОВАНО, не править
packages/ui/dist          СГЕНЕРИРОВАНО, коммитится для установки из git
packages/ui-demo/         витрина (Vite + React 19 + Tailwind v4) → GitHub Pages
site/assets/              логотип: logo, mono, dark, outline, favicon (SVG)
```
