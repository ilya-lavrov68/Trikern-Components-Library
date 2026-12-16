---
name: trikern-ui-components
description: Использование пакета @trikern/ui — готовой дизайн-системы Trikern (73 компонента на React + Tailwind v4, токены, логотип, WebGL2-шейдер). Инструкции по установке локально, подключению CSS, правилам импорта и типовым ошибкам. Использовать, когда нужно собрать интерфейс на компонентах Trikern, добавить экран/форму/таблицу в приложение Trikern, или когда у пользователя ошибка «стили не применились» / «not exported» / компонент упал в Next.js.
license: MIT
---

# @trikern/ui — как использовать

Ты собираешь интерфейс из **готовых компонентов** пакета `@trikern/ui`. Не пиши
`<div>` с ручными стилями там, где есть компонент. Не копируй код компонентов
в проект — они уже есть в пакете.

> Это **не** генератор. Генерации из шаблонов больше нет: пакет
> `trikern-brandbook` удалён, компоненты написаны руками. Здесь — готовая
> система Trikern, и §8 описывает, как менять её исходник.

## 0. Железные правила

1. **Проверь, опубликован ли пакет.** На момент написания его в npm нет —
   `npm i @trikern/ui` вернёт 404, ставится тарболлом (см. §1). Перед тем как
   советовать `npm i @trikern/ui`, выполни `npm view @trikern/ui version`:
   если вернулась версия — пакет опубликован, ставь из реестра; если 404 —
   тарболл.
2. **CSS обязателен.** Без `import "@trikern/ui/styles.css"` все компоненты
   отрисуются без стилей. Это самая частая ошибка — проверяй её первой.
3. **`@import "tailwindcss"` строго до** `@trikern/ui/styles.css`. Наоборот нельзя.
4. **Не удаляй `@source` из `styles.css`.** Tailwind v4 не сканирует
   `node_modules`; без `@source` пакет не сгенерирует классы своих вариантов.
5. **Только существующие экспорты.** Не выдумывай `Button.Primary`,
   `<Modal/>`, `<Select.Option/>` — полный список в §4. Несуществующий импорт
   даёт `undefined` в рантайме или ошибку сборки.
6. **Композиция — через `asChild`** у Radix-триггеров (`DialogTrigger`,
   `SheetTrigger`, `TooltipTrigger`, `DropdownMenuTrigger`, `PopoverTrigger`),
   а не вложением.
7. **Иконки — `@solar-icons/react`**, стиль `linear`, импорт из подпути
   `@solar-icons/react/linear` (уже в зависимостях пакета). Не тяни другую
   иконочную библиотеку.

## 1. Установка

Проверь окружение прежде чем советовать: Node ≥ 18, React 18/19, Tailwind v4.

```bash
# Способ А — тарболл (надёжный, работает всегда)
# взять файл packages/ui/trikern-ui-0.1.0.tgz из этого репозитория
npm i ./путь/до/trikern-ui-0.1.0.tgz

# Способ Б — напрямую из git (если у пользователя есть доступ к репо)
npm i git+https://github.com/ilya-lavrov68/Trikern-Components-Library.git#<branch>
```

**Ловушка git-установки:** `npm i github:…` ставит **корневой** пакет
монорепозитория, а не `@trikern/ui`. Синтаксис подпакета
(`#branch&path:packages/ui`) npm не поддерживает. Для пакета компонентов
рабочий вариант — только тарболл. Если пользователь хочет устанавливать из
git без тарболла, скажи прямо: сейчас это не поддерживается, нужна
публикация в npm или тарболл.

Если после установки пакет «не обновился» — npm отдаёт закэшированный тарболл
той же версии. Лечится `npm cache clean --force` или сменой версии.

## 2. Подключение

```css
/* app/globals.css */
@import "tailwindcss";
@import "tw-animate-css";
@import "@trikern/ui/styles.css";   /* обязательно; после tailwindcss */
```

`tw-animate-css` нужен для анимаций оверлеев (Radix). Если его нет — оверлеи
работают, но без анимаций появления.

```tsx
// любой клиентский компонент
import { Button, Card, CardHeader, CardTitle, CardContent } from "@trikern/ui";
```

Тёмная тема — класс `.dark` **или** `data-theme="dark"` на `<html>`:
оба варианта поддержаны в CSS. Переключай класс, не пересобирай токены.

