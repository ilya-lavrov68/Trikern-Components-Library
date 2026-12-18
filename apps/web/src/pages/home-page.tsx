import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
import { Checkbox } from "@trikern/ui/components/checkbox"
import { Field, FieldLabel } from "@trikern/ui/components/field"
import { Input } from "@trikern/ui/components/input"
import { Switch } from "@trikern/ui/components/switch"
import { CodePanel } from "@/components/code-panel"
import { components } from "@/lib/catalog"

const installCommand = "pnpm dlx shadcn@latest add button --base base"

export function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="border-b">
        <div className="site-container flex flex-col items-center gap-3 px-4 py-10 text-center md:py-16 lg:py-20">
          <Badge variant="secondary" className="gap-1.5 bg-muted">
            Trikern UI <ChevronRight aria-hidden="true" className="size-3" />
            Base UI
          </Badge>
          <h1 className="max-w-4xl text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Основа для вашей дизайн-системы
          </h1>
          <p className="max-w-3xl text-base text-balance text-muted-foreground sm:text-lg">
            React-компоненты в стиле shadcn/ui, построенные на Base UI. Берите
            исходный код, добавляйте нужное и меняйте под свой продукт.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <Button render={<Link to="/installation" />}>Начать работу</Button>
            <Button render={<Link to="/components" />} variant="secondary">
              Смотреть компоненты
            </Button>
          </div>
        </div>
      </section>

      <section className="site-container w-full py-8 md:py-12">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Компоненты в интерфейсе
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Примеры собраны из тех же компонентов, что доступны в каталоге.
            </p>
          </div>
          <Button
            render={<Link to="/components" />}
            variant="outline"
            size="sm"
          >
            Все компоненты <ChevronRight aria-hidden="true" />
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="overflow-hidden">
            <CardHeader className="border-b bg-muted/30">
              <CardTitle className="text-sm">Кнопки</CardTitle>
              <CardDescription>Варианты для основных действий</CardDescription>
            </CardHeader>
            <CardContent className="flex min-h-32 flex-wrap items-center gap-2">
              <Button>Сохранить</Button>
              <Button variant="secondary">Отмена</Button>
              <Button variant="outline">Открыть</Button>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="border-b bg-muted/30">
              <CardTitle className="text-sm">Поля формы</CardTitle>
              <CardDescription>Подписи и базовые состояния</CardDescription>
            </CardHeader>
            <CardContent className="min-h-32">
              <Field>
                <FieldLabel htmlFor="home-email">Электронная почта</FieldLabel>
                <Input
                  id="home-email"
                  type="email"
                  placeholder="name@example.com"
                />
              </Field>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="border-b bg-muted/30">
              <CardTitle className="text-sm">Настройки</CardTitle>
              <CardDescription>Формы и выбор состояний</CardDescription>
            </CardHeader>
            <CardContent className="grid min-h-32 content-center gap-4">
              <label className="flex items-center gap-3 text-sm">
                <Checkbox defaultChecked />
                Уведомления по почте
              </label>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm">Автоматические обновления</span>
                <Switch defaultChecked aria-label="Автоматические обновления" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-y bg-muted/20">
        <div className="site-container grid w-full gap-6 py-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center md:py-12">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Добавляйте только нужное
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              Установите компонент через shadcn CLI. Код появится в вашем
              проекте и останется доступен для изменений.
            </p>
            <Button
              render={<Link to="/installation" />}
              variant="link"
              className="mt-3 h-auto px-0"
            >
              Руководство по установке <ChevronRight aria-hidden="true" />
            </Button>
          </div>
          <CodePanel code={installCommand} title="Терминал" language="bash" />
        </div>
      </section>

      <section className="site-container w-full py-8 md:py-12">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              В библиотеке
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {components.length} компонентов и паттернов для React.
            </p>
          </div>
          <Button
            render={<Link to="/components" />}
            variant="outline"
            size="sm"
          >
            Открыть каталог <ChevronRight aria-hidden="true" />
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-4">
          {components.slice(0, 12).map((component) => (
            <Link
              key={component.slug}
              to={`/components/${component.slug}`}
              className="group flex items-center justify-between gap-3 border-t py-3 text-sm hover:text-foreground"
            >
              <span className="text-muted-foreground group-hover:text-foreground">
                {component.name}
              </span>
              <ChevronRight
                aria-hidden="true"
                className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
