---
slug: table
title: "Table"
category: "Данные"
summary: "Семантическая таблица без встроенной логики сортировки."
exports: "Table, TableBody, TableCaption, TableCell, TableEmpty, TableFooter, TableHead, TableHeader, TableLoading, TableRow, TableDensity"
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@trikern/ui"

export function TableExample() {
  return (
    <Table><TableHeader><TableRow><TableHead>Участник</TableHead><TableHead>Роль</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Анна</TableCell><TableCell>Дизайнер</TableCell></TableRow><TableRow><TableCell>Илья</TableCell><TableCell>Инженер</TableCell></TableRow></TableBody></Table>
  )
}
```

## Варианты

Вариации и режимы задаются props экспортируемых частей:

- `Table.density?`: `"compact" | "normal" | "relaxed"`.

## API

- Экспорты модуля: `Table`, `TableBody`, `TableCaption`, `TableCell`, `TableEmpty`, `TableFooter`, `TableHead`, `TableHeader`, `TableLoading`, `TableRow`.

### Props компонентов

- `Table.containerClassName?`: `string`.
- `Table.density?`: `"compact" | "normal" | "relaxed"`.
- `Table.stickyHeader?`: `boolean`; `TableDensity` — экспортированный union `"compact" | "normal" | "relaxed"` для prop `density`.
- `TableEmpty.colSpan`: `number`.
- `TableEmpty.title?`: `ReactNode`.
- `TableEmpty.description?`: `ReactNode`.
- `TableEmpty.icon?`: `ReactNode`.
- `TableLoading.columns?`: `number`.
- `TableLoading.rows?`: `number`.

### Экспорты модуля

- `Table` — корневой компонент.
- `TableBody` — тело содержимого.
- `TableCaption` — подпись.
- `TableCell` — ячейка таблицы.
- `TableEmpty` — пустое состояние.
- `TableFooter` — подвал.
- `TableHead` — заголовок столбца.
- `TableHeader` — шапка.
- `TableLoading` — состояние загрузки.
- `TableRow` — строка таблицы.
- `TableDensity` — TypeScript union режимов плотности таблицы.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