### Next.js (App Router)

- `styles.css` импортируй в `app/globals.css`, а не в layout как JS-импорт.
- 22 компонента помечены `"use client"` — их можно рендерить из серверных
  компонентов, граница клиента ставится автоматически.
- **`<Toaster/>` и Radix-порталы рендерятся только на клиенте.** В SSR их нет —
  это нормально, уведомления появляются после гидрации. Не оборачивай `<Toaster/>`
  в проверки `typeof window` — он сам это делает.
- `BrandShader` требует WebGL2; без него обёртка рисует CSS-приближение из
  токенов `--shader-*`. Проп `paused` **не рендерит** канвас вовсе — это способ
  сделать статичный SSR-снапшот.

## 3. Чего не делать

| Нельзя | Почему | Как надо |
|---|---|---|
| `import Button from "@trikern/ui"` | экспортов по умолчанию нет | `import { Button } from …` |
| `import … from "@trikern/ui/src/…"` | `exports` закрывает внутренности | импортируй из корня |
| `npm i @trikern/ui` | 404, пакета в реестре нет | тарболл / git |
| Свой `<div className="rounded-lg border p-4">` вместо `Card` | разъедется с брендом | `Card` + части |
| `style={{ background: "#1957FB" }}` | хардкод мимо токенов | `bg-primary`, `bg-accent-active` |
| Правка `dist/styles.css` руками | перезапишется сборкой | правь `src/styles.css` |
| Свой `cn()` / `clsx` сверх пакета | дублирование | `import { cn } from "@trikern/ui"` |

## 4. Что есть

Машинный контракт токенов — в [`DESIGN.md`](../DESIGN.md) в корне репозитория
(YAML: цвета двух тем, типографика, радиусы, отступы, движение, компоненты);
проверяется `npx @google/design.md lint DESIGN.md`.

Перед сдачей вёрстки — `npm run scan`: вендоренный сканер признаков ИИ
(`scripts/avoid-ai-design/detect.mjs`, MIT). Осознанный случай помечай в
коде `avoid-ai-design-ignore: <ID>` (или `-ignore-file` для файла), а не
отключай правило. Прозу и витрину он не читает — заголовки и CTA проверяй
глазами по `ANTI-SLOP.md`.

**326 экспортов** (проверено тестом против исходников): по группам ниже,
источник — `packages/ui/src/index.ts`. В длинных семействах перечислены
все части (Dialog* — 13 имён), а не «+Trigger, Content…».

