# AGENTS.md — указатель для ИИ-агентов

Один продукт: **дизайн-система `@trikern/ui`** и её витрина. Генератора больше
нет (`packages/brandbook` удалён), шаблонов нет — компоненты написаны руками.

| Задача | Читать |
|---|---|
| Собрать интерфейс на готовых компонентах Trikern | [`packages/ui/SKILL.md`](packages/ui/SKILL.md) |
| Взять токены и правила дизайн-системы машинно (для агента) | [`DESIGN.md`](DESIGN.md) — YAML-токены и прозаические причины |
| Понять устройство библиотеки и сборку | [`packages/ui/README.md`](packages/ui/README.md) |
| Поменять саму библиотеку (компоненты, токены, градиент) | правится напрямую: `packages/ui/src` — обычный исходник |
| Посмотреть, как выглядит дизайн-система | `npm run demo` → `:5173` |
| Опубликовать пакет | [`packages/ui/PUBLISHING.md`](packages/ui/PUBLISHING.md) |

**Публичная витрина:** https://ilya-lavrov68.github.io/Trikern-Components-Library/
(деплой — `.github/workflows/deploy-pages.yml`, из `main`).

---

## Обязательный процесс

Любая **крупная** правка начинается с допроса по протоколу
[`skills/grill-me`](skills/grill-me/SKILL.md) и
[`skills/grilling`](skills/grilling/SKILL.md). Крупная — это:

- публичный API компонента (новый проп, вариант, переименование);
- токены: цвет, радиусы, шкала движения, типографика;
- структура пакета и точка входа (`src/index.ts`);
- визуальный язык в целом (палитра, референсы, характер анимаций).

Компоненты, тесты и документация — рутина, для них допрос не нужен.

Правила допроса: **факты ищет агент, решения принимает владелец.** Вопрос
задаётся с рекомендацией и причиной, раунд — не больше 6 вопросов, ответы
фиксируются дословно. Не начинай переписывать, пока владелец не выбрал.

---

## Три вещи, на которых спотыкаются чаще всего

1. **Без `import "@trikern/ui/styles.css"` компоненты отрисуются без стилей.**
   Порядок: `@import "tailwindcss"` → `@import "tw-animate-css"` →
   `@import "@trikern/ui/styles.css"`.
2. **`packages/ui/src` — обычный исходник.** Правка руками, генерации нет.
   После правок в `src` пересобирай `dist`: `npm run build` (он НЕ коммитится —
   артефакт в `.gitignore`, витрина резолвит `@trikern/ui` в него).
3. **За шейдеры отвечает `hazeglow`.** Свой GLSL не пишем. Конфиг градиента
   собирает владелец в https://hazeglow.dev/generator, а в `brand-shader.tsx`
   лежит share-строка `#c=…` (разворачивается `decodeConfig`). Поля руками не
   пишутся: другой градиент — новая строка из генератора, а не свой шейдер.

---

## Проверки перед ответом «готово»

```bash
npm test            # инварианты: токены, контраст, движение, чистота
npm run build       # packages/ui: tsc → dist + styles.css
npm run typecheck   # ui + ui-demo
npm run demo:build  # если трогал витрину
npm run scan        # сканер признаков ИИ (avoid-ai-design, 0 findings, exit 2 на P0/P1)
npm run design:lint # DESIGN.md: токены, ссылки, контраст WCAG (@google/design.md)
```

Менял только демо или документацию — достаточно `typecheck`.

---

## Структура

```
DESIGN.md                 контракт токенов для агентов (@google/design.md)
scripts/avoid-ai-design/  сканер признаков ИИ (detect.mjs + каталог, MIT)
packages/ui/              @trikern/ui — библиотека
  src/                    исходник: правится руками
    components/ui/        73 компонента
    styles.css            токены: цвет, радиусы, движение, прокрутка
  brand/trikern.json      справка по бренду (не конфиг генератора)
  tests/run.js            тесты инвариантов
  dist/                   сборка (tsc), НЕ коммитится
  SKILL.md                скилл использования компонентов
packages/ui-demo/         витрина (Vite + React 19 + Tailwind v4) → GitHub Pages
scripts/                  import-logo.js, finalize-dist.js
skills/grill-me/          обязательный скилл допроса
skills/grilling/          протокол допроса
site/assets/              логотип и фавикон для README
```
