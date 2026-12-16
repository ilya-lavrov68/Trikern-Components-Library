/**
 * Навигация витрины. Страницы сгруппированы для справочника;
 * индивидуальные страницы компонентов описаны в packages/ui-demo/wiki.
 */

export type PageId =
  | "home"
  | "docs"
  | "components"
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
  /** Что на странице — видно в боковой навигации. */
  description: string
  /** Компоненты, показанные на сгруппированной демо-странице. */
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
    id: "docs",
    title: "Документация",
    description: "Карта справочника дизайн-системы",
    components: [],
  },
  {
    id: "components",
    title: "Каталог компонентов",
    description: "MDX-страницы с превью, установкой, примерами и API",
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
    components: ["Button", "ButtonGroup", "Badge", "Toggle", "ToggleGroup"],
  },
  {
    id: "forms",
    title: "Формы",
    description: "Ввод, выбор и даты",
    components: ["Field", "Input", "InputGroup", "NativeSelect", "Textarea", "Label", "Select", "Choice", "ChoiceGroup", "RadioGroup", "DirectionProvider", "DatePicker", "DateRangePicker"],
  },
  {
    id: "navigation",
    title: "Навигация",
    description: "Путь, страницы, меню и клавиши",
    components: ["Breadcrumb", "Pagination", "NavigationMenu", "Kbd", "Menubar"],
  },
  {
    id: "layout",
    title: "Компоновка",
    description: "Каркас экрана и пространства",
    components: ["Sidebar", "Item", "ResizablePanelGroup", "ScrollArea", "Collapsible", "AspectRatio", "Spinner", "Skeleton", "Card", "Separator"],
  },
  {
    id: "advanced",
    title: "Продвинутое",
    description: "Поиск, таблицы, даты и код",
    components: ["Command", "Combobox", "DataTable", "Calendar", "DatePicker", "InputOTP", "Slider", "Tabs"],
  },
  {
    id: "ai",
    title: "Диалоги и агенты",
    description: "Сообщения, трассировки и опросы",
    components: ["Message", "Bubble", "MessageScroller", "Attachment", "Trace", "CodeBlock", "Questionnaire", "Marker"],
  },
  {
    id: "showcase",
    title: "Блоки",
    description: "Графики, карусели и меню",
    components: ["Chart", "Carousel", "Empty", "Menubar", "ContextMenu", "AlertDialog"],
  },
  {
    id: "data",
    title: "Данные",
    description: "Таблицы, прогресс и контент",
    components: ["Table", "DataTable", "Progress", "Avatar", "Skeleton", "Separator", "Accordion", "Chart"],
  },
  {
    id: "overlays",
    title: "Оверлеи",
    description: "Диалоги, меню и панели",
    components: ["Dialog", "Sheet", "Drawer", "DropdownMenu", "Popover", "HoverCard", "Tooltip", "Toast", "Command"],
  },
  {
    id: "feedback",
    title: "Отклик",
    description: "Уведомления, ошибки и статусы",
    components: ["Alert", "ErrorState", "Toaster", "Empty"],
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
    description: "12 текстовых ролей",
    components: ["Typography"],
  },
]

/** Группы для боковой навигации, палитры поиска и мобильного каталога. */
export const NAV_SECTIONS: { title: string; items: PageId[] }[] = [
  { title: "Старт", items: ["home", "docs", "components"] },
  { title: "Основы", items: ["brand", "tokens", "typography"] },
  { title: "Компоненты", items: ["buttons", "forms", "data", "overlays", "feedback"] },
  { title: "Паттерны", items: ["navigation", "layout", "advanced", "ai", "showcase"] },
]

export const PAGE_IDS = NAV.map((item) => item.id)

/** Плоский список компонентов для прежних сгруппированных демо-страниц. */
export const ALL_COMPONENTS = [...new Set(NAV.flatMap((item) => item.components))]
