import { Link } from "react-router-dom"
import {
  RiArrowRightLine,
  RiCheckLine,
  RiCodeSSlashLine,
  RiCommandLine,
  RiContrast2Line,
  RiLayoutGridLine,
  RiStackLine,
} from "@remixicon/react"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
import { components, componentCategories } from "@/lib/catalog"

const advantages = [
  {
    icon: RiCodeSSlashLine,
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
      "Готовые примеры и удобный поиск помогают сразу перейти от идеи к интерфейсу.",
  },
]

const install = "pnpm dlx shadcn@latest add button --base ui-sdk"

export function HomePage() {
  return (
    <div className="pb-8">
      <section className="relative isolate overflow-hidden border-b bg-background">
        <div
          aria-hidden="true"
          className="quiet-grid absolute inset-0 -z-10 opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute top-8 -right-32 -z-10 size-[30rem] rounded-full bg-teal-500/10 blur-3xl"
        />
        <div className="site-container grid items-center gap-12 py-14 sm:py-20 lg:min-h-[570px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:py-24">
          <div className="max-w-2xl">
            <Badge
              variant="outline"
              className="gap-2 rounded-full px-3 py-1.5 text-xs font-medium"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-teal-500"
              />
              Открытая библиотека React-компонентов
            </Badge>
            <h1 className="mt-7 max-w-2xl font-heading text-5xl leading-[1.02] font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Интерфейс — ваш.{" "}
              <span className="text-muted-foreground">Основа уже есть.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Trikern UI — доступные, адаптивные компоненты для React, которые
              можно собрать в свою дизайн-систему и спокойно менять под продукт.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button render={<Link to="/docs" />} className="h-11 px-5">
                Начать работу <RiArrowRightLine aria-hidden="true" />
              </Button>
              <Button
                render={<Link to="/components" />}
                variant="outline"
                className="h-11 px-5"
              >
                Изучить компоненты
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <RiCheckLine className="size-3.5 text-teal-600" />
                MIT лицензия
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RiCheckLine className="size-3.5 text-teal-600" />
                React + Tailwind CSS
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RiCheckLine className="size-3.5 text-teal-600" />
                Свои стили и токены
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px]">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-teal-500/10 via-transparent to-sky-500/10 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl border bg-card/95 shadow-xl shadow-black/[0.04]">
              <div className="flex h-12 items-center justify-between border-b px-4">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="size-2 rounded-full bg-rose-300" />
                  <span className="size-2 rounded-full bg-amber-300" />
                  <span className="size-2 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  компоненты / кнопки
                </span>
                <span className="size-5" />
              </div>
              <div className="grid gap-4 p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-heading text-lg font-medium">
                      Кнопки для вашего продукта
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Варианты, состояния, иконки
                    </p>
                  </div>
                  <Badge variant="secondary" className="shrink-0">
                    Готово к сборке
                  </Badge>
                </div>
                <div className="rounded-xl border bg-background p-5 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button size="sm">Сохранить</Button>
                    <Button size="sm" variant="secondary">
                      Вторичная
                    </Button>
                    <Button size="sm" variant="outline">
                      Контурная
                    </Button>
                    <Button size="sm" variant="ghost">
                      Призрачная
                    </Button>
                  </div>
                  <div className="my-5 border-t" />
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div
                      className="flex -space-x-2"
                      aria-label="Три участника команды"
                    >
                      <span className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-emerald-100 text-[10px] font-semibold text-emerald-800">
                        ИК
                      </span>
                      <span className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-sky-100 text-[10px] font-semibold text-sky-800">
                        АК
                      </span>
                      <span className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-violet-100 text-[10px] font-semibold text-violet-800">
                        МЛ
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      Все системы в норме
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-muted/55 px-3.5 py-3">
                  <div className="flex items-center gap-2.5">
                    <RiCodeSSlashLine className="size-4 text-muted-foreground" />
                    <span className="font-mono text-xs">
                      components/button.tsx
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    составной · доступный
                  </span>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-12 size-28 rounded-full border border-teal-500/20"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="site-container py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-teal-700 uppercase dark:text-teal-300">
              Собирайте, а не начинайте с нуля
            </p>
            <h2 className="mt-3 max-w-lg font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Всё важное для интерфейса — в одном месте
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Берите готовую основу, изучайте реальное поведение компонентов,
            копируйте пример и адаптируйте его под вашу задачу. Вы управляете
            кодом и внешним видом.
          </p>
        </div>
        <div className="mt-9 grid gap-3 md:grid-cols-3">
          {advantages.map(({ icon: Icon, title, description }, index) => (
            <Card
              key={title}
              className="group rounded-2xl border-border/80 bg-card transition-colors hover:bg-muted/35"
            >
              <CardHeader className="gap-4">
                <div className="flex size-10 items-center justify-center rounded-xl border bg-background text-teal-700 shadow-sm transition-transform group-hover:-translate-y-0.5 dark:text-teal-300">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-base">
                    0{index + 1} · {title}
                  </CardTitle>
                  <CardDescription className="mt-2 text-sm leading-6">
                    {description}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y bg-muted/25 py-16 sm:py-20">
        <div className="site-container grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-teal-700 uppercase dark:text-teal-300">
              Начните с одного компонента
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Установка без лишних шагов
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              Добавьте компонент через shadcn CLI и получите код в своём
              проекте. Затем изменяйте стили, поведение и композицию как вам
              нужно.
            </p>
            <Button
              render={<Link to="/installation" />}
              variant="ghost"
              className="mt-4 px-0 text-teal-800 hover:bg-transparent hover:text-teal-700 dark:text-teal-200"
            >
              Читать руководство по установке{" "}
              <RiArrowRightLine aria-hidden="true" />
            </Button>
          </div>
          <div className="overflow-hidden rounded-2xl border bg-[#111316] text-white shadow-lg shadow-black/5">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-mono text-xs text-white/65">терминал</span>
              <span aria-hidden="true" className="flex gap-1.5">
                <i className="size-2 rounded-full bg-white/20" />
                <i className="size-2 rounded-full bg-white/20" />
                <i className="size-2 rounded-full bg-white/20" />
              </span>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-7 sm:p-7">
              <code>
                <span className="text-teal-300">$</span> {install}
                {"\n"}
                <span className="text-white/45">
                  # Компонент добавлен в ваш проект
                </span>
                {"\n"}
                <span className="text-teal-300">$</span> pnpm dev
              </code>
            </pre>
            <div className="flex items-center gap-2 border-t border-white/10 px-5 py-3 text-xs text-white/55">
              <RiCheckLine className="size-3.5 text-teal-300" />
              Исходники остаются у вас — без runtime-зависимости
            </div>
          </div>
        </div>
      </section>

      <section className="site-container py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-teal-700 uppercase dark:text-teal-300">
              Библиотека
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Компоненты для каждого слоя UI
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              От простых элементов формы до составных паттернов для
              AI-интерфейсов.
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
            const Icon = [
              RiStackLine,
              RiLayoutGridLine,
              RiCommandLine,
              RiContrast2Line,
            ][index]
            return (
              <Link
                key={category}
                to={`/components?category=${encodeURIComponent(category)}`}
                className="group rounded-2xl border bg-card p-4 transition-colors hover:bg-muted/40"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground group-hover:text-foreground">
                    <Icon className="size-4" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(count).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-medium">{category}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {count} {count === 1 ? "компонент" : "компонентов"}
                    </p>
                  </div>
                  <RiArrowRightLine
                    aria-hidden="true"
                    className="size-4 translate-x-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-foreground"
                  />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="site-container pb-12">
        <div className="relative overflow-hidden rounded-3xl border bg-foreground px-6 py-9 text-background sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-10 size-72 rounded-full border border-background/10"
          />
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-2 size-56 rounded-full border border-background/10"
          />
          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <Badge
                variant="outline"
                className="border-background/20 bg-background/5 text-background"
              >
                {components.length} компонентов
              </Badge>
              <h2 className="mt-4 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                Создайте интерфейс, который выглядит как ваш
              </h2>
              <p className="mt-2 text-sm leading-6 text-background/65">
                Всё начинается с открытого каталога и одного понятного примера.
              </p>
            </div>
            <Button
              render={<Link to="/components" />}
              variant="secondary"
              className="w-fit"
            >
              Перейти к каталогу <RiArrowRightLine aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
