import * as React from "react"
import { WidgetIcon, ListIcon } from "@solar-icons/react/linear"
import {
  Combobox,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  DatePicker,
  DateRangePicker,
  DataTable,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Kbd,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Typography,
} from "@trikern/ui"
import type { ColumnDef } from "@tanstack/react-table"

import { Demo, PageHeader } from "../lib/ui"

type Person = { name: string; role: string; tasks: number }

const COLUMNS: ColumnDef<Person>[] = [
  { accessorKey: "name", header: "Имя" },
  { accessorKey: "role", header: "Роль" },
  {
    accessorKey: "tasks",
    header: "Задач",
    cell: ({ row }) => <span className="font-mono tabular-nums">{row.original.tasks}</span>,
  },
]

const ROWS: Person[] = [
  { name: "Иван Петров", role: "Администратор", tasks: 12 },
  { name: "Мария Соколова", role: "Дизайнер", tasks: 7 },
  { name: "Артём Лебедев", role: "Разработчик", tasks: 21 },
  { name: "Ольга Смирнова", role: "Аналитик", tasks: 4 },
  { name: "Пётр Волков", role: "Тестировщик", tasks: 9 },
]

const OPTIONS = [
  { value: "ru", label: "Россия" },
  { value: "kz", label: "Казахстан" },
  { value: "by", label: "Беларусь" },
  { value: "am", label: "Армения" },
  { value: "ge", label: "Грузия" },
]