```ts
// База
Button, buttonVariants, fieldBase, fieldStates, Input, inputVariants, InputGroup,
InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea, Label, Field, Card,
CardMedia, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter,
cardVariants, Badge, badgeVariants, Typography, typographyVariants, ColorPalette, Swatch,
Separator, Kbd, KbdGroup, AspectRatio, Skeleton, SkeletonGroup, Spinner, Avatar, AvatarFallback,
AvatarImage, Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent, Item,
ItemGroup, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemSeparator,
ScrollArea, ScrollBar, ResizablePanelGroup, ResizablePanel, ResizableHandle
// Бренд
BRAND_MARK_VARIANTS, BrandMark, squirclePath, BRAND_MARK_SURFACES, BrandShader,
BRAND_SHADER_CONFIG, BrandSection
// Оверлеи
Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader,
DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, dialogContentVariants,
dialogIconVariants, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay,
AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger, alertDialogContentVariants, Sheet,
SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay,
SheetPortal, SheetTitle, SheetTrigger, sheetVariants, Drawer, DrawerClose, DrawerContent,
DrawerDescription, DrawerFooter, DrawerHeader, DrawerOverlay, DrawerPortal, DrawerTitle,
DrawerTrigger, Popover, PopoverAnchor, PopoverContent, PopoverTrigger, HoverCard,
HoverCardTrigger, HoverCardContent, Tooltip, TooltipArrow, TooltipContent, TooltipProvider,
TooltipTrigger, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup,
DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup,
DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub,
DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, ContextMenu,
ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem,
ContextMenuLabel, ContextMenuPortal, ContextMenuRadioGroup, ContextMenuRadioItem,
ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent,
ContextMenuSubTrigger, ContextMenuTrigger, Menubar, MenubarCheckboxItem, MenubarContent,
MenubarGroup, MenubarItem, MenubarLabel, MenubarMenu, MenubarPortal, MenubarRadioGroup,
MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent,
MenubarSubTrigger, MenubarTrigger, Toast, ToastAction, ToastClose, ToastDescription,
ToastProvider, ToastTitle, ToastViewport, toastVariants, useToast, Toaster, toast, Command,
CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
CommandSeparator, CommandShortcut
// Навигация
Tabs, TabsContent, TabsList, TabsTrigger, Breadcrumb, BreadcrumbList, BreadcrumbItem,
BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, Pagination,
PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext,
PaginationPrevious, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator,
NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger,
NavigationMenuViewport, navigationMenuTriggerStyle, Sidebar, SidebarContent, SidebarContext,
SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu,
SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarSeparator,
SidebarTrigger, useSidebar, Collapsible, CollapsibleTrigger, CollapsibleContent,
DirectionProvider, useDirection, Carousel, CarouselContent, CarouselItem, CarouselPrevious,
CarouselNext
// Формы
Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger,
SelectValue, NativeSelect, NativeSelectOptGroup, NativeSelectOption, Combobox, Checkbox, Switch,
RadioGroup, RadioGroupItem, Textarea, InputOTP,
InputOTPGroup, InputOTPSlot, InputOTPSeparator, Slider, Toggle, toggleVariants, ToggleGroup,
ToggleGroupItem, ButtonGroup, ButtonGroupSeparator, Calendar, ru, DatePicker, DateRangePicker,
Choice, ChoiceGroup, Questionnaire, Accordion, AccordionContent, AccordionItem, AccordionTrigger
// Данные
Table, TableBody, TableCaption, TableCell, TableEmpty, TableFooter, TableHead, TableHeader,
TableLoading, TableRow, DataTable, ChartContainer, ChartTooltip, ChartTooltipContent,
ChartLegend, ChartLegendContent, ChartStyle, useChart, Progress, Trace, TraceHeader, TraceStep,
CodeBlock
// Отклик
Alert, AlertDescription, AlertTitle, alertVariants, ErrorState
// Чат
Bubble, BubbleContent, BubbleMeta, Message, MessageGroup, MessageAvatar, MessageBody,
MessageHeader, MessageAuthor, MessageTime, Attachment, AttachmentGroup, Marker, MessageScroller
// Утилиты
cn, tokens
```

## 5. API, которое чаще всего нужно

### Button
```tsx
<Button variant="default" size="md">Сохранить</Button>
```
- variant: `default` `secondary` `outline` `ghost` `link` `destructive`
- size: `sm` `md` `lg` `icon`
- `fullWidth` | `asChild`

### Field — правильный способ собирать формы
```tsx
<Field label="Email" helperText="Рабочая почта" required>
  <Input type="email" placeholder="you@trikern.com" />
</Field>
<Field label="Проект" error="Название занято">
  <Input defaultValue="Line Launcher" />
</Field>
```
`Field` сам связывает label → control, ставит `aria-invalid` и
`aria-describedby`, ошибка получает `role="alert"`. Не собирай это вручную.
Дочерний элемент обязан принимать `id`, `aria-invalid`, `aria-describedby`
(`Input`, `Textarea`, `NativeSelect`, `Select`-триггер — подходят).

### InputGroup и NativeSelect
```tsx
<label htmlFor="domain">Домен</label>
<InputGroup>
  <InputGroupInput id="domain" defaultValue="acme" />
  <InputGroupAddon align="inline-end">
    <InputGroupText>.trikern.com</InputGroupText>
  </InputGroupAddon>
</InputGroup>

<NativeSelect aria-label="Роль" defaultValue="designer">
  <NativeSelectOption value="designer">Дизайнер</NativeSelectOption>
  <NativeSelectOption value="engineer">Инженер</NativeSelectOption>
</NativeSelect>
```
`InputGroup` объединяет контрол и addon; addon размещайте после контрола в DOM,
даже когда визуально он слева. Берите `NativeSelect` для коротких списков и
системного мобильного picker'а; для поиска и сложной навигации используйте
Radix `Select`.

### Card
```tsx
<Card variant="default" padding="normal">
  <CardHeader>
    <CardTitle>Заголовок</CardTitle>
    <CardDescription>Описание</CardDescription>
    <CardAction><Badge>новое</Badge></CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter><Button>Действие</Button></CardFooter>
</Card>
```
- variant: `default` `interactive` (кликабельная) `featured` (акцент) `media`
- padding: `compact` `normal` `spacious`

