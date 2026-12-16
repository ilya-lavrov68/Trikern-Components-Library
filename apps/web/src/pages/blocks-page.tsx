import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import {
  RiArrowRightLine,
  RiCheckboxCircleLine,
  RiLayoutGridLine,
  RiMoreLine,
  RiShieldCheckLine,
  RiUserAddLine,
} from "@remixicon/react"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "@trikern/ui/components/avatar"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
import { Checkbox } from "@trikern/ui/components/checkbox"
import { Field, FieldLabel } from "@trikern/ui/components/field"
import { Input } from "@trikern/ui/components/input"
import { Progress } from "@trikern/ui/components/progress"
import { Separator } from "@trikern/ui/components/separator"
import { CodePanel } from "@/components/code-panel"

type Block = {
  id: string
  title: string
  description: string
  category: string
  code: string
}

const blocks: Block[] = [
  {
    id: "sign-in",
    title: "Форма входа",
    description:
      "Компактный сценарий аутентификации с альтернативным способом входа.",
    category: "Формы",
    code: `import { Button } from "@/components/ui/button"\nimport { Field, FieldLabel } from "@/components/ui/field"\nimport { Input } from "@/components/ui/input"\n\nexport function SignInForm() {\n  return (\n    <form className="grid gap-4">\n      <Field><FieldLabel>Email</FieldLabel><Input type="email" /></Field>\n      <Field><FieldLabel>Пароль</FieldLabel><Input type="password" /></Field>\n      <Button type="submit">Войти</Button>\n    </form>\n  )\n}`,
  },
  {
    id: "invite",
    title: "Приглашение команды",
    description:
      "Несколько email-полей, роль доступа и короткое пояснение для команды.",
    category: "Команда",
    code: `import { Button } from "@/components/ui/button"\nimport { Checkbox } from "@/components/ui/checkbox"\nimport { Field, FieldLabel } from "@/components/ui/field"\nimport { Input } from "@/components/ui/input"\n\nexport function InviteTeammates() {\n  return (\n    <section className="grid gap-4">\n      <Field><FieldLabel>Адреса почты</FieldLabel><Input placeholder="name@example.com" /></Field>\n      <label><Checkbox /> Сделать администраторами</label>\n      <Button>Отправить приглашения</Button>\n    </section>\n  )\n}`,
  },
  {
    id: "workspace",
    title: "Обзор пространства",
    description:
      "Небольшая панель со статусом, участниками и прогрессом проекта.",
    category: "Dashboard",
    code: `import { Badge } from "@/components/ui/badge"\nimport { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"\nimport { Progress } from "@/components/ui/progress"\n\nexport function WorkspaceOverview() {\n  return (\n    <Card>\n      <CardHeader><CardTitle>Рабочее пространство</CardTitle></CardHeader>\n      <CardContent><Badge>Активно</Badge><Progress value={72} /></CardContent>\n    </Card>\n  )\n}`,
  },
  {
    id: "plan",
    title: "Карточка тарифа",
    description: "Цена, список включённых возможностей и ясный call to action.",
    category: "Продукт",
    code: `import { Button } from "@/components/ui/button"\nimport { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"\n\nexport function PlanCard() {\n  return (\n    <Card>\n      <CardHeader><CardTitle>Команда</CardTitle></CardHeader>\n      <CardContent><strong>12 € / месяц</strong></CardContent>\n      <CardFooter><Button>Выбрать план</Button></CardFooter>\n    </Card>\n  )\n}`,
  },
]

const categories = [
  "Все блоки",
  ...Array.from(new Set(blocks.map((block) => block.category))),
]

