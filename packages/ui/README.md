# @trikern/ui

Дизайн-система Trikern: **73 компонента** на React + Tailwind v4,
токены бренда, логотип-сквиркл и градиентный фон.

Машинный контракт токенов для агентов — [`DESIGN.md`](../../DESIGN.md) в корне
репозитория.

Это **обычная библиотека**: `src/` — исходник, который правится руками.
Генератора нет: он удалён вместе с шаблонами. Каждый компонент написан под
бренд, а не сгенерирован.

Визуальный язык — один герой-цвет `#1957FB` и нейтрали, **разные в двух
темах**. Светлая — холодный монохром Stripe: слабый синий подтон (хрома
0.003–0.013), чтобы серый не выглядел грязным рядом с синим. Тёмная — чёрная
палитра X с хромой 0: `#000000` фон, `#171717` карточка, `#1E1E1E` панель.
Никаких синих подтонов на чёрном — там любой оттенок читается как грязь.

Скорость — часть дизайна: шкала движения 90/140/200/280 мс, ничего дольше
300 мс.

**Парящие слои — стекло:** диалоги, меню, поповеры, селекты, дровер и тосты
на `surface-glass` — размытие, кромка 1px приглушённого серого и внутренний
блик сверху. Карточки и поля намеренно сплошные: там читаемость важнее
глубины.

