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
    description: "Логотип и фирменные компоненты",
    components: ["BrandMark", "BrandShader", "BrandSection"],
  },
  {
    id: "buttons",
    title: "Кнопки и метки",
    description: "Действия, группы и статусы",
    components: ["Button", "ButtonGroup", "Badge"],
  },
  {
    id: "forms",
    title: "Формы",
    description: "Ввод и выбор",
    components: ["Field", "Input", "InputGroup", "NativeSelect", "Textarea", "Label", "Select", "Choice", "ChoiceGroup", "RadioGroup", "DirectionProvider"],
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
    components: ["Message", "Bubble", "MessageScroller", "InputGroup", "Attachment", "Trace", "CodeBlock", "Questionnaire", "Marker"],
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

/** Группы для боковой навигации, палитры поиска и мобильного каталога. */
export const NAV_SECTIONS: { title: string; items: PageId[] }[] = [
  { title: "Старт", items: ["home"] },
  { title: "Фундамент", items: ["brand", "tokens", "typography"] },
  { title: "Компоненты", items: ["buttons", "forms", "data", "overlays", "feedback"] },
  { title: "Паттерны", items: ["navigation", "layout", "advanced", "ai", "showcase"] },
]

export const PAGE_IDS = NAV.map((n) => n.id)

/** Плоский список всех компонентов — для счётчика и поиска. */
// Set: один компонент может жить на двух страницах (Skeleton — в
// «Компоновке» и в «Данных»), но в счётчике он один.
export const ALL_COMPONENTS = [...new Set(NAV.flatMap((n) => n.components))]
