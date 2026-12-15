import * as React from "react"
import { LetterIcon } from "@solar-icons/react/linear"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Badge,
  Button,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
  Separator,
} from "@trikern/ui"
import type { ChartConfig } from "@trikern/ui"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { Demo, PageHeader } from "../lib/ui"

const CHART_DATA = [
  { month: "Июл", revenue: 128000, users: 820 },
  { month: "Авг", revenue: 142000, users: 910 },
  { month: "Сен", revenue: 138000, users: 1040 },
  { month: "Окт", revenue: 171000, users: 1180 },
  { month: "Ноя", revenue: 196000, users: 1320 },
  { month: "Дек", revenue: 214000, users: 1470 },
]

const CHART_CONFIG = {
  revenue: { label: "Выручка", color: "var(--primary)" },
  users: { label: "Пользователи", color: "var(--chart-2)" },
} satisfies ChartConfig

const SLIDES = [
  { title: "Бренд", body: "Логотип дизайнера встроен как есть — цвета не нормализуются." },
  { title: "Токены", body: "Акцент #1957FB финальный, шкала построена вокруг него." },
  { title: "Компоненты", body: "73 компонента: от Button до Trace для агентов." },
]

export default function ShowcasePage() {
  const [chart, setChart] = React.useState<"revenue" | "users">("revenue")

  return (
    <div className="grid gap-8">
      <PageHeader
        title="Витрина"
        hint="Chart, Carousel, Empty, Menubar, ContextMenu, AlertDialog — тяжёлые и «десктопные» компоненты"
      />

      <Demo
        title="Chart"
        note="recharts + брендовые цвета из config"
        code={`<ChartContainer config={config} className="h-64 w-full">
  <AreaChart data={data}>
    <ChartTooltip content={<ChartTooltipContent />} />
    <Area dataKey="revenue" fill="var(--color-revenue)" />
  </AreaChart>
</ChartContainer>`}
      >
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant={chart === "revenue" ? "default" : "outline"} onClick={() => setChart("revenue")}>
              Выручка
            </Button>
            <Button size="sm" variant={chart === "users" ? "default" : "outline"} onClick={() => setChart("users")}>
              Пользователи
            </Button>
            <Separator orientation="vertical" className="h-5" />
            <span className="text-micro text-muted-foreground">
              Наведите на график — подписи берутся из config, а не хардкодятся
            </span>
          </div>

          <ChartContainer config={CHART_CONFIG} className="h-64 w-full">
            <AreaChart data={CHART_DATA} margin={{ left: 0, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-revenue)" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="var(--color-revenue)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                dataKey={chart}
                type="monotone"
                fill={chart === "revenue" ? "url(#fillRevenue)" : "var(--color-users)"}
                fillOpacity={chart === "revenue" ? 1 : 0.15}
                stroke={`var(--color-${chart})`}
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </Demo>

      <Demo
        title="Carousel"
        note="embla: свайп, инерция, зацикливание"
        code={`<Carousel opts={{ loop: true }}>
  <CarouselContent>
    <CarouselItem className="md:basis-1/2">…</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`}
      >
        <Carousel opts={{ loop: true }} className="mx-12 max-w-xl">
          <CarouselContent>
            {SLIDES.map((s, i) => (
              <CarouselItem key={s.title}>
                <div className="grid h-36 place-items-center rounded-[var(--radius-item)] border border-border bg-muted/40 p-6 text-center">
                  <div>
                    <Badge variant="outline" className="mb-2">
                      слайд {i + 1}
                    </Badge>
                    <p className="font-heading text-base font-bold">{s.title}</p>
                    <p className="mt-1 text-base text-muted-foreground">{s.body}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Demo>

      <Demo
        title="Empty"
        note="пустое состояние объясняет и предлагает действие"
        code={`<Empty>
  <EmptyHeader>
    <EmptyTitle>Пока ни одной задачи</EmptyTitle>
    <EmptyDescription>Создайте первую — она появится здесь.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>Новая задача</Button></EmptyContent>
</Empty>`}
      >
        <div className="grid gap-4 rounded-[var(--radius-item)] border border-border border-dashed">
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <LetterIcon aria-hidden />
              </EmptyMedia>
              <EmptyTitle>Пока ни одной задачи</EmptyTitle>
              <EmptyDescription>Создайте первую — она появится здесь.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button>Новая задача</Button>
              <Button variant="ghost">Импортировать</Button>
            </EmptyContent>
          </Empty>
        </div>
      </Demo>

      <Demo
        title="Menubar"
        note="меню приложения, не навигация сайта"
        code={`<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Файл</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Открыть… <MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`}
      >
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>Файл</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Открыть… <MenubarShortcut>⌘O</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Сохранить <MenubarShortcut>⌘S</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem variant="destructive">Удалить проект</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Правка</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Отменить <MenubarShortcut>⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>Повторить</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Вид</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Полноэкранный режим</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </Demo>

      <div className="grid gap-6 md:grid-cols-2">
        <Demo title="ContextMenu" note="правый клик" code={`<ContextMenuTrigger>Правый клик</ContextMenuTrigger>`}>
          <ContextMenu>
            <ContextMenuTrigger className="grid h-32 place-items-center rounded-[var(--radius-item)] border border-border border-dashed text-base text-muted-foreground">
              Правый клик по этой области
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuLabel>Действия</ContextMenuLabel>
              <ContextMenuItem>
                Копировать <ContextMenuShortcut>⌘C</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Вставить <ContextMenuShortcut>⌘V</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive">Удалить</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </Demo>

        <Demo title="AlertDialog" note="необратимое действие" code={`<AlertDialogAction>Удалить</AlertDialogAction>`}>
          <div className="grid gap-3">
            <p className="text-base text-muted-foreground">
              Не закрывается кликом мимо и по Esc, фокус стартует на «Отмена» — удаление не подтвердится случайно.
            </p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Удалить проект</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Удалить проект «Север»?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Все данные, файлы и история будут удалены. Восстановить не получится.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Отмена</AlertDialogCancel>
                  <AlertDialogAction className="bg-destructive text-white hover:bg-destructive/90">
                    Удалить
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </Demo>
      </div>
    </div>
  )
}
