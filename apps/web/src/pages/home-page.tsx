import { Link } from "react-router-dom"
import {
  RiArrowRightLine,
  RiCommandLine,
  RiContrast2Line,
  RiLayoutGridLine,
  RiStackLine,
} from "@remixicon/react"
import { Button } from "@trikern/ui/components/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
import { CopyButton } from "@/components/copy-button"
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
      <section className="border-b">
        <div className="site-container flex flex-col items-center py-16 text-center sm:py-24">
          <p className="text-sm font-medium text-muted-foreground">
            Открытая библиотека React-компонентов
          </p>
          <h1 className="mt-5 max-w-4xl font-heading text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-6xl sm:leading-[1.05]">
            Компоненты, которые становятся частью вашего кода
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Trikern UI — открытая библиотека компонентов для React. Добавляйте
            нужное через shadcn CLI, меняйте исходники и собирайте интерфейс в
            собственном стиле.
          </p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button
              render={<Link to="/docs" />}
              className="h-10 w-full px-5 sm:w-auto"
            >
              Начать работу <RiArrowRightLine aria-hidden="true" />
            </Button>
            <Button
              render={<Link to="/components" />}
              variant="outline"
              className="h-10 w-full px-5 sm:w-auto"
            >
              Все компоненты
            </Button>
          </div>
          <div className="mt-8 flex w-full max-w-xl items-center gap-2 rounded-lg border bg-muted/30 p-2 sm:gap-3 sm:p-3">
            <code
              aria-label="Команда установки кнопки"
              tabIndex={0}
              className="demo-scrollbar min-w-0 flex-1 overflow-x-auto px-2 py-1 font-mono text-xs whitespace-nowrap text-foreground sm:text-sm"
            >
              {install}
            </code>
            <CopyButton
              value={install}
              label="Копировать"
              className="shrink-0"
            />
          </div>
          <div
            role="group"
            aria-label="Примеры вариантов кнопки"
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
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
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {advantages.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="group rounded-lg transition-colors hover:bg-muted/30"
            >
              <CardHeader className="gap-4">
                <div className="flex size-9 items-center justify-center rounded-md border bg-muted text-muted-foreground transition-colors group-hover:text-foreground">
                  <Icon aria-hidden="true" className="size-4" />
                </div>
                <div>
                  <CardTitle className="text-base">{title}</CardTitle>
                  <CardDescription className="mt-2 text-sm leading-6">
                    {description}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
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
                className="group rounded-lg border bg-card p-4 transition-colors hover:bg-muted/40"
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
        <div className="flex flex-col justify-between gap-5 border-t pt-7 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Создайте интерфейс в своём стиле
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Выберите компонент, скопируйте исходник и адаптируйте под свой
              продукт.
            </p>
          </div>
          <Button render={<Link to="/components" />} className="w-fit">
            Перейти к каталогу <RiArrowRightLine aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  )
}
