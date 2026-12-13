# AGENTS.md — указатель для ИИ-агентов

В репозитории **два разных продукта**. Определи, с каким работаешь, — от этого
зависит документ и правила. Не смешивай их.

| Задача | Продукт | Читать |
|---|---|---|
| Собрать интерфейс на готовых компонентах Trikern | `@trikern/ui` (`packages/ui`) | [`packages/ui/SKILL.md`](packages/ui/SKILL.md) |
| Менять саму библиотеку (компоненты, токены, шейдер) | `@trikern/ui` (`packages/ui`) | правится напрямую: `src/` — обычный исходник |
| Сделать дизайн-систему под **свой** бренд из брендбука | `trikern-brandbook` (`packages/brandbook`, CLI) | [`packages/brandbook/SKILL.md`](packages/brandbook/SKILL.md) |
| Поднять библиотеку под **другой бренд** | генератор в новый пакет, эта библиотека не трогается | [`packages/brandbook/SKILL.md`](packages/brandbook/SKILL.md) |
| Поменять/посмотреть, как выглядит дизайн-система | витрина (`packages/ui-demo`) | `npm run demo` → `:5173` |

**Публичная витрина:** https://ilya-lavrov68.github.io/Trikern-Components-Library/
(деплой — `.github/workflows/deploy-pages.yml`, из `main`).

## Три вещи, на которых спотыкаются чаще всего

1. **`@trikern/ui` нет в npm.** `npm i @trikern/ui` → 404. Ставится тарболлом
   `packages/ui/trikern-ui-0.1.0.tgz`. `npm i github:…` ставит **генератор**,
   а не пакет компонентов.
2. **Без `import "@trikern/ui/styles.css"` компоненты отрисуются без стилей.**
   Порядок: `@import "tailwindcss"` → `@import "@trikern/ui/styles.css"`.
3. **`packages/ui/src` — обычный исходник.** Правится руками, сборка его не
   затирает. Генератор живёт отдельно (`packages/brandbook`) и догоняет
   библиотеку через `npm run sync` — это явное действие, а не часть `build`.
   Если правил шаблон генератора, а не библиотеку, запускай `sync`.

## Проверки перед ответом «готово»

```bash
npm test            # тесты генератора (63)
npm run build       # packages/ui: tsc → dist + styles.css
npm run typecheck   # ui + ui-demo
npm run sync:check  # шаблоны генератора и src библиотеки не разошлись
```

Если менял шаблоны или бриф генератора — прогоняй все четыре. Если менял
только библиотеку — достаточно `build` и `typecheck`. Если только демо или
документацию — `typecheck`.

## Структура

```
packages/ui/              @trikern/ui — библиотека
  src/                    исходник: правится руками
  dist/                   сборка (tsc), коммитится для установки из git
  SKILL.md                скилл использования компонентов
packages/ui-demo/         витрина (Vite + React 19 + Tailwind v4) → GitHub Pages
packages/brandbook/       trikern-brandbook — генератор, отдельный инструмент
  lib/                    ядро: токены, каталог, рендер, генерация
  templates/              шаблоны компонентов и globals.css
  brand/trikern.json      канонический бриф Trikern
  build-ui-package.js     sync: шаблоны → packages/ui/src
  SKILL.md                скилл генератора
scripts/import-logo.js    SVG дизайнера → logo-data.ts
site/assets/              логотип и фавикон для README
```
