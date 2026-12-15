# Гайд: от установки до первого экрана

Это не справочник по API. Это путь: пустая папка → работающее приложение
с вашим брендом. По дороге объясняется, **почему** каждое действие нужно и
что сломается, если его пропустить.

Справочник по компонентам — [README пакета](README.md). Здесь — сборка.

> Проверено на Next.js 15 (App Router) и Vite 6 + React 19.
> Время: 15 минут, если всё идёт по плану.

---

## 0. Что понадобится

| | Требование | Почему |
|---|---|---|
| React | 18 или 19 | Пакет использует `useId`, `useSyncExternalStore` |
| Tailwind | **v4** | Токены и `@source` — синтаксис четвёртой версии |
| Node | 18.17+ | Ограничение из `engines` пакета |
| Пакет | тарболл или npm | Пока не в реестре — см. шаг 1 |

Проверьте версии:

```bash
node -v          # v18.17.0 или новее
npm ls tailwindcss # должно быть 4.x
```

**Если у вас Tailwind v3** — остановитесь. Стили v4 (`@theme`, `@source`,
`@custom-variant`) в третьей версии не работают и не «деградируют мягко»:
часть классов просто не появится, интерфейс будет выглядеть наполовину
одетым. Варианты: обновиться до v4 или не использовать пакет.

---

## 1. Установка

Пакет подготовлен к публикации, но пока не в реестре. Ставим тарболлом:

```bash
npm i ./trikern-ui-0.1.0.tgz
```

Если файла нет — соберите его из репозитория:

```bash
git clone https://github.com/ilya-lavrov68/Trikern-Components-Library.git
cd Trikern-Components-Library/packages/ui
npm install && npm run build && npm pack
# получится trikern-ui-0.1.0.tgz — его и ставим
```

### Чего НЕ делать

```bash
# ✗ поставит генератор, а не библиотеку компонентов
npm i github:ilya-lavrov68/Trikern-Components-Library

# ✗ npm не поддерживает path к подпапке в git-зависимостях
npm i github:ilya-lavrov68/Trikern-Components-Library#main\&path:packages/ui
```

В первом случае вы получите корневой пакет монорепозитория, а не
`@trikern/ui`. Импорт `@trikern/ui` после этого упадёт с `MODULE_NOT_FOUND`,
потому что такого пакета в `node_modules` не будет.

**Проверка, что всё встало:**

```bash
ls node_modules/@trikern/ui/dist/esm/index.js
# должен существовать
```

---

## 2. Стили — здесь ломается чаще всего

Нужны три строки CSS, и **порядок важен**:

```css
/* app/globals.css (Next.js) или src/index.css (Vite) */
@import "tailwindcss";
@import "tw-animate-css";
@import "@trikern/ui/styles.css";
```

### Почему именно так

`@trikern/ui/styles.css` содержит `@source "./esm/**/*.js"`. Tailwind v4 по
умолчанию **не сканирует `node_modules`**. Без этой директивы Tailwind не
увидит классы внутри вариантов компонентов (`bg-primary`, `h-10`,
`rounded-[var(--radius-button)]`) и просто не сгенерирует для них CSS.
Результат: разметка есть, стилей нет — кнопка выглядит как обычный текст.

Директиву `@source` не удаляйте и не переносите в другой файл.

### Что будет, если поставить импорт раньше

```css
/* ✗ неправильно */
@import "@trikern/ui/styles.css";
@import "tailwindcss";
```

Tailwind объявит свои базовые слои **после** ваших токенов и переопределит
их. Симптом: цвета бренда есть, но радиусы, тени и часть цветов — дефолтные.

### Проверка

Запустите dev-сервер и откройте DevTools → Elements на любой кнопке.
В `background-color` должен быть `#1957FB`, а не `rgb(0, 0, 0)`.

---

## 3. Первый компонент

```tsx
// app/page.tsx (Next.js)
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent } from "@trikern/ui";

export default function Page() {
  return (
    <main className="p-8">
      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle>Первый экран</CardTitle>
          <CardDescription>Проверка, что бренд применён</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Button>Сохранить</Button>
          <Button variant="outline">Отмена</Button>
        </CardContent>
      </Card>
    </main>
  );
}
```

### Если компоненты ругаются на хуки в Next.js

Компоненты с состоянием (Dialog, Select, Tabs, DropdownMenu) помечены
`"use client"` в исходниках. Если вы оборачиваете их в собственный
компонент-обёртку, начните её файл с той же директивы:

```tsx
"use client";

import { Dialog } from "@trikern/ui";
```

Иначе в App Router получите `Error: useState only works in Client Components`.

### Если импорт падает в CommonJS-проекте

`@trikern/ui` — пакет только ESM (`dist/esm` + `.d.ts`): его зависимости
`@solar-icons/react` и `hazeglow` отдают лишь `import`-условие, поэтому
CJS-сборки нет. Сборщики (Vite, Next.js, webpack 5) и Node ESM берут его без
настройки. «Голый» `require('@trikern/ui')` в Node и Jest без ESM-трансформации
не сработает — ошибка `ERR_PACKAGE_PATH_NOT_EXPORTED`. Решения: включить
ESM (в `package.json` `"type": "module"` и `moduleResolution: "bundler"`
или `"node16"`) или собирать проект бандлером.

