# Витрина Trikern UI

Живая демонстрация всех компонентов `@trikern/ui` — то же, что
[GitHub Pages](https://ilya-lavrov68.github.io/Trikern-Components-Library/).

## Локально

```bash
# из КОРНЯ репозитория — там работает workspace
npm install
cd packages/ui-demo && npm run dev    # http://localhost:5173
```

`@trikern/ui` подключён через **npm workspaces**: корневой `package.json`
объявляет `packages/ui` и `packages/ui-demo`, npm линкует пакет симлинком
`node_modules/@trikern/ui → packages/ui`.

### Почему не тарболл

Раньше витрина зависела от `file:../ui/trikern-ui-0.1.0.tgz`. Это ломало
CI: lockfile хранил хеш тарболла, а `npm pack` при каждом запуске создаёт
файл с другим хешем — установка падала с `EINTEGRITY`. С workspaces
хешей, которые могут разойтись, нет вовсе.

### Если меняли пакет

```bash
cd packages/ui && npm run build   # обновит dist
# витрина подхватит сразу — это тот же каталог через симлинк
```

Пересборка и `npm cache clean` больше не нужны.

> Тарболл (`npm pack`) по-прежнему нужен **для потребителя**: пакета нет в
> npm, и установка идёт файлом. См. [GUIDE.md](../ui/GUIDE.md).

## Сборка для Pages

```bash
npm run build          # base = /Trikern-Components-Library/
BASE_PATH=/ npm run build   # для корня/custom domain
```

## Страницы

`src/pages/` — по странице на группу компонентов, список в `src/lib/nav.ts`
(он же сайдбар и счётчики). Добавили компонент — добавьте его в `nav.ts`,
страницу и пример.