### Sheet — боковая панель
```tsx
<Sheet>
  <SheetTrigger asChild><Button variant="outline">Открыть</Button></SheetTrigger>
  <SheetContent side="right" size="default">
    <SheetHeader>
      <SheetTitle>Настройки</SheetTitle>
      <SheetDescription>Компактная панель</SheetDescription>
    </SheetHeader>
    …
    <SheetFooter><SheetClose asChild><Button>Готово</Button></SheetClose></SheetFooter>
  </SheetContent>
</Sheet>
```
- side: `right` `left` `top` `bottom`; size: `compact` `default` `wide` `fullscreen`

### Sidebar — навигация приложения
```tsx
<SidebarProvider>
  <Sidebar>                      {/* collapsible="icon" | "offcanvas", side="left" | "right" */}
    <SidebarHeader><SidebarTrigger /></SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Работа</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive tooltip="Обзор">
              <WidgetIcon /><span>Обзор</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset><PageContent /></SidebarInset>
</SidebarProvider>
```
- Ширина 240px, свёрнутая — 56px; `collapsible="offcanvas"` уезжает целиком. На экране < 768px панель сама становится Sheet.
- Cmd/Ctrl+B переключает панель (в полях ввода клавишу не перехватывает).
- В свёрнутом виде подпись прячется визуально, но остаётся для скринридера: оборачивай её в `<span>`. `tooltip` показывает подсказку у иконки (TooltipProvider уже внутри).
- `asChild` — чтобы пунктом была ссылка `<a href>`; `useSidebar()` — если состояние нужно своему контролу.
- `SidebarMenuBadge` — счётчик справа; в свёрнутом виде тоже скрыт визуально.

### Table + состояния
```tsx
<Table>
  <TableHeader><TableRow><TableHead>Имя</TableHead></TableRow></TableHeader>
  <TableBody>{rows}</TableBody>
</Table>

{loading && <Table><TableLoading columns={4} rows={3} /></Table>}
{!rows.length && <Table><TableEmpty colSpan={4} title="Пусто" /></Table>}
```
`TableLoading` — скелетон-строки (заголовки остаются). `TableEmpty` — пустое
состояние. Горизонтальная прокрутка уже на обёртке — не добавляй свою.

### Progress
```tsx
<Progress value={68} showValue label="Загрузка" />
<Progress value={null} label="В процессе" />   // неопределённый
```

### Typography
```tsx
<Typography variant="h2">Заголовок</Typography>
```
variant: `display` `h1` `h2` `h3` `h4` `lead` `body` `small` `muted` `caption` `code` `blockquote`

### Toast
```tsx
// в корне приложения один раз:
import { Toaster } from "@trikern/ui";
<Toaster />

// где нужно:
import { toast } from "@trikern/ui";
toast.success("Сохранено", { description: "Изменения применены" });
```

### BrandShader / BrandMark
```tsx
// фон-шейдер на всю секцию
<BrandSection glass intro>
  <h1 className="text-white">Заголовок</h1>
</BrandSection>

// императивно: intro() и emphasize()
const ref = React.useRef<BrandShaderHandle>(null);
<BrandShader ref={ref} background={false} themeBackground introOnMount paused={false} />
ref.current?.emphasize();
```
Конфиг градиента — share-строка из https://hazeglow.dev/generator (`#c=…`),
лежит в `brand-shader.tsx` как `HAZEGLOW_SHARE` и разворачивается `decodeConfig`;
поля руками не пишутся — другая строка из генератора. Пропсы `BrandShader`:
`grain`, `speed`, `background` (фиксирует канвас на весь экран),
`themeBackground` (использует `--background` активной темы), `introOnMount`,
`paused`. Ref даёт
`{ intro(), emphasize() }`. `<BrandMark variant="brand|dark|light|mono|outline"
size={40} withWordmark />` — логотип-сквиркл, векторный, без растра.

### Оверлеи — общее правило
```tsx
<Dialog>
  <DialogTrigger asChild><Button>Открыть</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader><DialogTitle>…</DialogTitle><DialogDescription>…</DialogDescription></DialogHeader>
    <DialogFooter><DialogClose asChild><Button variant="ghost">Отмена</Button></DialogClose></DialogFooter>
  </DialogContent>
</Dialog>
```
`DropdownMenu` открывается по **pointerdown**, а не click — в тестах
используй `fireEvent.pointerDown`, иначе меню не откроется.

