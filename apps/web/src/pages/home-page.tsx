import { Link } from "react-router-dom"
import {
  RiArrowRightLine,
  RiCheckLine,
  RiCommandLine,
  RiContrast2Line,
  RiEyeLine,
  RiLayoutGridLine,
  RiStackLine,
} from "@remixicon/react"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import { CodePanel } from "@/components/code-panel"
import { components, componentCategories } from "@/lib/catalog"

const advantages = [
  {
    icon: RiStackLine,
    title: "Ваш код — ваш",
    description:
      "Открытые React-компоненты, которые можно менять под продукт без чёрного ящика.",
  },
  {
    icon: RiContrast2Line,
    title: "Доступность с основ",
    description:
      "Клавиатура, фокус и семантика заложены в паттерны, а не прикручены после.",
  },
  {
    icon: RiCommandLine,
    title: "Быстрее до результата",
    description:
      "Готовые примеры и поиск помогают перейти от идеи к интерфейсу.",
  },
]

const install = "pnpm dlx shadcn@latest add button --base ui-sdk"
const categoryIcons = [
  RiStackLine,
  RiLayoutGridLine,
  RiCommandLine,
  RiContrast2Line,
]

export function HomePage() {
  return (
    <div>
      <section className="home-hero border-b">
        <div aria-hidden="true" className="home-hero-grid" />
        <div className="site-container grid gap-12 py-14 sm:py-20 lg:min-h-[620px] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14">
          <div className="relative z-10 max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-700/15 bg-background/75 px-3 py-1.5 text-xs font-semibold tracking-wide text-teal-700 dark:text-teal-300">
              <span className="size-2 rounded-full bg-teal-700 shadow-[0_0_0_4px_color-mix(in_oklab,var(--site-accent)_12%,transparent)] dark:bg-teal-300" />
              Открытая библиотека React-компонентов
            </p>
            <h1 className="mt-6 max-w-2xl font-heading text-4xl leading-[1.04] font-semibold tracking-tight text-balance sm:text-6xl xl:text-7xl">
              Интерфейс — ваш.
              <br />
              До последней строки.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Trikern UI — открытые React-компоненты с понятными исходниками.
              Установите нужное, измените поведение и соберите систему под свой
              продукт — без чёрного ящика.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                render={<Link to="/docs" />}
                className="h-11 w-full px-5 sm:w-auto"
              >
                Начать работу <RiArrowRightLine aria-hidden="true" />
              </Button>
              <Button
                render={<Link to="/components" />}
                variant="outline"
                className="h-11 w-full px-5 sm:w-auto"
              >
                Смотреть компоненты
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <RiCheckLine
                  aria-hidden="true"
                  className="size-3.5 text-teal-700 dark:text-teal-300"
                />
                Исходники остаются у вас
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RiCheckLine
                  aria-hidden="true"
                  className="size-3.5 text-teal-700 dark:text-teal-300"
                />
                Готово к клавиатуре
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem] px-1 pb-5 sm:px-3">
            <div className="home-hero-window relative rounded-3xl border p-2">
              <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2 rounded-full bg-rose-400/80" />
                    <span className="size-2 rounded-full bg-amber-400/80" />
                    <span className="size-2 rounded-full bg-emerald-500/80" />
                  </span>
                  <span className="truncate font-mono text-[11px] text-muted-foreground">
                    workspace / overview
                  </span>
                </div>
                <Badge
                  variant="secondary"
                  className="shrink-0 gap-1.5 text-[10px]"
                >
                  <RiEyeLine aria-hidden="true" className="size-3.5" />
                  Live preview
                </Badge>
              </div>

              <div className="rounded-2xl border bg-background/90 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Рабочее пространство
                    </p>
                    <h2 className="mt-1 font-heading text-lg font-semibold tracking-tight sm:text-xl">
                      Панель продукта
                    </h2>
                  </div>
                  <RiLayoutGridLine
                    aria-hidden="true"
                    className="size-5 text-teal-700 dark:text-teal-300"
                  />
                </div>

                <div className="mt-5 rounded-2xl border bg-muted/25 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium">Прогресс внедрения</span>
                    <span className="font-mono text-muted-foreground">72%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Прогресс внедрения"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={72}
                    className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
                  >
                    <div className="h-full w-[72%] rounded-full bg-teal-700 dark:bg-teal-300" />
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    <div className="flex min-w-0 items-center gap-3 rounded-xl border bg-background p-3">
                      <RiStackLine
                        aria-hidden="true"
                        className="size-4 shrink-0 text-teal-700 dark:text-teal-300"
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold">
                          Компоненты
                        </span>
                        <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                          Исходники под контролем
                        </span>
                      </span>
                      <RiCheckLine
                        aria-hidden="true"
                        className="ml-auto size-4 shrink-0 text-teal-700 dark:text-teal-300"
                      />
                    </div>
                    <div className="flex min-w-0 items-center gap-3 rounded-xl border bg-background p-3">
                      <RiContrast2Line
                        aria-hidden="true"
                        className="size-4 shrink-0 text-teal-700 dark:text-teal-300"
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold">
                          Тема Maia
                        </span>
                        <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                          Контраст и состояния
                        </span>
                      </span>
                      <RiCheckLine
                        aria-hidden="true"
                        className="ml-auto size-4 shrink-0 text-teal-700 dark:text-teal-300"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-emerald-500" />8
                    компонентов готовы
                  </span>
                  <Button size="sm" className="gap-1.5">
                    Продолжить <RiArrowRightLine aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="home-hero-float absolute -bottom-0.5 -left-2 z-10 flex items-center gap-2.5 rounded-2xl border border-border/70 bg-card px-3 py-2.5 shadow-lg shadow-foreground/10 sm:-left-4">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">
                Aa
              </span>
              <span>
                <span className="block text-xs font-semibold">
                  Выверенная типографика
                </span>
                <span className="mt-0.5 block text-[10px] text-muted-foreground">
                  Единая система размеров
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="site-container py-14 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Что входит в библиотеку
            </p>
            <h2 className="mt-3 max-w-lg font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Всё важное для интерфейса — в одном месте
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Изучайте поведение компонентов, копируйте пример и адаптируйте его
            под задачу. Вы управляете исходниками и внешним видом.
          </p>
        </div>
        <ul className="mt-8 divide-y border-y">
          {advantages.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <div className="grid grid-cols-[minmax(0,1fr)_1.25rem] items-start gap-x-4 gap-y-1 py-5 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_1.25rem] sm:items-center">
                <h3 className="font-heading text-base font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="max-w-prose text-sm leading-6 text-muted-foreground sm:col-start-2">
                  {description}
                </p>
                <Icon
                  aria-hidden="true"
                  className="col-start-2 row-start-1 mt-1 size-4 text-muted-foreground/70 sm:col-start-3 sm:row-start-1 sm:mt-0"
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y bg-muted/20">
        <div className="site-container grid gap-8 py-14 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Установка
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Начните с одного компонента
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              Добавьте компонент через shadcn CLI. Исходники появятся в вашем
              проекте, и вы сможете менять стили, поведение и композицию.
            </p>
            <Button
              render={<Link to="/installation" />}
              variant="link"
              className="mt-3 h-auto px-0"
            >
              Читать руководство по установке{" "}
              <RiArrowRightLine aria-hidden="true" />
            </Button>
          </div>
          <CodePanel code={install} title="Добавить кнопку" language="bash" />
        </div>
      </section>

      <section className="site-container py-14 sm:py-20">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Каталог</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Компоненты для каждого слоя UI
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              От элементов формы до составных паттернов для AI-интерфейсов.
            </p>
          </div>
          <Button
            render={<Link to="/components" />}
            variant="outline"
            className="w-fit"
          >
            Открыть каталог <RiArrowRightLine aria-hidden="true" />
          </Button>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {componentCategories.slice(0, 4).map((category, index) => {
            const count = components.filter(
              (component) => component.category === category
            ).length
            const Icon = categoryIcons[index]
            return (
              <Link
                key={category}
                to={`/components?category=${encodeURIComponent(category)}`}
                className="site-card-interactive group rounded-2xl border-border/70 bg-card/85 p-4 shadow-sm shadow-foreground/5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-md bg-muted text-muted-foreground group-hover:text-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="text-xs text-muted-foreground">{count}</span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-medium">{category}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {count} {count === 1 ? "компонент" : "компонентов"}
                    </p>
                  </div>
                  <RiArrowRightLine
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="site-container pb-14 sm:pb-20">
        <div className="site-cta-surface flex flex-col justify-between gap-6 rounded-3xl border border-primary/20 px-6 py-8 text-primary-foreground sm:flex-row sm:items-center sm:px-10 sm:py-9">
          <div className="relative z-10 max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-primary-foreground/65 uppercase">
              Готовы начать?
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              Соберите систему, которая звучит как ваш продукт
            </h2>
            <p className="mt-2 text-sm leading-6 text-primary-foreground/75">
              Выберите компонент, скопируйте исходник и адаптируйте его под свои
              правила.
            </p>
          </div>
          <Button
            render={<Link to="/components" />}
            variant="secondary"
            className="relative z-10 w-fit shrink-0"
          >
            Открыть каталог <RiArrowRightLine aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  )
}
