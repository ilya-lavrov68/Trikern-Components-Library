# avoid-ai-design (вендорено)

Сканер признаков ИИ-вёрстки из каталога
[funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design),
MIT (© 2026 ungspirit, лицензия — в `LICENSE` рядом).

- `detect.mjs` — zero-dependency сканер; сверен с апстримом по git blob
  (`fae69c77b7373a45eb849d053b81215fb070622b`), не переписывался.
- `ai-tells-catalog.md` — каталог признаков с детекторами и правками.

## Запуск

```bash
npm run scan     # packages/ui/src + packages/ui-demo/src, порог P2
```

Код возврата: `0` — чисто, `2` — есть находки P0/P1 (поэтому это шаг CI
перед сборкой в `.github/workflows/deploy-pages.yml`).

## Как жить с находками

- Осознанный случай помечается в коде: `avoid-ai-design-ignore: <ID>` на
  строке/перед строкой, или `avoid-ai-design-ignore-file: <ID>` для файла.
- Что сейчас помечено и почему — в `packages/ui/ANTI-SLOP.md` (пункт 10):
  иконки `Check`/`ArrowRight` — семантика состояний, стекло в `styles.css` —
  материал парящих слоёв.
- Сканер читает исходники, а не рендер: палитру, ритм и иерархию он не
  видит. Прозу (заголовки, CTA) проверяй вручную по `ANTI-SLOP.md`.

Обновление: заменить `detect.mjs` (и при желании `ai-tells-catalog.md`) файлом
из апстрима и прогнать `npm run scan`.
