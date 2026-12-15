---
slug: data-table
title: "DataTable"
category: "Данные"
summary: "Таблица с поиском, сортировкой и постраничной навигацией."
exports: "DataTable, DataTableProps"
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
import { DataTable } from "@trikern/ui"
import type { ColumnDef } from "@tanstack/react-table"

type Person = { name: string; role: string }
const columns: ColumnDef<Person>[] = [
  { accessorKey: "name", header: "Имя" },
  { accessorKey: "role", header: "Роль" },
]
const data: Person[] = [{ name: "Анна", role: "Дизайнер" }]

export function DataTableExample() {
  return <DataTable columns={columns} data={data} searchKey="name" />
}
```

## Варианты

Собственных props `variant` и `size` у модуля нет; настраивайте поведение через API, перечисленный ниже.

## API

- `columns: ColumnDef<TData, TValue>[]` и `data: TData[]` обязательны; `DataTableProps<TData, TValue>` задаёт типизированные строки и колонки.
- `searchKey?: string` включает фильтр по столбцу; `searchPlaceholder?: string`, `pageSize?: number` (по умолчанию 10) и `className?: string` настраивают поиск и отображение.

### Экспорты модуля

- `DataTable` — корневой компонент.
- `DataTableProps` — generic TypeScript-тип props таблицы.

## Доступность

Сохраняйте семантическую роль элемента, видимый фокус и достаточный текстовый контраст. Иконкам без текста задавайте доступное имя.
