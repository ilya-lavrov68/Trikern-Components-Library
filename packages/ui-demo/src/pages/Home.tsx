import * as React from "react"
import { AltArrowRightIcon, CheckCircleIcon, LinkIcon } from "@solar-icons/react/linear"

import {
  Avatar,
  AvatarFallback,
  Badge,
  BrandMark,
  BrandShader,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CodeBlock,
  DatePicker,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Field,
  Input,
  Progress,
  Separator,
  Switch,
  Toggle,
} from "@trikern/ui"

import { ResizableCodePreview } from "../lib/ui"
import { navigate } from "../lib/routing"

const HomeActivityChart = React.lazy(() => import("../components/HomeActivityChart"))

function ActivityChartSlot() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [isNearViewport, setIsNearViewport] = React.useState(false)

  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (!("IntersectionObserver" in window)) {
      setIsNearViewport(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsNearViewport(true)
        observer.disconnect()
      }
    }, { rootMargin: "160px" })
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="h-44 min-w-0 overflow-hidden">
      {isNearViewport ? (
        <React.Suspense fallback={<div aria-hidden="true" className="h-full rounded-[var(--radius-item)] bg-muted/40" />}>
          <HomeActivityChart />
        </React.Suspense>
      ) : (
        <div aria-hidden="true" className="h-full rounded-[var(--radius-item)] bg-muted/40" />
      )}
    </div>
  )
}

const GRADIENT_CODE = `import { BrandShader, BrandMark } from "@trikern/ui"

<div className="relative overflow-hidden">
  <BrandShader />
  <BrandMark variant="white" size={32} />
</div>`

const INSTALL_CODE = `npm pack -w @trikern/ui
npm i /path/to/trikern-ui-0.1.0.tgz

import "@trikern/ui/styles.css"
import { Button, Card } from "@trikern/ui"`

