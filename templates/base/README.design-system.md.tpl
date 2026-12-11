# {{brand.name}} — Design System

{{brand.description}}

Дизайн-система сгенерирована из брендбука (`brandbook`). Стек: React, TypeScript, Tailwind v{{tech.tailwind}}{{#if tech.tailwind === 4}}, shadcn/ui-совместимые токены{{/if}}.

## Установка

```bash
{{installCmd}}
```

Шрифты: {{typography.heading}} / {{typography.body}}{{#if typography.mono}}, {{typography.mono}}{{/if}}.

## Подключение

```ts
// точка входа приложения
import "./styles/globals.css"
```

```tsx
import { Button, Card, CardHeader, CardTitle, Field, Input, Typography } from "@/components/ui"
```

## Что внутри

| Файл | Назначение |
|---|---|
| `styles/globals.css` | Токены (oklch) + маппинг в Tailwind-утилиты |
| `lib/utils.ts` | `cn()` |
| `components/ui/button.tsx` | Кнопка: {{button.variantsList}} |
| `components/ui/input.tsx` | Поле ввода ({{input.style}}) |
| `components/ui/field.tsx` | Label + Input + helper/error |
| `components/ui/card.tsx` | Карточка: {{card.variantsList}} |
| `components/ui/typography.tsx` | Текстовые стили |
| `components/ui/badge.tsx` | Бейджи |
| `components/ui/color-palette.tsx` | Палитра токенов |
| `components/ui/index.ts` | Публичный экспорт |
| `design-system/showcase.tsx` | Страница-витрина |

{{#if tech.showcase}}
## Витрина

{{#if tech.framework === "next"}}
Доступна по адресу `/design-system` (файл `app/design-system/page.tsx`).
{{else}}
Подключите в роутере: `import DesignSystemShowcase from "@/design-system/showcase"`.
{{/if}}
{{/if}}

## Токены

Цвета заданы в `oklch` (единая светимость, предсказуемые вариации). Семантические имена — контракт shadcn/ui: `--background`, `--foreground`, `--primary`, `--muted-foreground`, `--border` и т.д.
Палитра бренда — `--brand-50 … --brand-950` (утилиты `bg-brand-100`).

## Предупреждения генератора

{{#if warningsList}}
{{#each warningsList}}
- {{this}}
{{/each}}
{{else}}
Нет.
{{/if}}

## Правки

1. Токены — в `globals.css`; компоненты — обычные файлы, переопределяйте как хотите.
2. Хотите перегенерировать: `npx brandbook generate --force` (старые файлы уйдут в `.brandbook/backup/`).
