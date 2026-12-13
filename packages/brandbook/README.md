# trikern-brandbook

Генератор брендовых дизайн-систем: интервью по брендбуку → токены и компоненты
на React + TypeScript + Tailwind + shadcn/ui.

Это **отдельный инструмент**, а не часть библиотеки `@trikern/ui`. Он живёт в
своём пакете и не мешает работе с компонентами: библиотека правится как обычный
код, а генератор догоняет её командой `npm run sync` из корня репозитория.

Задумывался одноразовым — поднять Trikern и забыть — но оказался полезен:
теперь им поднимают новые библиотеки под другие бренды.

## Зачем это, а не «промпт для ИИ»

Состояние интервью лежит в файлах `.brandbook/` **проекта пользователя**.
Агент перечитывает его каждый ход, поэтому контекст не теряется ни между
сообщениями, ни между сессиями. Генерация детерминирована: один и тот же бриф
всегда даёт побайтово одинаковые файлы.

## CLI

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

Как скилл для агента — [`SKILL.md`](SKILL.md).

## Что внутри

```
bin/brandbook.js       точка входа CLI
cli/                   команды, ввод-вывод
lib/brief.js           схема брифа, дефолты, нормализация
lib/catalog.js         вопросы интервью (единственный источник)
lib/generate.js        бриф → файлы по шаблонам
lib/verify.js          проверки результата
lib/color.js           oklch-шкала, контраст, семантика
templates/             шаблоны компонентов и globals.css
brand/trikern.json     канонический бриф Trikern
tests/run.js           тесты (node, без зависимостей)
build-ui-package.js    sync: шаблоны + бриф → packages/ui/src
```

## Типографика: четыре роли на три семейства

Бриф знает пять полей, но два из них опциональны:

```json
{
  "display": "Sora",      // витринные заголовки (null → heading)
  "heading": "Sora",      // заголовки секций
  "ui": "Geist",          // интерфейс: кнопки, меню (null → body)
  "body": "Inter",        // текст
  "mono": "Geist Mono"
}
```

Роли нужны, потому что дисплейный шрифт на 64px и он же на 15px в кнопке
ведут себя по-разному. Бренд с одним семейством просто оставляет `display`
и `ui` пустыми — все роли схлопнутся в один стек.

Генератор выводит пять CSS-переменных (`--font-sans`, `--font-display`,
`--font-heading`, `--font-ui`, `--font-mono`) и утилиты Tailwind для каждой.
Стек включает вариант `"… Variable"`: `@fontsource-variable/*` регистрирует
семейство под этим именем, и без него браузер молча падает в системный шрифт.

Сами файлы шрифтов генератор не тащит — только объявляет стеки.

## Разработка

```bash
npm test          # 63 теста, node без зависимостей
npm run selftest  # проверка CLI на встроенном брифе
npm run pack:check
npm run sync      # шаблоны → packages/ui/src (из корня монорепо)
```

## Лицензия

MIT. Шаблоны компонентов — производные от [shadcn/ui](https://ui.shadcn.com).