export default function AdvancedPage() {
  const [country, setCountry] = React.useState("ru")
  const [date, setDate] = React.useState<Date | undefined>(new Date(2025, 11, 12))
  const [range, setRange] = React.useState<{ from: Date | undefined; to?: Date } | undefined>()
  const [code, setCode] = React.useState("")
  const [volume, setVolume] = React.useState([60])
  const [dense, setDense] = React.useState(false)
  const [view, setView] = React.useState("grid")

  return (
    <div className="grid gap-8">
      <PageHeader
        title="Продвинутое"
        hint="Command, Combobox, DataTable, Calendar, OTP, Slider — когда простого поля уже не хватает"
      />

      <Demo
        title="Command"
        note="палитра команд и поиск"
        code={`<Command>
  <CommandInput placeholder="Поиск или команда…" />
  <CommandList>
    <CommandEmpty>Ничего не найдено</CommandEmpty>
    <CommandGroup heading="Действия">…</CommandGroup>
  </CommandList>
</Command>`}
      >
        {/* Обёртка задаёт только ширину: у surface="panel" своя кромка
            стекла и свой радиус — рамка здесь давала двойную рамку. */}
        <div className="max-w-md">
          <Command>
            <CommandInput placeholder="Поиск или команда…" />
            <CommandList>
              <CommandEmpty>Ничего не найдено</CommandEmpty>
              <CommandGroup heading="Действия">
                <CommandItem>
                  Сохранить
                  <CommandShortcut>
                    <Kbd>⌘</Kbd>
                    <Kbd>S</Kbd>
                  </CommandShortcut>
                </CommandItem>
                <CommandItem>
                  Опубликовать
                  <CommandShortcut>
                    <Kbd>⌘</Kbd>
                    <Kbd>↵</Kbd>
                  </CommandShortcut>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Перейти">
                <CommandItem>Настройки проекта</CommandItem>
                <CommandItem>Участники</CommandItem>
                <CommandItem>Журнал изменений</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </Demo>

      <Demo
        title="Combobox"
        note="выбор с поиском по списку"
        code={`<Combobox options={options} value={country} onChange={setCountry} />`}
      >
        <div className="grid max-w-sm gap-3">
          <Combobox
            options={OPTIONS}
            value={country}
            onChange={setCountry}
            placeholder="Выберите страну"
            searchPlaceholder="Найти страну…"
          />
          <p className="text-micro text-muted-foreground">
            Выбрано: <code className="font-mono">{country}</code> — выберите другой вариант или наберите «арм».
          </p>
        </div>
      </Demo>

      <Demo
        title="DataTable"
        note="сортировка и фильтр"
        code={`<DataTable columns={columns} data={rows} searchKey="name" />`}
      >
        <DataTable columns={COLUMNS} data={ROWS} searchKey="name" pageSize={5} />
      </Demo>

      <Demo
        title="DatePicker / DateRangePicker"
        note="календарь в поповере, локаль ru"
        code={`<DatePicker value={date} onChange={setDate} />
<DateRangePicker value={range} onChange={setRange} />`}
      >
        <div className="grid max-w-md gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <span className="text-micro text-muted-foreground">Одна дата</span>
            <DatePicker value={date} onChange={setDate} />
          </div>
          <div className="grid gap-2">
            <span className="text-micro text-muted-foreground">Период</span>
            <DateRangePicker value={range} onChange={setRange} />
          </div>
        </div>
      </Demo>

      <Demo
        title="InputOTP"
        note="одноразовый код"
        code={`<InputOTP maxLength={6} value={code} onChange={setCode}>…</InputOTP>`}
      >
        <div className="grid gap-3">
          <InputOTP maxLength={6} value={code} onChange={setCode}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <p className="text-micro text-muted-foreground">
            {code.length === 6 ? `Код введён: ${code}` : `Введено ${code.length} из 6 — ячейки переключаются сами`}
          </p>
        </div>
      </Demo>

      <div className="grid gap-6 md:grid-cols-2">
        <Demo title="Slider" note="пропорция, а не точное число" code={`<Slider value={volume} onValueChange={setVolume} />`}>
          <div className="grid gap-3">
            <Slider value={volume} onValueChange={setVolume} max={100} step={1} aria-label="Громкость" />
            <span className="font-mono text-micro text-muted-foreground">Громкость: {volume[0]}%</span>
          </div>
        </Demo>

        <Demo title="Select" note="один язык выбора — Radix, без нативных контролов" code={`<Select defaultValue="ru">\n  <SelectTrigger aria-label="Язык" />\n</Select>`}>
          <div className="grid max-w-xs gap-2">
            <Select defaultValue="ru">
              <SelectTrigger aria-label="Язык">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ru">Русский</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-micro text-muted-foreground">
              В дизайн-системе один select — тот, что принадлежит бренду.
            </span>
          </div>
        </Demo>
      </div>

      <Demo title="Toggle / ToggleGroup" note="состояние действия, а не настройки" code={`<ToggleGroup type="single" value={view} onValueChange={setView}>…</ToggleGroup>`}>
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Toggle pressed variant="outline" aria-label="Жирный">
              <strong>Ж</strong>
            </Toggle>
            <Toggle variant="outline" aria-label="Курсив">
              <em>К</em>
            </Toggle>
            <Toggle variant="outline" aria-label="Подчёркнутый">
              <u>Ч</u>
            </Toggle>
            <Separator />
            <ToggleGroup type="single" value={view} onValueChange={(v) => v && setView(v)}>
              <ToggleGroupItem value="grid" aria-label="Сетка">
                <WidgetIcon aria-hidden />
              </ToggleGroupItem>
              <ToggleGroupItem value="list" aria-label="Список">
                <ListIcon aria-hidden />
              </ToggleGroupItem>
            </ToggleGroup>
            <span className="font-mono text-micro text-muted-foreground">view: {view}</span>
          </div>
          <div className="flex items-center gap-2 text-base">
            <Switch checked={dense} onCheckedChange={setDense} id="dense" />
            <label htmlFor="dense" className="text-muted-foreground">
              Плотный режим — это настройка, поэтому Switch, а не Toggle
            </label>
          </div>
        </div>
      </Demo>

      <Demo
        title="Tabs"
        note="разные представления одного объекта"
        code={`<Tabs defaultValue="preview">…</Tabs>`}
      >
        <Tabs defaultValue="preview">
          <TabsList>
            <TabsTrigger value="preview">Превью</TabsTrigger>
            <TabsTrigger value="code">Код</TabsTrigger>
            <TabsTrigger value="history">История</TabsTrigger>
          </TabsList>
          <TabsContent value="preview">
            <Typography variant="body" className="text-muted-foreground">
              Tabs переключают представление, не меняя маршрут. Для разных страниц нужны ссылки, а не Tabs.
            </Typography>
          </TabsContent>
          <TabsContent value="code">
            <pre className="overflow-x-auto rounded-[var(--radius-item)] border border-border bg-muted/50 p-3 text-micro">
              <code>{`<Tabs defaultValue="preview">\n  <TabsList>…</TabsList>\n</Tabs>`}</code>
            </pre>
          </TabsContent>
          <TabsContent value="history">
            <Typography variant="body" className="text-muted-foreground">
              История изменений проекта.
            </Typography>
          </TabsContent>
        </Tabs>
      </Demo>
    </div>
  )
}

function Separator() {
  return <span className="mx-1 h-5 w-px bg-border" aria-hidden />
}
