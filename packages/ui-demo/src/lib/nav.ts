/**
 * Навигация витрины. Один источник правды для сайдбара, роутера и главной.
 * Компоненты сгруппированы по назначению, как в README пакета.
 */

export type PageId =
  | "home"
  | "brand"
  | "buttons"
  | "forms"
  | "data"
  | "overlays"
  | "feedback"
  | "tokens"
  | "typography"
  | "navigation"
  | "layout"
  | "advanced"
  | "ai"
  | "showcase"
  | "blocks"

export interface NavItem {
  id: PageId
  title: string
  /** Что на странице — видно в сайдбаре под названием. */
  description: string
  /** Компоненты на странице. */
  components: string[]
}

export const NAV: NavItem[] = [
  {
    id: "home",
    title: "Обзор",
    description: "Что это и с чего начать",
    components: [],
  },
  {
    id: "brand",
    title: "Бренд",
    description: "Логотип, градиент, секция",
    components: ["BrandMark", "BrandShader", "BrandSection"],
  },
  {
    id: "buttons",
    title: "Кнопки и метки",
    description: "Действия и статусы",
    components: ["Button", "Badge"],
  },
  {
    id: "forms",
    title: "Формы",
    description: "Ввод и выбор",
    components: ["Field", "Input", "Textarea", "Label", "Select", "Checkbox", "Switch", "RadioGroup", "ButtonGroup", "DirectionProvider"],
  },
  {
    id: "navigation",
    title: "Навигация",
    description: "Путь, страницы, меню, клавиши",
    components: ["Breadcrumb", "Pagination", "NavigationMenu", "Kbd"],
  },
  {
    id: "layout",
    title: "Компоновка",
    description: "Каркас экрана",
    components: ["Sidebar", "Item", "ResizablePanelGroup", "ScrollArea", "Collapsible", "AspectRatio", "Spinner", "Skeleton"],
  },
  {
    id: "advanced",
    title: "Продвинутое",
    description: "Поиск, таблицы, даты, код",
    components: ["Command", "Combobox", "DataTable", "Calendar", "DatePicker", "DateRangePicker", "InputOTP", "Slider", "Toggle", "ToggleGroup", "Tabs"],
  },
  {
    id: "ai",
    title: "Диалоги и агенты",
    description: "Чат, трассировка, опросы",
    components: ["Message", "Bubble", "MessageScroller", "Attachment", "Trace", "CodeBlock", "Questionnaire", "Marker"],
  },
  {
    id: "blocks",
    title: "Блоки",
    description: "Секции страниц",
    components: ["Section", "SectionHeading", "Navbar", "Hero", "LogoCloud", "PricingCard", "PricingGrid", "ProductCard", "CTA", "Footer"],
  },
  {
    id: "showcase",
    title: "Витрина",
    description: "Графики, карусели, меню",
    components: ["Chart", "Carousel", "Empty", "Menubar", "ContextMenu", "AlertDialog"],
  },
  {
    id: "data",
    title: "Данные",
    description: "Таблицы, прогресс, скелетоны",
    components: ["Table", "Progress", "Avatar", "Skeleton", "Separator", "Accordion"],
  },
  {
    id: "overlays",
    title: "Оверлеи",
    description: "Диалоги и панели",
    components: ["Dialog", "Sheet", "Drawer", "DropdownMenu", "Popover", "HoverCard", "Tooltip", "Toast"],
  },
  {
    id: "feedback",
    title: "Отклик",
    description: "Уведомления и статусы",
    components: ["Alert", "ErrorState", "Toaster"],
  },
  {
    id: "tokens",
    title: "Токены",
    description: "Цвет, радиусы, палитра",
    components: ["ColorPalette", "tokens"],
  },
  {
    id: "typography",
    title: "Типографика",
    description: "12 вариантов текста",
    components: ["Typography"],
  },
]

export const PAGE_IDS = NAV.map((n) => n.id)

/** Плоский список всех компонентов — для счётчика и поиска. */
// Set: один компонент может жить на двух страницах (Skeleton — в
// «Компоновке» и в «Данных»), но в счётчике он один.
export const ALL_COMPONENTS = [...new Set(NAV.flatMap((n) => n.components))]