export function BlocksPage() {
  const [category, setCategory] = useState("Все блоки")
  const visibleBlocks = useMemo(
    () =>
      category === "Все блоки"
        ? blocks
        : blocks.filter((block) => block.category === category),
    [category]
  )

  return (
    <div className="site-container py-10 sm:py-14">
      <header className="grid gap-5 border-b pb-8 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-medium text-teal-700 dark:text-teal-300">
            <RiLayoutGridLine className="size-4" />
            Паттерны интерфейса
          </div>
          <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Blocks
          </h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Готовые композиции из компонентов Trikern UI. Копируйте основу в
            проект и адаптируйте её для своего продукта.
          </p>
        </div>
        <Badge variant="outline" className="w-fit gap-1.5">
          <RiShieldCheckLine className="size-3.5" />
          Открытый исходный код
        </Badge>
      </header>

      <div className="my-6 flex gap-1.5 overflow-x-auto pb-1">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={`shrink-0 rounded-lg px-3 py-2 text-xs transition-colors ${category === item ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {visibleBlocks.map((block) => (
          <article
            key={block.id}
            className="overflow-hidden rounded-2xl border bg-card"
          >
            <div className="flex items-start justify-between gap-4 border-b px-5 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{block.category}</Badge>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    /{block.id}
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-lg font-semibold">
                  {block.title}
                </h2>
                <p className="mt-1 max-w-lg text-xs leading-5 text-muted-foreground">
                  {block.description}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Дополнительные действия: ${block.title}`}
              >
                <RiMoreLine />
              </Button>
            </div>
            <div className="flex min-h-[330px] items-center justify-center bg-[radial-gradient(var(--border)_0.7px,transparent_0.7px)] bg-[length:16px_16px] p-5 sm:p-8">
              <BlockPreview id={block.id} />
            </div>
            <details className="border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
                <span className="inline-flex items-center gap-2">
                  <RiCodeSSlashLineIcon />
                  Показать код
                </span>
                <span className="text-[10px]">tsx</span>
              </summary>
              <div className="px-4 pb-4">
                <CodePanel code={block.code} title={`${block.id}.tsx`} />
              </div>
            </details>
          </article>
        ))}
      </div>

      <section className="mt-14 rounded-2xl border bg-muted/25 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
        <div>
          <p className="font-heading text-lg font-semibold">
            Нужны базовые элементы?
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            В каталоге — интерактивные примеры каждого компонента и инструкции
            по установке.
          </p>
        </div>
        <Button
          render={<Link to="/components" />}
          variant="outline"
          className="mt-4 w-fit sm:mt-0"
        >
          Открыть каталог <RiArrowRightLine />
        </Button>
      </section>
    </div>
  )
}

