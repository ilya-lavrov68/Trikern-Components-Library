import * as React from "react"
import {
  AltArrowDownIcon,
  ChecklistIcon,
  FolderIcon,
  SettingsIcon,
  UsersGroupRoundedIcon,
  WidgetIcon,
} from "@solar-icons/react/linear"
import {
  AspectRatio,
  Button,
  cn,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ScrollArea,
  Separator,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  Skeleton,
  Spinner,
} from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

const PEOPLE = [
  { name: "Иван Петров", role: "Администратор", badge: "АП" },
  { name: "Мария Соколова", role: "Дизайнер", badge: "МС" },
  { name: "Артём Лебедев", role: "Разработчик", badge: "АЛ" },
]

export default function LayoutPage() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid gap-8">
      <PageHeader
        title="Компоновка"
        hint="Sidebar, Item, Resizable, ScrollArea, Collapsible, AspectRatio, Spinner — каркас экрана"
      />

      <Demo
        title="Sidebar"
        note="боковая навигация: сворачивается в иконки, на узком экране — Sheet"
        code={`<SidebarProvider>
  <Sidebar>
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton isActive tooltip="Обзор">
          <WidgetIcon /><span>Обзор</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </Sidebar>
  <SidebarInset><SidebarTrigger /></SidebarInset>
</SidebarProvider>`}
      >
        <div className="overflow-hidden rounded-[var(--radius-item)] border border-border">
          <SidebarProvider className="min-h-80">
            <Sidebar className="h-80">
              <SidebarHeader>
                <SidebarTrigger />
                <span className="truncate text-base font-semibold">Проект «Север»</span>
              </SidebarHeader>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Работа</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton isActive tooltip="Обзор">
                        <WidgetIcon />
                        <span>Обзор</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton tooltip="Задачи">
                        <ChecklistIcon />
                        <span>Задачи</span>
                        <SidebarMenuBadge>4</SidebarMenuBadge>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton tooltip="Файлы">
                        <FolderIcon />
                        <span>Файлы</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
                <SidebarSeparator />
                <SidebarGroup>
                  <SidebarGroupLabel>Команда</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton tooltip="Участники">
                        <UsersGroupRoundedIcon />
                        <span>Участники</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarContent>
              <SidebarFooter>
                <SidebarMenuButton tooltip="Настройки">
                  <SettingsIcon />
                  <span>Настройки</span>
                </SidebarMenuButton>
              </SidebarFooter>
            </Sidebar>
            <SidebarInset className="gap-3 p-4">
              <div className="flex items-center gap-2">
                <SidebarTrigger className="md:hidden" />
                <span className="text-base text-muted-foreground">
                  Сверните панель кнопкой в её шапке или Cmd/Ctrl+B — подписи останутся у скринридера, а иконки получат подсказки.
                </span>
              </div>
            </SidebarInset>
          </SidebarProvider>
        </div>
      </Demo>

      <Demo
        title="Item"
        note="строка списка: медиа, текст, действия"
        code={`<ItemGroup>
  <Item variant="outline">
    <ItemMedia variant="icon">👤</ItemMedia>
    <ItemContent>
      <ItemTitle>Иван Петров</ItemTitle>
      <ItemDescription>Администратор</ItemDescription>
    </ItemContent>
    <ItemActions><Button size="sm">…</Button></ItemActions>
  </Item>
</ItemGroup>`}
      >
        <div className="grid gap-5">
          <ItemGroup>
            {PEOPLE.map((p) => (
              <Item key={p.name} variant="outline">
                <ItemMedia variant="icon">
                  <span className="text-nano font-semibold">{p.badge}</span>
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{p.name}</ItemTitle>
                  <ItemDescription>{p.role}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Button size="sm" variant="ghost">
                    Открыть
                  </Button>
                </ItemActions>
              </Item>
            ))}
          </ItemGroup>

          <div>
            <p className="mb-2 font-mono text-micro text-muted-foreground">с разделителями и align="start"</p>
            <ItemGroup className="rounded-[var(--radius-item)] border border-border">
              {PEOPLE.slice(0, 2).map((p, i) => (
                <React.Fragment key={p.name}>
                  {i > 0 && <ItemSeparator />}
                  <Item align="start" variant="default">
                    <ItemMedia variant="icon">
                      <span className="text-nano font-semibold">{p.badge}</span>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{p.name}</ItemTitle>
                      <ItemDescription>{p.role} с 2023 года, отвечает за дизайн-систему и документацию</ItemDescription>
                    </ItemContent>
                  </Item>
                </React.Fragment>
              ))}
            </ItemGroup>
          </div>
        </div>
      </Demo>

      <Demo
        title="ResizablePanelGroup"
        note="перетащите границу"
        code={`<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={30}>…</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel>…</ResizablePanel>
</ResizablePanelGroup>`}
      >
        <div className="h-40 overflow-hidden rounded-[var(--radius-item)] border border-border">
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={30} className="grid place-items-center p-3 text-center">
              <span className="text-micro text-muted-foreground">Код</span>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel className="grid place-items-center p-3 text-center">
              <span className="text-micro text-muted-foreground">Превью — тяните границу</span>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </Demo>

      <Demo
        title="ScrollArea"
        note="тонкий ползунок вместо системного"
        code={`<ScrollArea className="h-40"><div className="p-4">…</div></ScrollArea>`}
      >
        <ScrollArea className="h-40 rounded-[var(--radius-item)] border border-border">
          <div className="grid gap-3 p-4">
            {Array.from({ length: 12 }, (_, i) => (
              <p key={i} className="text-base">
                Строка {i + 1} — прокрутите область. Ползунок нарисован поверх контента и не сдвигает текст.
              </p>
            ))}
          </div>
        </ScrollArea>
      </Demo>

      <Demo
        title="Collapsible"
        note="один сворачиваемый блок"
        code={`<Collapsible open={open} onOpenChange={setOpen}>
  <CollapsibleTrigger asChild><Button variant="ghost">Подробнее</Button></CollapsibleTrigger>
  <CollapsibleContent>…</CollapsibleContent>
</Collapsible>`}
      >
        <Collapsible open={open} onOpenChange={setOpen} className="max-w-lg">
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="justify-between">
              Технические детали
              <AltArrowDownIcon
                aria-hidden
                className={cn(
                  "size-4 text-muted-foreground motion-safe:transition-transform",
                  open && "rotate-180",
                )}
              />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="mt-2 grid gap-2 rounded-[var(--radius-item)] border border-border bg-muted/40 p-3 text-base">
              <p>Высота измеряется через --radix-collapsible-content-height, поэтому длина текста не важна.</p>
              <p className="text-muted-foreground">Анимация отключается при prefers-reduced-motion.</p>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </Demo>

      <div className="grid gap-6 md:grid-cols-2">
        <Demo title="AspectRatio" note="пропорции без скачков вёрстки" code={`<AspectRatio ratio={16 / 9}>…</AspectRatio>`}>
          <div className="rounded-[var(--radius-item)] border border-border border-dashed p-3">
            <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-[var(--radius-item)] bg-muted">
              <div className="grid h-full w-full place-items-center text-base text-muted-foreground">16 : 9</div>
            </AspectRatio>
          </div>
        </Demo>

        <Demo title="Spinner" note="загрузка без формы результата" code={`<Spinner label="Сохраняем" />`}>
          <div className="grid gap-4">
            <div className="flex items-center gap-6">
              <Spinner size="sm" />
              <Spinner />
              <Spinner size="lg" />
            </div>
            <Separator />
            <Spinner label="Сохраняем изменения" />
          </div>
        </Demo>
      </div>

      <Demo title="Skeleton" note="будущая вёрстка вместо пустоты" code={`<Skeleton className="h-4 w-40" />`}>
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="grid gap-2">
            <Skeleton className="h-3 w-40" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      </Demo>
    </div>
  )
}