## 6. Токены и бренд

Не хардкодь цвета. Утилиты Tailwind: `bg-primary`, `text-muted-foreground`,
`border-border`, `bg-accent-active`, `bg-success/15`, `ring-ring`,
`rounded-[var(--radius-item)]`, `font-heading`. Опциональные пресеты включаются
на `<html>`: `data-accent="violet|forest"`, `data-shape="sharp|soft"`; без
атрибутов остаётся бренд Trikern. Они меняют CSS-токены, не компоненты.

| Токен | Значение |
|---|---|
| `--primary` / `bg-primary` | `#1957FB` (обе темы) |
| `--accent-active` | `#487AFF` |
| `--background` | светлая `oklch(0.973 0.003 264)`, тёмная `oklch(0 0 0)` |
| `--success` `--warning` `--destructive` `--info` | светлая `oklch(0.44 0.132 152)` `oklch(0.465 0.118 72)` `oklch(0.46 0.194 25.5)` `oklch(0.47 0.148 264)`, тёмная — свои (0.74–0.80) |
| радиусы | micro 4, control 8, item 12, inner 16, panel 20, pill 9999; вложенные концентричны (внутренний = внешний − отступ) |

Для JS (графики, canvas) — `import { tokens } from "@trikern/ui/tokens"`:
`tokens.color.primary`, `tokens.color.scales.primary[600]`, `tokens.shape.radius`,
`tokens.a11y.level`.

**Радиусы по ролям:** button = pill, input = control, card = item.
Не заменяй `rounded-md` на произвольные значения — используй роли.

Свои классы поверх компонента — через `className`, он мёржится через `cn()`
(конфликтующие утилиты Tailwind разрешаются правильно):
```tsx
<Button className="mt-4">…</Button>
```

## 7. Диагностика

| Симптом | Причина | Решение |
|---|---|---|
| Компоненты без стилей | CSS не подключён | `import "@trikern/ui/styles.css"` |
| Стили есть, но у вариантов Button пусто | `@source` удалён / Tailwind их не видит | верни `@source` директивы в styles.css |
| `ERR_MODULE_NOT_FOUND` | пакет не собран или поставлен корневой пакет монорепо | пересобери / ставь тарболлом §1 |
| `ERR_PACKAGE_PATH_NOT_EXPORTED` | `require('@trikern/ui')` в CJS-проекте | пакет только ESM: `import` или бандлер, `moduleResolution: bundler` |
| `npm error 404` на `@trikern/ui` | пакета нет в npm | ставь тарболлом |
| Компонент `undefined` в рантайме | выдуманный экспорт | сверься с §4 |
| В Next.js «`use client` directive» ошибка | версия пакета без директив | обнови тарболл |
| Оверлеи не открываются в тестах | Radix ждёт pointerdown | `fireEvent.pointerDown` |
| `<Toaster/>` пуст в SSR | портал рендерится на клиенте | это норма, проверяй после гидрации |

## 8. Мини-пример целиком

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle, Field, Input } from "@trikern/ui";

export function LoginCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Вход</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Field label="Email" required>
          <Input type="email" placeholder="you@trikern.com" />
        </Field>
        <Field label="Пароль" required>
          <Input type="password" />
        </Field>
        <Button fullWidth>Войти</Button>
      </CardContent>
    </Card>
  );
}
```

## 9. Если нужен новый компонент

`packages/ui/src` в этом монорепозитории — **обычный исходник**: файл можно
добавить напрямую, сборка его не удалит. Порядок для библиотеки:

1. `packages/ui/src/components/ui/<name>.tsx` — компонент;
2. экспорт в `packages/ui/src/components/ui/index.ts` и корневом `index.ts`;
3. `npm run build` (из корня) — `dist` + `styles.css`;
4. `npm run typecheck`.

Токены — в `packages/ui/src/styles.css`, решения по бренду — в
`packages/ui/brand/trikern.json` (справка, а не конфиг: правится вместе с
кодом). Генератора и синхронизации нет — правка идёт напрямую в `src`.

Движение: новые анимации используют `var(--motion-*)`, а не числа.
Ничего дольше 300 мс; `npm test` это проверяет.
