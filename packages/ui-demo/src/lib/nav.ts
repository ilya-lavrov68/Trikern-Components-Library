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
    description: "Логотип, шейдер, секция",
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
    components: ["Field", "Input", "Textarea", "Label", "Select", "Checkbox", "Switch", "RadioGroup"],
  },
  {
    id: "data",
    title: "Данные",
    description: "Таблицы, прогресс, скелетоны",
    components: ["Table", "Progress", "Avatar", "Skeleton", "Separator", "Accordion", "Tabs"],
  },
  {
    id: "overlays",
    title: "Оверлеи",
    description: "Диалоги и панели",
    components: ["Dialog", "Sheet", "DropdownMenu", "Popover", "Tooltip", "Toast"],
  },
  {
    id: "feedback",
    title: "Отклик",
    description: "Уведомления и статусы",
    components: ["Alert", "Toaster"],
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
export const ALL_COMPONENTS = NAV.flatMap((n) => n.components)
