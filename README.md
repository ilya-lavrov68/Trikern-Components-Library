<div align="center">

<img src="site/assets/LinkPreview.jpg" alt="Trikern UI" width="1280" height="640" />

# Trikern UI

**Библиотека React-компонентов для продуктовых интерфейсов.**

[![Компоненты](https://img.shields.io/badge/компонентов-73-1957FB?style=flat-square)](packages/ui)
[![Тесты](https://img.shields.io/badge/тесты-95%2F95-4ADE80?style=flat-square)](packages/ui/tests/run.js)
[![Лицензия](https://img.shields.io/badge/лицензия-MIT-8EADFF?style=flat-square)](LICENSE)

[Витрина](https://ilya-lavrov68.github.io/Trikern-Components-Library/) | [Каталог](https://ilya-lavrov68.github.io/Trikern-Components-Library/#/components) | [Wiki](packages/ui-demo/wiki/README.md) | [Установка и API](packages/ui/README.md)

</div>

---

## О библиотеке

`@trikern/ui` объединяет 73 компонента, общие токены оформления и примеры, собранные в живую витрину. Компоненты написаны на React и TypeScript; стили используют Tailwind CSS v4 и CSS-переменные Trikern.

Исходники находятся в `packages/ui/src`. Витрина показывает компоненты в работе, предоставляет отдельные страницы Wiki и позволяет посмотреть пример кода. Откройте поиск кнопкой в шапке или нажмите `Ctrl/Cmd+K`.

## Запустить витрину

Команды выполняются из корня репозитория:

```bash
npm install
npm run build
npm run demo
```

После запуска откройте `http://localhost:5173`. Сначала соберите `@trikern/ui`: витрина подключает workspace-пакет через `dist`, и без сборки Vite не найдёт его экспорты. После изменений в `packages/ui/src` повторите `npm run build`.

Собрать production-версию витрины можно командой:

```bash
npm run demo:build
```

## Использовать `@trikern/ui`

Пакет пока не опубликован в npm. Соберите его и упакуйте из корня монорепозитория:

```bash
npm install
npm run build
npm pack -w @trikern/ui
```

Затем установите созданный архив в приложение. Путь к `.tgz` зависит от того, куда npm сохранил файл:

```bash
npm install /path/to/trikern-ui-0.1.0.tgz
```

Потребителю нужны React 18 или 19 и Tailwind CSS v4. Импортируйте стили после Tailwind:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "@trikern/ui/styles.css";
```

```tsx
import { Button, Card } from "@trikern/ui"

export function Example() {
  return <Card><Button>Продолжить</Button></Card>
}
```

`tw-animate-css` добавляет анимации оверлеев. Без него компоненты продолжают работать, но переходы не воспроизводятся.

## Токены и темы

Светлая тема использует холодные нейтральные поверхности, тёмная — чёрную палитру без синего оттенка. Основной цвет действия — `#1957FB`. Радиусы, типографика и длительности анимаций заданы токенами; в компонентах их не нужно дублировать произвольными значениями.

На корневом элементе включайте тёмную тему классом `.dark` или атрибутом `data-theme="dark"`. Для парящих поверхностей используется `surface-glass`, а не тени.

## Каталог и Wiki

Каталог содержит страницы всех 73 компонентов. Документация хранится рядом с витриной в `packages/ui-demo/wiki/components` как настоящие `.mdx`-файлы: каждая страница связывает живое превью с установкой, примером использования, вариантами, API, доступностью и релевантными ссылками. Метаданные и оглавление каталога генерируются из frontmatter и заголовков; тело выбранной страницы компилируется и загружается по требованию.

Если изменились frontmatter или список экспортов, обновите индекс и запустите проверки:

```bash
npm run docs:index
npm run docs:check
```

`docs:check` проверяет соответствие MDX-страниц публичным экспортам библиотеки, ссылки на связанные компоненты и типизирует TypeScript-примеры.

## Проверки и сборка

```bash
npm test             # тесты инвариантов библиотеки и витрины
npm run typecheck    # TypeScript для библиотеки и демо
npm run docs:check   # полнота Wiki и проверка примеров
npm run build        # сборка пакета @trikern/ui
npm run demo:build   # production-сборка витрины
npm run scan         # поиск нарушений дизайн-системы
npm run design:lint  # проверка DESIGN.md
```

`packages/ui/dist` и `packages/ui-demo/dist` — результаты сборки, они не коммитятся. Публичная витрина собирается для GitHub Pages из ветки `main` workflow-файлом `.github/workflows/deploy-pages.yml`. Для технических текстов проекта используйте [правила human-writing](skills/human-writing/SKILL.md).

## Структура репозитория

```text
packages/ui/                 библиотека @trikern/ui
  src/components/ui/          компоненты
  src/styles.css              темы и токены
  tests/run.js                инварианты и проверки витрины
packages/ui-demo/            витрина на Vite и React
  src/pages/                  страницы разделов
  src/lib/                    навигация, метаданные и загрузка Wiki
  wiki/components/             документация 73 компонентов
scripts/                      сборка и проверки документации
skills/                       инструкции для рабочих процессов
DESIGN.md                     контракт токенов и дизайн-решений
```

Лицензия — MIT. См. [`LICENSE`](LICENSE).
