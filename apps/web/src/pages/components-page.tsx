import { useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { RiArrowRightLine, RiSearchLine, RiStackLine } from "@remixicon/react"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import { Card } from "@trikern/ui/components/card"
import {
  NativeSelect,
  NativeSelectOption,
} from "@trikern/ui/components/native-select"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@trikern/ui/components/input-group"
import {
  componentCategories,
  components,
  type ComponentCategory,
} from "@/lib/catalog"

const categoryIcon: Record<ComponentCategory, string> = {
  Основы: "01",
  Формы: "02",
  Навигация: "03",
  Оверлеи: "04",
  "Обратная связь": "05",
  Данные: "06",
  "AI-интерфейсы": "07",
}

export function ComponentsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState("")
  const currentCategory = searchParams.get("category") ?? "Все компоненты"
  const filteredComponents = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("ru")
    return components.filter((component) => {
      const matchesCategory =
        currentCategory === "Все компоненты" ||
        component.category === currentCategory
      const haystack =
        `${component.name} ${component.slug} ${component.category} ${component.description}`.toLocaleLowerCase(
          "ru"
        )
      return (
        matchesCategory &&
        (!normalizedQuery || haystack.includes(normalizedQuery))
      )
    })
  }, [currentCategory, query])
  const grouped = useMemo(
    () =>
      componentCategories
        .map((category) => ({
          category,
          items: filteredComponents.filter(
            (component) => component.category === category
          ),
        }))
        .filter((group) => group.items.length > 0),
    [filteredComponents]
  )

  function selectCategory(category: string) {
    if (category === "Все компоненты") setSearchParams({})
    else setSearchParams({ category })
  }

  return (
    <div className="site-container py-10 sm:py-14">
      <header className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-medium text-teal-700 dark:text-teal-300">
          <RiStackLine className="size-4" />
          Библиотека интерфейсов
        </div>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Компоненты
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          Изучайте живые примеры, смотрите API и добавляйте только нужные части.
          Компоненты остаются в вашем проекте и готовы к настройке.
        </p>
      </header>

      <div className="mt-9 grid gap-4 border-b pb-5 lg:flex lg:items-center lg:justify-between">
        <div className="lg:hidden">
          <label htmlFor="component-category" className="sr-only">
            Фильтр по категории
          </label>
          <NativeSelect
            id="component-category"
            aria-label="Фильтр по категории"
            value={currentCategory}
            className="w-full"
            onChange={(event) => selectCategory(event.currentTarget.value)}
          >
            {["Все компоненты", ...componentCategories].map((category) => (
              <NativeSelectOption key={category} value={category}>
                {category}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="hidden flex-wrap gap-1.5 lg:flex">
          {["Все компоненты", ...componentCategories].map((category) => {
            const active = currentCategory === category
            return (
              <Button
                key={category}
                type="button"
                variant={active ? "default" : "ghost"}
                size="sm"
                onClick={() => selectCategory(category)}
                aria-pressed={active}
                className="shrink-0 rounded-lg px-3"
              >
                {category}
              </Button>
            )
          })}
        </div>
        <InputGroup className="w-full lg:max-w-xs">
          <InputGroupAddon>
            <RiSearchLine className="size-4" />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Поиск компонентов"
            placeholder="Найти компонент…"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
          {query && (
            <InputGroupAddon align="inline-end" className="py-1">
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => setQuery("")}
                className="h-7 rounded-lg px-2 text-xs"
              >
                Очистить
              </Button>
            </InputGroupAddon>
          )}
        </InputGroup>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>
          {filteredComponents.length} из {components.length} компонентов
        </span>
        <span className="hidden sm:inline">
          Нажмите на карточку, чтобы открыть пример и API
        </span>
      </div>

      {grouped.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed px-6 py-14 text-center">
          <p className="font-medium">Ничего не найдено</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Попробуйте изменить запрос или категорию.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("")
              selectCategory("Все компоненты")
            }}
            className="mt-4 inline-flex items-center justify-center text-sm leading-none font-medium underline underline-offset-4"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="mt-5 grid gap-10">
          {grouped.map(({ category, items }) => (
            <section key={category} aria-labelledby={`category-${category}`}>
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] text-muted-foreground">
                    {categoryIcon[category]} / 07
                  </p>
                  <h2
                    id={`category-${category}`}
                    className="mt-1 font-heading text-xl font-semibold tracking-tight"
                  >
                    {category}
                  </h2>
                </div>
                <span className="text-xs text-muted-foreground">
                  {items.length} {items.length === 1 ? "элемент" : "элементов"}
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((component, index) => (
                  <Link
                    key={component.slug}
                    to={`/components/${component.slug}`}
                    className="group block rounded-2xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <Card className="site-card-interactive h-full min-h-[178px] rounded-2xl border-border/70 p-4 shadow-sm shadow-foreground/5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl border bg-muted/50 font-mono text-xs font-medium text-muted-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                        <Badge
                          variant={
                            component.base === "guide" ? "outline" : "secondary"
                          }
                          className="text-[10px]"
                        >
                          {component.base === "guide" ? "Гайд" : "Компонент"}
                        </Badge>
                      </div>
                      <div className="mt-5 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate font-medium tracking-tight">
                            {component.name}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                            {component.description}
                          </p>
                        </div>
                        <RiArrowRightLine
                          aria-hidden="true"
                          className="mb-0.5 size-4 shrink-0 -translate-x-1 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
