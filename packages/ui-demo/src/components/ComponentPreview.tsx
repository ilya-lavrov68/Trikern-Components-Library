import * as React from "react"
import * as UI from "@trikern/ui"
import { cn } from "@trikern/ui"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

const COMPONENTS = UI as unknown as Record<string, React.ElementType>

type ElementProps = Record<string, unknown> | null

function part(name: string, props: ElementProps = {}, ...children: React.ReactNode[]) {
  const Component = COMPONENTS[name]
  if (!Component) return null
  return React.createElement(Component, props, ...children)
}

const COUNTRIES = [
  { value: "fi", label: "Финляндия" },
  { value: "se", label: "Швеция" },
  { value: "ee", label: "Эстония" },
  { value: "de", label: "Германия" },
]

const CHART_CONFIG = {
  activity: { label: "Активность", color: "var(--muted-foreground)" },
}

const CHART_DATA = [
  { month: "Янв", activity: 18 },
  { month: "Фев", activity: 31 },
  { month: "Мар", activity: 24 },
  { month: "Апр", activity: 38 },
]

const TABLE_COLUMNS = [
  { accessorKey: "name", header: "Компонент" },
  { accessorKey: "group", header: "Группа" },
]

const TABLE_ROWS = [
  { name: "Button", group: "Действия" },
  { name: "DatePicker", group: "Формы" },
  { name: "Card", group: "Компоновка" },
]

function Canvas({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-[15rem] min-w-0 items-center justify-center overflow-hidden rounded-[var(--radius-item)] bg-background p-5 sm:p-7", className)}>
      {children}
    </div>
  )
}