---

## 4. Тема и тёмный режим

Тёмная тема — класс или атрибут на `<html>`:

```html
<!-- любой из вариантов -->
<html class="dark">
<html data-theme="dark">
```

Переключатель, который не мигает при загрузке:

```tsx
"use client";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  // читаем до первой отрисовки — иначе белая вспышка при тёмной теме
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(saved ? saved === "dark" : prefers);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return <button onClick={() => setDark(!dark)}>{dark ? "☀" : "☾"}</button>;
}
```

**Почему в `useEffect`, а не в рендере:** `localStorage` недоступен на сервере.
Если прочитать его в теле компонента, Next.js упадёт с
`localStorage is not defined`. Для продакшена лучше инлайн-скрипт в `<head>`
(см. `next-themes`) — он применяет тему до гидрации.

---

Для готовых цветовых и радиусных вариантов меняйте только атрибуты `<html>`:
`data-accent="violet|forest"` и `data-shape="sharp|soft"`. Это CSS-пресеты:
они переопределяют семантические токены, а JSX компонентов не копируют.

## 5. Свой бренд: что можно менять

Токены переопределяются CSS-переменными. Переопределяйте **после** импорта
пакета:

```css
@import "@trikern/ui/styles.css";

:root {
  --primary: #1957FB;        /* акцент бренда */
  --radius-button: 9999px;   /* капсула вместо скругления */
  --radius-card: 24px;
  --font-heading: "Inter", sans-serif;
}
```

### Что менять не стоит

| Токен | Почему не трогать |
|---|---|
| `--primary` в файлах компонентов | Акцент `#1957FB` — часть брендбука, менять через переменную, а не правкой файлов |
| `--brand-ink` (`#F4F4F4`) | Цвет знака в логотипе. Логотип встроен как есть; смена токена с ним разойдётся |
| `--radius-pill` | Влияет на кнопки-капсулы и бейджи разом |

Полный список — 228 переменных в `styles.css`: 112 в `:root` (светлая тема),
40 переопределяются в тёмной, 116 маппятся в утилиты Tailwind в `@theme`.
Смотреть: страница
**Токены** в [витрине](https://ilya-lavrov68.github.io/Trikern-Components-Library/#/tokens).

---

## 6. Типичные ошибки

| Симптом | Причина | Решение |
|---|---|---|
| Кнопка без стилей | Нет `@source` / импорт раньше `tailwindcss` | Шаг 2, порядок импортов |
| `Cannot find module '@trikern/ui'` | Поставлен генератор, а не пакет | Шаг 1, тарболл |
| `useState only works in Client Components` | Нет `"use client"` в вашей обёртке | Добавить директиву |
| Белая вспышка при тёмной теме | Тема читается после гидрации | Инлайн-скрипт в `<head>` |
| `ERR_PACKAGE_PATH_NOT_EXPORTED` | пакет зовут через `require` | `import` / бандлер, `moduleResolution: bundler` |
| `ERR_REQUIRE_ESM` | CJS в ESM-контексте | `moduleResolution: bundler` |
| Цвета есть, радиусы нет | `@import tailwindcss` после пакета | Переставить порядок |
| `#1957FB` заменился на оттенок | Переопределён `--primary` шагом шкалы | Задать `--primary` точно |

---

## 7. Куда дальше

- **Витрина** — все 73 компонента живьём, с тёмной темой:
  [ilya-lavrov68.github.io/Trikern-Components-Library](https://ilya-lavrov68.github.io/Trikern-Components-Library/)
- **Справочник** — [README пакета](README.md): таблица всех экспортов
- **Бренд** — [brand/trikern.json](brand/trikern.json): решения по цвету,
  шрифтам и движению в одном файле
- **Публикация** — [PUBLISHING.md](PUBLISHING.md), когда будете ставить из npm

### Группы компонентов в витрине

| Страница | Что там |
|---|---|
| Кнопки и метки | Button, Badge |
| Формы | Field, Input, InputGroup, Select, NativeSelect, Checkbox, Switch, Toggle |
| Навигация | Breadcrumb, Pagination, NavigationMenu, Kbd |
| Компоновка | Sidebar, Item, Resizable, ScrollArea, Collapsible |
| Продвинутое | Command, Combobox, DataTable, Calendar, OTP, Slider |
| Диалоги и агенты | Message, Bubble, Trace, CodeBlock, Questionnaire |
| Витрина | Chart, Carousel, Empty, Menubar, ContextMenu, AlertDialog |
| Оверлеи | Dialog, Sheet, Drawer, DropdownMenu, Popover, HoverCard |

---

## Обновление пакета

```bash
npm i ./новый/trikern-ui-0.2.0.tgz
```

Если после обновления появились странные ошибки стилей — очистите кэш
Tailwind (`.next/cache`, `node_modules/.vite`) и пересоберите. Tailwind v4
кэширует просканированные файлы, а `@source` указывает на версию из
`node_modules` — старая и новая могут какое-то время сосуществовать.