**Градиентный фон рисует [`hazeglow`](https://github.com/hazeglow/hazeglow).**
Свой GLSL в пакете не пишется. Конфиг собирается в
[генераторе hazeglow](https://hazeglow.dev/generator): в `brand-shader.tsx`
лежит share-строка из ссылки `#c=…` и разворачивается `decodeConfig`.
`BrandShader` — обёртка со стабильным API (`intro`, `emphasize`). Для фона,
адаптивного к теме, используйте `themeBackground`: он берёт `--background`
текущей темы и сохраняет общий брендовый цветовой переход.

## С чего начать

**Первый раз?** Читайте [GUIDE.md](GUIDE.md) — пошагово от пустой папки до
работающего экрана: установка, стили, тёмная тема, свои токены и разбор
семи типичных ошибок. Ниже — краткая справка.

## Установка

Пакет пока не в npm — ставится из репозитория.

Пакет подготовлен к публикации в npm, но пока не опубликован —
`npm i @trikern/ui` вернёт 404. Порядок публикации: [PUBLISHING.md](PUBLISHING.md).

```bash
# 1. собрать тарболл из репозитория
git clone https://github.com/ilya-lavrov68/Trikern-Components-Library.git
cd Trikern-Components-Library
npm install && npm run build
npm pack -w @trikern/ui        # → trikern-ui-0.1.0.tgz

# 2. поставить в свой проект
npm i /путь/до/trikern-ui-0.1.0.tgz
```

Тарболла в репозитории нет: `*.tgz` в `.gitignore`, потому что это
артефакт сборки — он собран из конкретного коммита, и держать его в git
значит держать вторую копию исходника, которая расходится с первой.

**Установка из git не работает для этого пакета.** `npm i github:<repo>`
ставит корневой пакет монорепозитория, а не `@trikern/ui`; синтаксис
подпакета (`#branch&path:packages/ui`) npm не поддерживает. Для
распространения через реестр нужна публикация в npm (кода для неё достаточно:
`prepublishOnly` собирает `dist`).

Нужен **React 18+** и **Tailwind CSS v4** у потребителя (peer/near-peer).

## Подключение

```css
/* app/globals.css */
@import "tailwindcss";
@import "tw-animate-css";
@import "@trikern/ui/styles.css";
```

`styles.css` сам подключает `@source "./esm/**/*.js"` — Tailwind v4 по умолчанию
не сканирует `node_modules`, и без этого классы из вариантов (`bg-primary`,
`h-10`, …) не попали бы в CSS. Директиву не удаляйте.

**Важно:** `@import "tailwindcss"` должен идти **до** `@trikern/ui/styles.css`.

```tsx
// любой компонент
import { Button, Card, CardHeader, CardTitle, BrandShader } from "@trikern/ui";
```

Тема — класс `.dark` или `data-theme="dark"` на `<html>`. Опциональные
пресеты — `data-accent="violet|forest"` для primary-палитры и
`data-shape="sharp|soft"` для радиусов. Например:

```html
<html data-theme="dark" data-accent="violet" data-shape="soft">
```

Атрибуты меняют только семантические CSS-токены: компоненты и JSX остаются
теми же. Без них используется базовый бренд Trikern.

## Что внутри

| Группа | Экспорты |
|---|---|
| База | `Button`, `Input`, `InputGroup`, `Label`, `Field`, `Card` (+`CardHeader/Title/Description/Content/Footer/Media/Action`), `Badge`, `Typography`, `ColorPalette` |
| Бренд | `BrandMark`, `BrandShader`, `BrandSection` |
| Оверлеи | `Dialog`, `Sheet` (4 стороны × 4 размера), `Popover`, `DropdownMenu`, `Tooltip`, `Toast`, `Toaster` + `toast` |
| Данные | `Table` (+`TableHeader/Row/Head/Cell/Caption/Footer/Loading/Empty`), `Progress`, `Skeleton`, `SkeletonGroup`, `Separator`, `Avatar` |
| Формы | `Select` (Radix), `NativeSelect`, `Checkbox`, `Switch`, `RadioGroup`, `Textarea`, `Accordion` |
| Разное | `Tabs`, `Alert` |
| Утилиты | `cn`, токены в `@trikern/ui/tokens` |

`InputGroup` соединяет поле с текстом, кнопкой или block-addon; addon ставьте
после контрола в DOM. `NativeSelect` сохраняет браузерный `<select>` и системный
мобильный picker. Для поиска и составных меню используйте Radix `Select`.

**326 экспортов** в сумме.

## Брендовые токены

Герой-цвет и акцент зафиксированы брендом, остальное живёт в `src/styles.css`
и проверяется тестами на контраст:

| Токен | Значение |
|---|---|
| `--primary` | `#1957FB` (обе темы) |
| `--accent-active` | `#487AFF` |
| Градиент шейдера | `oklch`-палитра конфига hazeglow, шесть цветов в `--shader-1…6` |
| Светлая тема: success / warning / destructive / info | `oklch(0.44 0.132 152)` / `oklch(0.465 0.118 72)` / `oklch(0.46 0.194 25.5)` / `oklch(0.47 0.148 264)` |
| Светлая поверхность | фон `oklch(0.973 0.003 264)`, карточка `oklch(0.995 0 0)`, muted `oklch(0.951 0.005 264)` |
| Тёмная поверхность | фон `oklch(0 0 0)`, карточка `oklch(0.204 0 0)`, панель `oklch(0.233 0 0)` |

Значения намеренно записаны как `oklch(...)`, как и в `styles.css`: hex рядом
разъезжался с исходником. Светлота статусов в светлой теме 0.44–0.47, в
тёмной 0.74–0.80 — это подобрано под контраст 4.5:1 на 15–20%-подложке,
а не «на глаз»; см. тест «статусы: текст на тонированной подложке».

Радиусы: micro 4 / control 8 / item 12 / inner 16 / panel 20 / pill 9999; вложенные концентричны — внутренний радиус равен внешнему минус отступ.
Роли: button=pill, input=control, card=item, badge=micro.

## Особенности

- **`BrandShader`** — WebGL2-градиент на hazeglow по конфигу владельца из
  генератора: форма blob, палитра из шести цветов, зерно и медленный drift,
  смешивание в Oklab. Состояния `intro`/`emphasize`, пауза вне вьюпорта,
  статичный кадр при `prefers-reduced-motion`, CSS-фолбэк из токенов
  `--shader-*` без WebGL.
- **`Toaster`** (sonner) и Radix-порталы рендерятся только на клиенте — в SSR
  их нет. В Next.js это нормально: уведомления появляются после гидрации.
- **`DropdownMenu`** открывается по `pointerdown`, а не `click`.
- Всё уважает `prefers-reduced-motion`.

## Каталог и Wiki

Каталог и отдельные страницы компонентов публикуются вместе с
[витриной](../ui-demo/README.md). Версионируемая Wiki в
`packages/ui-demo/wiki/components/` содержит установку, живой TSX-пример,
варианты, API и сведения о доступности каждого публичного модуля. При
добавлении или изменении публичного экспорта обновляйте соответствующую
страницу Wiki в том же изменении; проверка покрытия запускается из корня:

```bash
npm run docs:check
```

## Проверка

```bash
npm run typecheck   # tsc --noEmit
npm run build       # dist/esm + styles.css (из src; пакет ESM-only)
```

## Лицензия

MIT. Шаблоны компонентов — производные от [shadcn/ui](https://ui.shadcn.com).
Полный список сторонних проектов и их лицензий — в файле [NOTICE](./NOTICE).
