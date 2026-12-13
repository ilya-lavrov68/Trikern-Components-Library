# Пример полного прогона (эталон)

Бренд «Тайга» — сервис бронирования эко-туров. Пользователь присылает ссылку на
Figma-полотно с брендбуком и отвечает на вопросы. Ниже — диалог агента и
соответствующие команды CLI. Это эталон стиля: короткие подтверждения, вопросы
строго из `brandbook next`, контекстный блок в конце каждого сообщения.

---

**Агент:**

> Соберём брендовую дизайн-систему. Я задам вопросы по брендбуку: цвета, шрифты,
> форма, кнопки, поля, карточки, доступность, стек. Отвечайте свободно — HEX-кодами,
> ссылками на Figma, названиями шрифтов или «не знаю».
>
> Когда захотите закончить, напишите **«всё хватит»** — я сгенерирую компоненты
> на React + Tailwind на основе shadcn/ui.
>
> Удобнее по одному вопросу или блоками?
>
> **B1.1** Как называется бренд/продукт и чем он занимается?
>
> <brandbook-context>
> phase: INTERVIEW · mode: single · current: B1.1
> answered: — · skipped: — · assumed: —
> brief: пусто
> </brandbook-context>

```bash
brandbook init
brandbook next        # → B1.1
```

**Пользователь:** Блоками. «Тайга» — сервис бронирования эко-туров. Ещё вот ссылка
на полотно: figma.com/file/AbC123/tayga-brandbook

**Агент:**

> ✓ Принято: «Тайга», эко-туры, режим «блоками».
> Из Figma взял: primary #2F6B3B, accent #E9A23B, нейтрали тёплые, Manrope/Inter.
> Шкала 600 у бренда тёмная (контраст с белым 6.4:1 — AA ок).
>
> Блок B2 остаток: тёмная тема — опция, по умолчанию или не нужна?
>
> <brandbook-context>
> phase: INTERVIEW · mode: block · current: B2.5
> answered: B1.1 B1.2 B1.3 B2.1 B2.2 B2.3 B2.4
> skipped: B1.4 · assumed: brand.references
> brief: brand=Тайга; primary=#2F6B3B; accent=#E9A23B; neutral=warm; dark=?
> </brandbook-context>

```bash
brandbook mode block
brandbook import figma --file AbC123 --apply
brandbook answer B1.1 "«Тайга» — сервис бронирования эко-туров"
brandbook answer B2.1 "#2F6B3B, #E9A23B"
brandbook answer B2.3 "тёплые"
brandbook next        # → B2.5
```

**Пользователь:** опция. Шрифты: заголовки Manrope, текст Inter. Радиусы мягкие.
Всё хватит.

**Агент:**

> Сохранил: тёмная тема — опция, Manrope + Inter, мягкие радиусы.
> Стоп-фраза получена — перехожу к генерации.
>
> **Итоговый бриф**
> | Группа | Поле | Значение |
> |---|---|---|
> | Бренд | Название | Тайга |
> | Цвет | Primary | #2F6B3B |
> | Цвет | Accent | #E9A23B |
> | Цвет | Нейтрали | warm |
> | Цвет | Тёмная тема | optional |
> | Типографика | Заголовки | Manrope |
> | Типографика | Текст | Inter |
> | Форма | Радиус | 0.875rem (soft) |
> | Доступность | Уровень | AA |
>
> **Допущения (assumed):** brand.references, button.motion, card.padding, storybook
> **Предупреждения:** нет
>
> Генерирую дизайн-систему…

```bash
brandbook answer B2.5 "опция"
brandbook answer B3.1 "Manrope"
brandbook answer B3.2 "Inter"
brandbook answer B4.1 "мягкие"
brandbook stop
brandbook generate
brandbook verify
```

**Результат `generate`:**

```
+ src/styles/globals.css               создан
+ src/lib/utils.ts                     создан
+ src/components/ui/button.tsx         создан
+ src/components/ui/input.tsx          создан
+ src/components/ui/field.tsx          создан
+ src/components/ui/card.tsx           создан
+ src/components/ui/badge.tsx          создан
+ src/components/ui/typography.tsx     создан
+ src/components/ui/color-palette.tsx  создан
+ src/components/ui/index.ts           создан
+ src/design-system/tokens.ts          создан
+ src/design-system/showcase.tsx       создан
+ docs/design-system.md                создан

Установить зависимости:
npm i class-variance-authority clsx tailwind-merge lucide-react @radix-ui/react-slot @radix-ui/react-label
npm i -D tailwindcss tw-animate-css
```

**Агент (DONE):**

> Готово: дизайн-система «Тайга» в src/. `brandbook verify` — без ошибок.
> Откройте витрину `src/design-system/showcase.tsx` (или `/design-system` в Next).
> Допущения, которые легко поменять: движение кнопок (darken), отступы карточек
> (normal). Правки: измените бриф (`brandbook brief --set …`) → `brandbook generate`.

---

## Что в этом примере важно

1. Каждый ответ пользователя сохранён **до** следующего вопроса.
2. Figma-импорт — до вопросов о цвете: спрашивается только недостающее.
3. Стоп-фраза обработана после сохранения остатка ответов («опция, шрифты…»).
4. SUMMARY — таблица + `assumed` + предупреждения, без новых вопросов.
5. DONE — дерево файлов, установка, витрина, допущения.