export default function ComponentPreview({ slug }: { slug: string }) {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 11, 20))
  const [country, setCountry] = React.useState("fi")
  const [otp, setOtp] = React.useState("")
  const [slider, setSlider] = React.useState([62])
  const [density, setDensity] = React.useState("comfortable")

  switch (slug) {
    case "accordion":
      return <Canvas><div className="w-full max-w-xl">{part("Accordion", { type: "single", collapsible: true, defaultValue: "overview" },
        part("AccordionItem", { value: "overview" }, part("AccordionTrigger", null, "Что входит в библиотеку?"), part("AccordionContent", null, "Компоненты, токены и документация для интерфейсов Trikern.")),
        part("AccordionItem", { value: "usage" }, part("AccordionTrigger", null, "Как начать?"), part("AccordionContent", null, "Установите пакет и импортируйте стили.")),
      )}</div></Canvas>
    case "alert-dialog":
      return <Canvas>{part("AlertDialog", null,
        part("AlertDialogTrigger", { asChild: true }, part("Button", { variant: "destructive" }, "Удалить проект")),
        part("AlertDialogContent", null,
          part("AlertDialogHeader", null, part("AlertDialogTitle", null, "Удалить проект?"), part("AlertDialogDescription", null, "Действие нельзя отменить.")),
          part("AlertDialogFooter", null, part("AlertDialogCancel", null, "Отмена"), part("AlertDialogAction", null, "Удалить")),
        ),
      )}</Canvas>
    case "alert":
      return <Canvas className="items-start"><div className="w-full max-w-xl">{part("Alert", null, part("AlertTitle", null, "Изменения сохранены"), part("AlertDescription", null, "Проект обновлён и доступен команде."))}</div></Canvas>
    case "aspect-ratio":
      return <Canvas><div className="w-full max-w-lg">{part("AspectRatio", { ratio: 16 / 9 }, <div className="grid h-full place-items-center rounded-[var(--radius-item)] bg-muted text-small font-medium">16:9</div>)}</div></Canvas>
    case "attachment":
      return <Canvas>{part("Attachment", { name: "project-brief.pdf", size: "248 КБ", onRemove: () => undefined })}</Canvas>
    case "avatar":
      return <Canvas><div className="flex items-center gap-3">{part("Avatar", { className: "size-12" }, part("AvatarFallback", { name: "Анна Лебедева" }))}<div><p className="text-small font-medium">Анна Лебедева</p><p className="text-micro text-muted-foreground">Дизайнер продукта</p></div></div></Canvas>
    case "badge":
      return <Canvas><div className="flex flex-wrap items-center justify-center gap-2">{part("Badge", null, "Новый")}{part("Badge", { variant: "outline" }, "Черновик")}{part("Badge", { variant: "success" }, "Готово")}{part("Badge", { variant: "warning" }, "На проверке")}</div></Canvas>
    case "brand-mark":
      return <Canvas><div className="flex flex-wrap items-center justify-center gap-8">{part("BrandMark", { size: 32 })}{part("BrandMark", { size: 48, variant: "white" })}</div></Canvas>
    case "brand-section":
      return <div className="min-h-[18rem] overflow-hidden rounded-[var(--radius-item)]">{part("BrandSection", { intro: false, className: "flex min-h-[18rem] items-center justify-center" }, <div className="text-center text-white"><p className="font-heading text-h3 font-semibold">Фирменная секция</p><p className="mt-2 text-micro text-white/80">Контент поверх настоящего градиента</p></div>)}</div>
    case "brand-shader":
      return <Canvas className="p-3"><div className="relative flex min-h-[17rem] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-item)] bg-black p-5"><div>{part("BrandShader", { className: "z-0" })}{part("BrandMark", { size: 28, variant: "white", className: "relative z-10" })}</div><div className="relative z-10"><p className="font-heading text-h3 font-semibold text-white">Форма и цвет</p><p className="mt-1 text-micro text-white/80">Интерактивный фирменный фон</p></div></div></Canvas>
    case "breadcrumb":
      return <Canvas>{part("Breadcrumb", null, part("BreadcrumbList", null,
        part("BreadcrumbItem", null, part("BreadcrumbLink", { href: "#" }, "Обзор")), part("BreadcrumbSeparator"),
        part("BreadcrumbItem", null, part("BreadcrumbLink", { href: "#" }, "Компоненты")), part("BreadcrumbSeparator"),
        part("BreadcrumbItem", null, part("BreadcrumbPage", null, "Button")),
      ))}</Canvas>
    case "bubble":
      return <Canvas><div className="flex w-full max-w-md flex-col gap-3">{part("Bubble", { align: "start" }, part("BubbleContent", null, "Привет! Посмотрел новый макет."), part("BubbleMeta", null, "Анна, 10:42"))}{part("Bubble", { align: "end", variant: "primary" }, part("BubbleContent", null, "Спасибо, отправлю команде."), part("BubbleMeta", null, "Вы, 10:44"))}</div></Canvas>
    case "button-group":
      return <Canvas>{part("ButtonGroup", null, part("Button", null, "Сохранить"), part("Button", { variant: "outline" }, "Отмена"))}</Canvas>
    case "button":
      return <Canvas><div className="flex flex-wrap items-center justify-center gap-3">{part("Button", null, "Создать проект")}{part("Button", { variant: "outline" }, "Подробнее")}{part("Button", { variant: "ghost" }, "Закрыть")}</div></Canvas>
    case "calendar":
      return <Canvas>{part("Calendar", { mode: "single", selected: date, onSelect: setDate, autoFocus: true })}</Canvas>
    case "card":
      return <Canvas><div className="w-full max-w-md">{part("Card", null,
        part("CardHeader", null, part("CardTitle", null, "Запуск продукта"), part("CardDescription", null, "Обновлено сегодня в 10:42")),
        part("CardContent", null, <div className="flex items-center justify-between gap-4"><span className="text-micro text-muted-foreground">Готовность</span>{part("Badge", { variant: "success" }, "68%")}</div>),
      )}</div></Canvas>
    case "carousel":
      return <Canvas><div className="w-full max-w-xl">{part("Carousel", { opts: { loop: true }, className: "w-full" },
        part("CarouselContent", null, ...["Обзор", "Формы", "Данные"].map((item, index) => part("CarouselItem", { key: item, className: "basis-4/5" }, part("Card", { className: "p-5" }, <p className="text-small font-medium">{item}</p>, <p className="mt-1 text-micro text-muted-foreground">Слайд {index + 1}</p>)))),
        part("CarouselPrevious"), part("CarouselNext"),
      )}</div></Canvas>
    case "chart":
      return <Canvas><div className="w-full max-w-lg">{part("ChartContainer", { config: CHART_CONFIG, className: "h-56 w-full" },
        <AreaChart data={CHART_DATA} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}><CartesianGrid vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} /><Area dataKey="activity" stroke="var(--color-activity)" fill="var(--color-activity)" fillOpacity={0.12} /></AreaChart>,
      )}</div></Canvas>
    case "checkbox":
      return <Canvas>{part("Checkbox", { defaultChecked: true, "aria-label": "Включить уведомления" })}</Canvas>
    case "choice":
      return <Canvas className="items-start"><div className="w-full max-w-md">{part("Choice", { label: "Присылать дайджест", description: "Короткий отчёт раз в неделю", defaultChecked: true })}</div></Canvas>
    case "code-block":
      return <Canvas className="items-stretch"><div className="w-full max-w-xl">{part("CodeBlock", { code: "const ready = true", language: "ts", filename: "status.ts" })}</div></Canvas>
    case "collapsible":
      return <Canvas><div className="w-full max-w-md">{part("Collapsible", { defaultOpen: true, className: "space-y-2" }, part("CollapsibleTrigger", { className: "text-small font-medium" }, "Настройки проекта"), part("CollapsibleContent", { className: "text-micro text-muted-foreground" }, "Доступы, участники и уведомления."))}</div></Canvas>
    case "color-palette":
      return <Canvas className="max-h-[28rem] items-start overflow-auto"><div className="w-full">{part("ColorPalette")}</div></Canvas>
    case "combobox":
      return <Canvas><div className="w-full max-w-sm">{part("Combobox", { options: COUNTRIES, value: country, onChange: setCountry, placeholder: "Выберите страну", searchPlaceholder: "Найти страну…" })}</div></Canvas>
    case "command":
      return <Canvas><div className="w-full max-w-md">{part("Command", null,
        part("CommandInput", { placeholder: "Найти действие…" }),
        part("CommandList", null, part("CommandEmpty", null, "Ничего не найдено."), part("CommandGroup", { heading: "Проект" }, part("CommandItem", null, "Открыть"), part("CommandItem", null, "Сохранить"), part("CommandItem", null, "Поделиться"))),
      )}</div></Canvas>
    case "context-menu":
      return <Canvas>{part("ContextMenu", null,
        part("ContextMenuTrigger", { className: "rounded-[var(--radius-item)] border border-dashed border-border px-10 py-8 text-small text-muted-foreground" }, "Нажмите правой кнопкой"),
        part("ContextMenuContent", null, part("ContextMenuItem", null, "Открыть"), part("ContextMenuItem", null, "Копировать ссылку"), part("ContextMenuSeparator"), part("ContextMenuItem", { variant: "destructive" }, "Удалить")),
      )}</Canvas>
    case "data-table":
      return <Canvas className="items-start"><div className="w-full max-w-xl">{part("DataTable", { columns: TABLE_COLUMNS, data: TABLE_ROWS, searchKey: "name", pageSize: 3, searchPlaceholder: "Найти компонент…" })}</div></Canvas>
    case "date-picker":
      return <Canvas><div className="grid w-full max-w-sm gap-3">{part("DatePicker", { value: date, onChange: setDate })}{part("DateRangePicker", { placeholder: "Выберите период", className: "w-full" })}</div></Canvas>
    case "dialog":
      return <Canvas>{part("Dialog", null,
        part("DialogTrigger", { asChild: true }, part("Button", null, "Открыть диалог")),
        part("DialogContent", { size: "sm" }, part("DialogHeader", null, part("DialogTitle", null, "Сохранить изменения?"), part("DialogDescription", null, "Все изменения будут доступны команде.")), part("DialogFooter", null, part("Button", { variant: "outline" }, "Отмена"), part("Button", null, "Сохранить"))),
      )}</Canvas>
    case "direction":
      return <Canvas>{part("DirectionProvider", { dir: "rtl" }, <div dir="rtl" className="grid gap-2"><span className="text-micro text-muted-foreground">اتجاه النص من اليمين إلى اليسار</span>{part("Input", { placeholder: "اكتب هنا" })}</div>)}</Canvas>
    case "drawer":
      return <Canvas>{part("Drawer", null,
        part("DrawerTrigger", { asChild: true }, part("Button", { variant: "outline" }, "Открыть панель")),
        part("DrawerContent", null, part("DrawerHeader", null, part("DrawerTitle", null, "Быстрые настройки"), part("DrawerDescription", null, "Панель адаптируется к экрану.")), part("DrawerFooter", null, part("Button", null, "Готово"))),
      )}</Canvas>
    case "dropdown-menu":
      return <Canvas>{part("DropdownMenu", null, part("DropdownMenuTrigger", { asChild: true }, part("Button", { variant: "outline" }, "Действия")), part("DropdownMenuContent", { align: "end" }, part("DropdownMenuLabel", null, "Проект"), part("DropdownMenuItem", null, "Открыть"), part("DropdownMenuItem", null, "Дублировать"), part("DropdownMenuSeparator"), part("DropdownMenuItem", { variant: "destructive" }, "Удалить")))}</Canvas>
    case "empty":
      return <Canvas><div className="w-full max-w-sm rounded-[var(--radius-item)] border border-border">{part("Empty", { className: "py-8" }, part("EmptyHeader", null, part("EmptyTitle", null, "Пока нет проектов"), part("EmptyDescription", null, "Создайте первый проект, чтобы начать.")), part("EmptyContent", null, part("Button", { size: "sm" }, "Новый проект")))}</div></Canvas>
    case "error-state":
      return <Canvas><div className="w-full max-w-md">{part("ErrorState", { title: "Не удалось загрузить проекты", description: "Проверьте соединение и попробуйте снова.", action: part("Button", { size: "sm" }, "Повторить") })}</div></Canvas>
    case "field":
      return <Canvas><div className="w-full max-w-sm">{part("Field", { label: "Рабочая почта", helperText: "Для уведомлений о проекте", required: true }, part("Input", { type: "email", placeholder: "you@trikern.com" }))}</div></Canvas>
    case "hover-card":
      return <Canvas>{part("HoverCard", null, part("HoverCardTrigger", { asChild: true }, part("Button", { variant: "link" }, "О Trikern")), part("HoverCardContent", null, <div><p className="text-small font-medium">Trikern UI</p><p className="mt-1 text-micro text-muted-foreground">Библиотека компонентов для продуктовых интерфейсов.</p></div>))}</Canvas>
    case "input-group":
      return <Canvas><div className="w-full max-w-sm">{part("InputGroup", null, part("InputGroupInput", { placeholder: "Название домена", "aria-label": "Название домена" }), part("InputGroupAddon", { align: "inline-end" }, part("InputGroupText", null, ".com")))}</div></Canvas>
    case "input-otp":
      return <Canvas><div className="grid gap-3">{part("InputOTP", { maxLength: 6, value: otp, onChange: setOtp }, part("InputOTPGroup", null, ...Array.from({ length: 6 }, (_, index) => part("InputOTPSlot", { key: index, index }))))}<p className="text-micro text-muted-foreground">Код: {otp || "ожидает ввода"}</p></div></Canvas>
    case "input":
      return <Canvas><div className="grid w-full max-w-sm gap-3">{part("Input", { variant: "filled", placeholder: "Filled" })}{part("Input", { variant: "outline", placeholder: "Outline" })}</div></Canvas>
    case "item":
      return <Canvas><div className="w-full max-w-md">{part("Item", { variant: "outline" }, part("ItemMedia", null, part("Avatar", { className: "size-9" }, part("AvatarFallback", null, "TR"))), part("ItemContent", null, part("ItemTitle", null, "Проект Trikern"), part("ItemDescription", null, "Обновлён сегодня")), part("ItemActions", null, part("Badge", { variant: "outline" }, "В работе")))}</div></Canvas>
    case "kbd":
      return <Canvas><div className="flex items-center gap-2 text-small">Открыть поиск {part("KbdGroup", null, part("Kbd", null, "⌘"), part("Kbd", null, "K"))}</div></Canvas>
    case "label":
      return <Canvas><div className="grid w-full max-w-sm gap-2">{part("Label", { htmlFor: "doc-label-input" }, "Название проекта")}{part("Input", { id: "doc-label-input", placeholder: "Например, Trikern" })}</div></Canvas>
    case "marker":
      return <Canvas><div className="flex flex-wrap gap-5">{part("Marker", { variant: "success" }, "Проверено")}{part("Marker", { variant: "warning" }, "Ожидает проверки")}{part("Marker", { variant: "danger" }, "Требует внимания")}</div></Canvas>
    case "menubar":
      return <Canvas>{part("Menubar", null, part("MenubarMenu", null, part("MenubarTrigger", null, "Файл"), part("MenubarContent", null, part("MenubarItem", null, "Новый проект"), part("MenubarItem", null, "Открыть"), part("MenubarSeparator"), part("MenubarItem", null, "Сохранить"))), part("MenubarMenu", null, part("MenubarTrigger", null, "Правка"), part("MenubarContent", null, part("MenubarItem", null, "Отменить"), part("MenubarItem", null, "Повторить"))))}</Canvas>
    case "message-scroller":
      return <Canvas><div className="w-full max-w-md">{part("MessageScroller", { className: "h-56 rounded-[var(--radius-item)] border border-border p-3" }, part("Message", { align: "start" }, part("MessageAvatar", { fallback: "АЛ" }), part("MessageBody", null, part("MessageHeader", null, part("MessageAuthor", null, "Анна"), part("MessageTime", null, "10:42")), part("Bubble", null, part("BubbleContent", null, "Привет! Макет готов.")))), part("Message", { align: "end" }, part("MessageBody", null, part("Bubble", { align: "end", variant: "primary" }, part("BubbleContent", null, "Отлично, спасибо!")))))}</div></Canvas>
    case "message":
      return <Canvas><div className="w-full max-w-md">{part("Message", null, part("MessageAvatar", { fallback: "АЛ" }), part("MessageBody", null, part("MessageHeader", null, part("MessageAuthor", null, "Анна Лебедева"), part("MessageTime", null, "10:42")), part("Bubble", null, part("BubbleContent", null, "Привет! Новый экран уже в Figma."))))}</div></Canvas>
    case "native-select":
      return <Canvas><div className="grid w-full max-w-sm gap-2">{part("Label", { htmlFor: "doc-native-select" }, "Страна")}{part("NativeSelect", { id: "doc-native-select", defaultValue: "fi" }, part("NativeSelectOption", { value: "fi" }, "Финляндия"), part("NativeSelectOption", { value: "se" }, "Швеция"), part("NativeSelectOption", { value: "ee" }, "Эстония"))}</div></Canvas>
    case "navigation-menu":
      return <Canvas>{part("NavigationMenu", null, part("NavigationMenuList", null, part("NavigationMenuItem", null, part("NavigationMenuTrigger", null, "Продукт"), part("NavigationMenuContent", null, part("NavigationMenuLink", { href: "#", className: "block rounded-[var(--radius-item)] p-3" }, <><span className="block text-small font-medium">Компоненты</span><span className="text-micro text-muted-foreground">Каталог Trikern UI</span></>))), part("NavigationMenuItem", null, part("NavigationMenuLink", { href: "#" }, "Документация"))))}</Canvas>
    case "pagination":
      return <Canvas>{part("Pagination", null, part("PaginationContent", null, part("PaginationItem", null, part("PaginationPrevious", { href: "#" })), part("PaginationItem", null, part("PaginationLink", { href: "#" }, "1")), part("PaginationItem", null, part("PaginationLink", { href: "#", isActive: true }, "2")), part("PaginationItem", null, part("PaginationLink", { href: "#" }, "3")), part("PaginationItem", null, part("PaginationNext", { href: "#" }))))}</Canvas>
    case "popover":
      return <Canvas>{part("Popover", null, part("PopoverTrigger", { asChild: true }, part("Button", { variant: "outline" }, "Показать детали")), part("PopoverContent", null, <div><p className="text-small font-medium">Параметры проекта</p><p className="mt-1 text-micro text-muted-foreground">Доступны владельцу и редакторам.</p></div>))}</Canvas>
    case "progress":
      return <Canvas><div className="grid w-full max-w-md gap-3"><div className="flex justify-between text-micro"><span>Подготовка релиза</span><span className="tabular-nums text-muted-foreground">68%</span></div>{part("Progress", { value: 68, "aria-label": "Подготовка релиза: 68 процентов" })}</div></Canvas>
    case "questionnaire":
      return <Canvas><div className="w-full max-w-md">{part("Questionnaire", { steps: [{ id: "role", title: "Ваша роль", question: "Как вы работаете с компонентами?", options: ["Дизайнер", "Разработчик"] }], onComplete: () => undefined })}</div></Canvas>
    case "radio-group":
      return <Canvas><div className="grid gap-3">{part("RadioGroup", { defaultValue: "comfortable" }, <label className="flex items-center gap-2 text-small">{part("RadioGroupItem", { value: "comfortable" })}Комфортно</label>, <label className="flex items-center gap-2 text-small">{part("RadioGroupItem", { value: "compact" })}Компактно</label>)}</div></Canvas>
    case "resizable":
      return <Canvas><div className="h-48 w-full max-w-xl">{part("ResizablePanelGroup", { direction: "horizontal", className: "rounded-[var(--radius-item)] border border-border" }, part("ResizablePanel", { defaultSize: 42, minSize: 25 }, <div className="grid h-full place-items-center bg-muted/50 text-micro">Панель</div>), part("ResizableHandle", { withHandle: true }), part("ResizablePanel", { defaultSize: 58, minSize: 30 }, <div className="grid h-full place-items-center text-micro text-muted-foreground">Перетащите разделитель</div>))}</div></Canvas>
    case "scroll-area":
      return <Canvas><div className="w-full max-w-sm">{part("ScrollArea", { className: "h-48 rounded-[var(--radius-item)] border border-border p-4" }, <div className="grid gap-3">{Array.from({ length: 8 }, (_, index) => <div key={index} className="border-b border-border pb-2 text-micro">Событие команды {index + 1}</div>)}</div>)}</div></Canvas>
    case "select":
      return <Canvas><div className="w-full max-w-sm">{part("Select", { defaultValue: "designer" }, part("SelectTrigger", null, part("SelectValue", { placeholder: "Выберите роль" })), part("SelectContent", null, part("SelectItem", { value: "designer" }, "Дизайнер"), part("SelectItem", { value: "engineer" }, "Инженер"), part("SelectItem", { value: "pm" }, "Продакт")))}</div></Canvas>
    case "separator":
      return <Canvas><div className="w-full max-w-sm"><div className="flex items-center justify-between text-small"><span>Общие настройки</span><span className="text-micro text-muted-foreground">Команда</span></div>{part("Separator", { className: "my-4" })}<p className="text-micro text-muted-foreground">Параметры видны всем участникам.</p></div></Canvas>
    case "sheet":
      return <Canvas>{part("Sheet", null, part("SheetTrigger", { asChild: true }, part("Button", { variant: "outline" }, "Настройки")), part("SheetContent", null, part("SheetHeader", null, part("SheetTitle", null, "Настройки проекта"), part("SheetDescription", null, "Изменения применятся к рабочему пространству.")), part("SheetBody", null, part("Field", { label: "Имя проекта" }, part("Input", { defaultValue: "Trikern UI" }))), part("SheetFooter", null, part("Button", null, "Сохранить"))))}</Canvas>
    case "sidebar":
      return <Canvas className="items-stretch"><div className="h-64 w-full max-w-lg overflow-hidden rounded-[var(--radius-item)] border border-border">{part("SidebarProvider", { className: "h-full min-h-0" }, part("Sidebar", { className: "relative h-full" }, part("SidebarHeader", null, <span className="text-small font-semibold">Рабочее пространство</span>), part("SidebarContent", null, part("SidebarGroup", null, part("SidebarGroupLabel", null, "Проекты"), part("SidebarMenu", null, part("SidebarMenuItem", null, part("SidebarMenuButton", { isActive: true }, "Главный проект")), part("SidebarMenuItem", null, part("SidebarMenuButton", null, "Архив"))))), part("SidebarFooter", null, <span className="text-micro text-muted-foreground">Команда Trikern</span>)))}</div></Canvas>
    case "skeleton":
      return <Canvas><div className="w-full max-w-md">{part("SkeletonGroup", null, part("Skeleton", { className: "h-5 w-1/3" }), part("Skeleton", { className: "mt-3 h-4 w-full" }), part("Skeleton", { className: "mt-2 h-4 w-4/5" }), part("Skeleton", { className: "mt-5 h-20 w-full rounded-[var(--radius-item)]" }))}</div></Canvas>
    case "slider":
      return <Canvas><div className="grid w-full max-w-sm gap-4"><p className="text-small">Громкость, {slider[0]}%</p>{part("Slider", { value: slider, onValueChange: setSlider, max: 100, step: 1, "aria-label": "Громкость" })}</div></Canvas>
    case "sonner":
      return <Canvas><div className="grid justify-items-center gap-3">{part("Toaster", { position: "top-center" })}<p className="text-small font-medium">Toaster готов принимать уведомления</p><p className="max-w-sm text-center text-micro text-muted-foreground">В приложении вызывайте функцию toast из Sonner; этот компонент отвечает за область вывода.</p></div></Canvas>
    case "spinner":
      return <Canvas><div className="flex items-center gap-3">{part("Spinner", { className: "size-5" })}<span className="text-small text-muted-foreground">Синхронизация…</span></div></Canvas>
    case "switch":
      return <Canvas><div className="flex items-center gap-3">{part("Switch", { defaultChecked: true, "aria-label": "Включить еженедельные отчёты" })}<span className="text-small">Еженедельные отчёты</span></div></Canvas>
    case "table":
      return <Canvas className="items-start"><div className="w-full max-w-lg overflow-hidden rounded-[var(--radius-item)] border border-border">{part("Table", null, part("TableHeader", null, part("TableRow", null, part("TableHead", null, "Участник"), part("TableHead", null, "Роль"))), part("TableBody", null, part("TableRow", null, part("TableCell", null, "Анна"), part("TableCell", null, "Дизайнер")), part("TableRow", null, part("TableCell", null, "Илья"), part("TableCell", null, "Инженер"))))}</div></Canvas>
    case "tabs":
      return <Canvas><div className="w-full max-w-md">{part("Tabs", { defaultValue: "overview" }, part("TabsList", null, part("TabsTrigger", { value: "overview" }, "Обзор"), part("TabsTrigger", { value: "activity" }, "Активность")), part("TabsContent", { value: "overview", className: "pt-4 text-small text-muted-foreground" }, "Сводка проекта и последние показатели."), part("TabsContent", { value: "activity", className: "pt-4 text-small text-muted-foreground" }, "Недавние изменения команды."))}</div></Canvas>
    case "textarea":
      return <Canvas><div className="w-full max-w-sm">{part("Textarea", { rows: 4, placeholder: "Напишите комментарий…" })}</div></Canvas>
    case "toast":
      return <Canvas>{part("ToastProvider", { swipeDirection: "right" }, <div className="relative min-h-36 w-full max-w-md">{part("Toast", { open: true, className: "relative" }, part("ToastTitle", null, "Изменения сохранены"), part("ToastDescription", null, "Команда увидит обновлённый проект."), part("ToastAction", { altText: "Открыть проект" }, "Открыть"), part("ToastClose", { "aria-label": "Закрыть уведомление" }))}{part("ToastViewport", { className: "relative mt-4" })}</div>)}</Canvas>
    case "toggle-group":
      return <Canvas><div className="flex flex-wrap items-center gap-3">{part("ToggleGroup", { type: "single", value: density, onValueChange: (value: string) => value && setDensity(value), "aria-label": "Плотность" }, part("ToggleGroupItem", { value: "comfortable" }, "Комфортно"), part("ToggleGroupItem", { value: "compact" }, "Компактно"))}</div></Canvas>
    case "toggle":
      return <Canvas>{part("Toggle", { variant: "outline", defaultPressed: true, "aria-label": "Жирный" }, <strong>Ж</strong>)}</Canvas>
    case "tooltip":
      return <Canvas>{part("TooltipProvider", null, part("Tooltip", null, part("TooltipTrigger", { asChild: true }, part("Button", { variant: "outline" }, "Наведи или сфокусируй")), part("TooltipContent", null, "Короткая подсказка")))}</Canvas>
    case "trace":
      return <Canvas><div className="w-full max-w-md">{part("Trace", { defaultOpen: true }, part("TraceHeader", null, "Выполнено 2 шага, 180 мс"), part("TraceStep", { status: "done", title: "Поиск в документации", duration: "80 мс" }), part("TraceStep", { status: "running", title: "Подготовка ответа" }))}</div></Canvas>
    case "typography":
      return <Canvas className="items-start"><div className="grid gap-3">{part("Typography", { variant: "h2" }, "Система типографики")}{part("Typography", { variant: "lead", className: "max-w-lg" }, "Текстовые роли выстраивают иерархию интерфейса без лишних декоративных приёмов.")}{part("Typography", { variant: "muted" }, "Вспомогательный текст")}</div></Canvas>
    default:
      return <Canvas><div className="max-w-lg text-center"><p className="font-heading text-h3 font-semibold">{slug}</p><p className="mt-2 text-micro text-muted-foreground">Пример доступен в документации компонента.</p></div></Canvas>
  }
}
