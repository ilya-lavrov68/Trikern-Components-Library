# Витрина Trikern UI

Живая демонстрация всех компонентов `@trikern/ui` — то же, что
[GitHub Pages](https://ilya-lavrov68.github.io/Trikern-Components-Library/).

## Локально

```bash
npm install
npm run dev      # http://localhost:5173
```

Пакет ставится **тарболлом** (`file:../ui/trikern-ui-0.1.0.tgz`), а не по пути:
так витрина проверяет ровно то, что получит потребитель.

```bash
# если меняли пакет — пересоберите и перепакуйте
cd ../ui && npm run build && npm pack
cd ../ui-demo && npm cache clean --force && rm -rf node_modules/@trikern && npm install
```

npm кэширует тарболлы по имени+версии, поэтому `cache clean` обязателен,
иначе останется старая сборка.

## Сборка для Pages

```bash
npm run build          # base = /Trikern-Components-Library/
BASE_PATH=/ npm run build   # для корня/custom domain
```

## Страницы

`src/pages/` — по странице на группу компонентов, список в `src/lib/nav.ts`
(он же сайдбар и счётчики). Добавили компонент — добавьте его в `nav.ts`,
страницу и пример.