export default function Home() {
  const [targetDate, setTargetDate] = React.useState<Date | undefined>(() => new Date(2026, 11, 20))

  return (
    <div className="home-page grid min-w-0 gap-10 sm:gap-12 lg:gap-14">
      <section className="home-hero relative isolate mx-auto w-full max-w-5xl overflow-hidden rounded-[var(--radius-panel)]">
        <BrandShader themeBackground className="home-hero-shader z-0" />
        <div className="relative z-10 flex flex-col items-center text-center">
          <Badge variant="outline" className="rounded-full px-3 py-1 text-micro font-medium">
            React components for product interfaces
          </Badge>
          {/* avoid-ai-design-ignore: L1 — the supplied reference explicitly uses this centered hero */}
          <h1 className="mt-6 max-w-5xl font-heading text-h1 font-bold tracking-tight sm:text-display">
            Фундамент для вашей дизайн-системы
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lead">
            Доступные компоненты с рабочими состояниями, токенами и кодом. Соберите интерфейс Trikern под свой продукт — без повторной сборки базовых паттернов.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button rightIcon={<AltArrowRightIcon aria-hidden="true" />} onClick={() => navigate("components")}>
              Смотреть компоненты
            </Button>
            <Button
              variant="outline"
              onClick={() => document.getElementById("installation")?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              Установка
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-micro text-foreground/80">
            <span>73 компонента</span>
            <Separator orientation="vertical" className="h-4" />
            <span>React 18 / 19</span>
            <Separator orientation="vertical" className="h-4" />
            <span>Tailwind v4</span>
          </div>
        </div>
      </section>

      <section aria-label="Примеры компонентов Trikern UI" className="home-mosaic grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Card padding="compact" className="home-mosaic-card home-card--controls rounded-[var(--radius-panel)] gap-4 xl:row-span-2">
          <CardHeader className="gap-1">
            <CardTitle className="text-small">Интерфейсные элементы</CardTitle>
            <p className="text-micro text-muted-foreground">Собраны из компонентов библиотеки</p>
          </CardHeader>
          <CardContent className="grid gap-4">
            <ButtonGroup className="max-w-full">
              <Button size="sm" className="min-w-0">Button</Button>
              <Button size="sm" variant="secondary" className="min-w-0">Secondary</Button>
              <Button size="sm" variant="outline" className="min-w-0">Outline</Button>
            </ButtonGroup>
            <Field label="Имя">
              <Input variant="filled" inputSize="sm" placeholder="Название проекта" />
            </Field>
            <Field label="Сообщение">
              <Input variant="filled" inputSize="sm" placeholder="Напишите заметку" />
            </Field>
            <Separator />
            <div className="flex items-center justify-between gap-3">
              <Badge variant="outline">Badge</Badge>
              <div className="flex items-center gap-3">
                <Toggle aria-label="Переключить режим" className="size-8 rounded-full px-0 text-micro font-bold">B</Toggle>
                <Switch defaultChecked aria-label="Включить уведомления" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card padding="compact" className="home-mosaic-card home-card--chart rounded-[var(--radius-panel)] gap-4 xl:row-span-2">
          <CardHeader className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <CardTitle className="text-small">История изменений</CardTitle>
              <p className="mt-1 text-micro text-muted-foreground">Активность за последние 6 месяцев</p>
            </div>
            <Badge variant="secondary">2026</Badge>
          </CardHeader>
          <CardContent className="grid min-h-0 min-w-0 flex-1 content-between gap-4 grid-cols-[minmax(0,1fr)]">
            <ActivityChartSlot />
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[var(--radius-item)] bg-muted/70 p-3">
                <p className="text-nano text-muted-foreground">За месяц</p>
                <p className="mt-1 text-small font-semibold tabular-nums">42 изменения</p>
              </div>
              <div className="rounded-[var(--radius-item)] bg-muted/70 p-3">
                <p className="text-nano text-muted-foreground">Компонентов</p>
                <p className="mt-1 text-small font-semibold tabular-nums">73 в пакете</p>
              </div>
            </div>
            <Button variant="outline" size="sm" fullWidth onClick={() => navigate("showcase")}>
              Открыть витрину
            </Button>
          </CardContent>
        </Card>

        <Card padding="compact" className="home-mosaic-card home-card--form rounded-[var(--radius-panel)] gap-4 xl:row-span-2">
          <CardHeader className="gap-1">
            <CardTitle className="text-small">Новая цель</CardTitle>
            <p className="text-micro text-muted-foreground">Форма на тех же полях и кнопках</p>
          </CardHeader>
          <CardContent className="grid content-start gap-4">
            <Field label="Название цели">
              <Input variant="filled" placeholder="Например, новый запуск" />
            </Field>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Сумма">
                <Input variant="filled" inputSize="sm" type="number" defaultValue="15000" />
              </Field>
              <Field label="Дата">
                <DatePicker
                  value={targetDate}
                  onChange={setTargetDate}
                  placeholder="Выберите дату"
                  className="h-8 min-w-0 px-2 text-micro"
                />
              </Field>
            </div>
            <div className="mt-1 grid gap-2">
              <Button fullWidth>Создать цель</Button>
              <Button variant="outline" fullWidth>Отмена</Button>
            </div>
          </CardContent>
        </Card>

        <Card variant="media" className="home-mosaic-card home-card--shader rounded-[var(--radius-panel)] md:col-span-2 xl:col-span-2 xl:row-span-2">
          <div className="flex items-center justify-between gap-3 px-5 py-4">
            <div className="min-w-0">
              <CardTitle className="text-small">Фирменный фон</CardTitle>
              <p className="mt-1 text-micro text-muted-foreground">На широком экране оба блока видны рядом; на телефоне переключайтесь между вкладками</p>
            </div>
            <Badge variant="outline" className="shrink-0">BrandShader</Badge>
          </div>
          <div className="min-w-0 px-3 pb-3 sm:px-4 sm:pb-4">
            <ResizableCodePreview
              className="h-[22rem]"
              filename="BrandShader.tsx"
              code={GRADIENT_CODE}
              preview={(
                <div className="relative flex h-full min-h-40 flex-col justify-between overflow-hidden rounded-[var(--radius-item)] bg-black p-5">
                  <BrandShader className="z-0" />
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <BrandMark variant="white" size={30} />
                    <Badge variant="on-strong">Hazeglow</Badge>
                  </div>
                  <div className="relative z-10">
                    <h3 className="font-heading text-h3 font-bold text-white">Форма и цвет</h3>
                    <p className="mt-1 max-w-xs text-micro text-white/80">
                      Настоящий брендовый шейдер, а не статичная картинка.
                    </p>
                  </div>
                </div>
              )}
            />
          </div>
        </Card>
      </section>

      <section aria-label="Блоки и состояния" className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Card padding="compact" className="rounded-[var(--radius-panel)] gap-4 xl:col-span-2">
          <CardHeader className="flex items-start justify-between gap-2">
            <div>
              <CardTitle className="text-small">Состояние проекта</CardTitle>
              <p className="mt-1 text-micro text-muted-foreground">Прогресс — часть интерфейса, не украшение</p>
            </div>
            <Badge variant="success">В работе</Badge>
          </CardHeader>
          <CardContent className="grid gap-5">
            <div className="flex items-end justify-between gap-3">
              <span className="font-heading text-h2 font-bold tabular-nums">68%</span>
              <span className="text-micro text-muted-foreground">Следующий релиз через 4 дня</span>
            </div>
            <Progress value={68} aria-label="Готовность проекта" />
            <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
              <div className="flex -space-x-2">
                {(["AL", "MK", "ST"] as const).map((name) => (
                  <Avatar key={name} size="sm" className="border-2 border-card">
                    <AvatarFallback name={name} />
                  </Avatar>
                ))}
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate("data")}>
                Участники
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card padding="compact" className="rounded-[var(--radius-panel)] xl:col-span-1">
          <CardHeader className="gap-1">
            <CardTitle className="text-small">Пустое состояние</CardTitle>
            <p className="text-micro text-muted-foreground">Причина и следующее действие</p>
          </CardHeader>
          <CardContent>
            <div className="rounded-[var(--radius-item)] border border-border">
              <Empty className="gap-3 px-3 py-5">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <LinkIcon aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-small">Нет связей</EmptyTitle>
                  <EmptyDescription className="text-micro">Добавьте первый проект.</EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button size="sm" variant="outline">Добавить</Button>
                </EmptyContent>
              </Empty>
            </div>
          </CardContent>
        </Card>

        <Card padding="compact" className="rounded-[var(--radius-panel)] xl:col-span-2">
          <CardHeader className="flex items-start justify-between gap-2">
            <div>
              <CardTitle className="text-small">Настройки и завершение</CardTitle>
              <p className="mt-1 text-micro text-muted-foreground">Выбор, статус и действие в одной панели</p>
            </div>
            <CheckCircleIcon className="size-5 text-muted-foreground" aria-hidden="true" />
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center justify-between gap-3 rounded-[var(--radius-item)] bg-muted/60 p-3">
              <div>
                <p className="text-small font-medium">Еженедельный отчёт</p>
                <p className="text-micro text-muted-foreground">Каждый понедельник</p>
              </div>
              <Switch defaultChecked aria-label="Включить еженедельный отчёт" />
            </div>
            <div className="flex items-center gap-3">
              <Button className="flex-1">Сохранить настройки</Button>
              <Button variant="ghost" size="icon" aria-label="Открыть компоненты" onClick={() => navigate("buttons")}>
                <AltArrowRightIcon aria-hidden="true" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="installation" className="grid min-w-0 scroll-mt-20 gap-6 border-t border-border pt-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="text-micro font-medium text-muted-foreground">Начало работы</p>
          <h2 className="mt-1 font-heading text-h2 font-semibold tracking-tight">Установка</h2>
          <p className="mt-2 max-w-md text-base leading-relaxed text-muted-foreground">
            Пакет пока не опубликован в npm. Соберите архив из репозитория и подключите его к приложению.
          </p>
          <Button className="mt-5" variant="outline" onClick={() => navigate("tokens")}>
            Сначала изучить токены
          </Button>
        </div>
        <CodeBlock code={INSTALL_CODE} language="bash" filename="installation" className="min-w-0" />
      </section>
    </div>
  )
}
