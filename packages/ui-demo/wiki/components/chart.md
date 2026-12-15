---
slug: chart
title: "Chart"
category: "Данные"
summary: "Контейнер графика с централизованными цветами, подсказками и легендой."
exports: "ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle, ChartConfig"
---

## Установка

Пока пакет не опубликован в npm, соберите архив из монорепозитория и подключите стили библиотеки:

```bash
npm pack -w @trikern/ui
npm install /path/to/trikern-ui-0.1.0.tgz

# В точке входа приложения
import "@trikern/ui/styles.css"
```

## Пример

```tsx
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { ChartContainer, type ChartConfig } from "@trikern/ui"

const config = { activity: { label: "Активность", color: "var(--muted-foreground)" } } satisfies ChartConfig
const data = [{ month: "Янв", activity: 18 }, { month: "Фев", activity: 31 }]

export function ChartExample() {
  return (
    <ChartContainer config={config} className="h-56 w-full">
      <AreaChart data={data}><CartesianGrid vertical={false} /><XAxis dataKey="month" /><Area dataKey="activity" stroke="var(--color-activity)" fill="var(--color-activity)" fillOpacity={0.12} /></AreaChart>
    </ChartContainer>
  )
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- Экспорты модуля: `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartStyle`, `ChartConfig`.
- `ChartConfig` описывает серии: подпись (`label?`), иконку (`icon?`) и цвет (`color?`) либо цвета для светлой и тёмной темы (`theme`).

### Props компонентов

- `ChartContainer.config`: `ChartConfig`.
- `ChartTooltipContent.label?`: `any`.
- `ChartTooltipContent.hideLabel?`: `boolean`.
- `ChartTooltipContent.indicator?`: `"line" | "dot" | "dashed"`.
- `ChartTooltipContent.nameKey?`: `string`.
- `ChartTooltipContent.labelKey?`: `string`.
- `ChartLegendContent.hideIcon?`: `boolean`.
- `ChartLegendContent.nameKey?`: `string`.
- `ChartStyle.id`: `string`.
- `ChartStyle.config`: `ChartConfig`.

### Экспорты модуля

- `ChartContainer` — корневой компонент.
- `ChartTooltip` — дополнительный публичный экспорт этого модуля.
- `ChartTooltipContent` — дополнительный публичный экспорт этого модуля.
- `ChartLegend` — дополнительный публичный экспорт этого модуля.
- `ChartLegendContent` — дополнительный публичный экспорт этого модуля.
- `ChartStyle` — генератор CSS-переменных из конфигурации.
- `ChartConfig` — TypeScript-тип конфигурации цветовых серий.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