function BlockPreview({ id }: { id: string }) {
  if (id === "sign-in") {
    return (
      <Card className="w-full max-w-sm rounded-xl shadow-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-1 flex size-10 items-center justify-center rounded-xl bg-foreground text-background">
            <RiShieldCheckLine className="size-5" />
          </div>
          <CardTitle className="text-lg">С возвращением</CardTitle>
          <CardDescription>Войдите в свой аккаунт</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input placeholder="you@example.com" type="email" />
          </Field>
          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel>Пароль</FieldLabel>
              <button
                type="button"
                className="text-xs text-muted-foreground underline underline-offset-4"
              >
                Забыли?
              </button>
            </div>
            <Input placeholder="Введите пароль" type="password" />
          </Field>
          <Button className="mt-1 w-full">Войти в аккаунт</Button>
          <div className="flex items-center gap-3 py-1 text-[10px] text-muted-foreground">
            <Separator className="flex-1" />
            ИЛИ
            <Separator className="flex-1" />
          </div>
          <Button variant="outline" className="w-full">
            Продолжить с GitHub
          </Button>
        </CardContent>
        <CardFooter className="justify-center text-xs text-muted-foreground">
          Нет аккаунта?{" "}
          <button
            type="button"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Создать
          </button>
        </CardFooter>
      </Card>
    )
  }
  if (id === "invite") {
    return (
      <Card className="w-full max-w-md rounded-xl shadow-sm">
        <CardHeader>
          <div className="flex size-10 items-center justify-center rounded-xl bg-muted">
            <RiUserAddLine className="size-5" />
          </div>
          <CardTitle className="mt-2 text-lg">Пригласите команду</CardTitle>
          <CardDescription>
            Вместе вы сможете запустить проект быстрее.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Field>
            <FieldLabel>Email команды</FieldLabel>
            <Input placeholder="коллега@example.com" />
          </Field>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="text-sm font-medium">Доступ администратора</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Можно менять участников и настройки
              </p>
            </div>
            <Checkbox aria-label="Доступ администратора" />
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="flex -space-x-2">
              <Avatar className="ring-2 ring-card">
                <AvatarFallback>ИК</AvatarFallback>
              </Avatar>
              <Avatar className="ring-2 ring-card">
                <AvatarFallback>АК</AvatarFallback>
              </Avatar>
              <Avatar className="ring-2 ring-card">
                <AvatarFallback>МЛ</AvatarFallback>
              </Avatar>
            </div>
            <Button size="sm">Отправить приглашение</Button>
          </div>
        </CardContent>
      </Card>
    )
  }
  if (id === "workspace") {
    return (
      <Card className="w-full max-w-md rounded-xl shadow-sm">
        <CardHeader className="flex-row items-start justify-between gap-3">
          <div>
            <CardDescription>Рабочее пространство</CardDescription>
            <CardTitle className="mt-1 text-xl">Orchid Studio</CardTitle>
          </div>
          <Badge variant="secondary" className="gap-1">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Активно
          </Badge>
        </CardHeader>
        <CardContent className="grid gap-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-muted/50 p-3">
              <p className="text-xs text-muted-foreground">Задачи</p>
              <p className="mt-1 text-xl font-semibold">
                18{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  / 24
                </span>
              </p>
            </div>
            <div className="rounded-lg bg-muted/50 p-3">
              <p className="text-xs text-muted-foreground">Участники</p>
              <div className="mt-1 flex items-center gap-2">
                <AvatarGroup>
                  <Avatar>
                    <AvatarFallback>ИК</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>АК</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>МЛ</AvatarFallback>
                  </Avatar>
                </AvatarGroup>
                <span className="text-xs">+2</span>
              </div>
            </div>
          </div>
          <div>
            <div className="mb-2 flex justify-between text-xs">
              <span>Прогресс запуска</span>
              <span className="text-muted-foreground">72%</span>
            </div>
            <Progress value={72} />
          </div>
          <Separator />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Следующий релиз</span>
            <span className="font-medium text-foreground">18 декабря</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full">
            Открыть проект <RiArrowRightLine />
          </Button>
        </CardFooter>
      </Card>
    )
  }
  return (
    <Card className="w-full max-w-sm rounded-xl shadow-sm">
      <CardHeader>
        <Badge className="w-fit">Рекомендуем</Badge>
        <CardTitle className="mt-3 text-xl">Команда</CardTitle>
        <CardDescription>
          Для совместной работы и роста продукта.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1">
          <span className="font-heading text-4xl font-semibold">12 €</span>
          <span className="text-sm text-muted-foreground">/ месяц</span>
        </div>
        <Separator className="my-5" />
        <ul className="grid gap-3 text-sm">
          <li className="flex gap-2">
            <RiCheckboxCircleLine className="size-4 text-teal-600" />
            До 10 участников
          </li>
          <li className="flex gap-2">
            <RiCheckboxCircleLine className="size-4 text-teal-600" />
            Неограниченные проекты
          </li>
          <li className="flex gap-2">
            <RiCheckboxCircleLine className="size-4 text-teal-600" />
            Общие компоненты
          </li>
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
          Выбрать план <RiArrowRightLine />
        </Button>
      </CardFooter>
    </Card>
  )
}

function RiCodeSSlashLineIcon() {
  return (
    <span aria-hidden="true" className="font-mono text-[10px]">
      &lt;/&gt;
    </span>
  )
}
