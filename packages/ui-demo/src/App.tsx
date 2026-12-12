import * as React from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  BrandMark,
  BrandSection,
  BrandShader,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  ColorPalette,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Field,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  SkeletonGroup,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Typography,
  cn,
  toast,
  tokens,
} from "@trikern/ui"

// ── Каркас витрины ──────────────────────────────────────────────────────────

const SECTIONS = [
  ["brand", "Бренд"],
  ["buttons", "Кнопки"],
  ["forms", "Формы"],
  ["data", "Данные"],
  ["overlays", "Оверлеи"],
  ["feedback", "Отклик"],
  ["tokens", "Токены"],
  ["typography", "Типографика"],
] as const

type SectionId = (typeof SECTIONS)[number][0]

function useTheme() {
  const [dark, setDark] = React.useState(() =>
    typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : false,
  )
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    try {
      localStorage.setItem("trikern-theme", dark ? "dark" : "light")
    } catch {}
  }, [dark])
  return [dark, setDark] as const
}

function Section({
  id,
  title,
  hint,
  children,
}: {
  id: SectionId
  title: string
  hint: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-10 first:border-t-0">
      <div className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{hint}</p>
      </div>
      <div className="grid gap-5">{children}</div>
    </section>
  )
}

function Panel({
  title,
  note,
  className,
  children,
}: {
  title?: string
  note?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("rounded-[var(--radius-item)] border border-border bg-card p-5", className)}>
      {(title || note) && (
        <div className="mb-4 flex flex-wrap items-baseline gap-x-2">
          {title && <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</span>}
          {note && <span className="text-xs text-muted-foreground/70">{note}</span>}
        </div>
      )}
      {children}
    </div>
  )
}

// ── Секции ──────────────────────────────────────────────────────────────────

function BrandHero() {
  return (
    <BrandSection className="rounded-[var(--radius-panel)]">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <BrandMark size={56} variant="brand" />
          <div>
            <div className="font-heading text-3xl font-extrabold tracking-tight text-white">Trikern UI</div>
            <div className="text-sm text-white/70">Дизайн-система: компоненты, токены, логотип, шейдер</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default">v0.1.0</Badge>
          <Badge variant="info">React 18 / 19</Badge>
          <Badge variant="secondary">Tailwind v4</Badge>
          <Badge variant="outline">126 экспортов</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button>Начать</Button>
          <Button variant="secondary">Документация</Button>
          <Button variant="outline">GitHub</Button>
        </div>
      </div>
    </BrandSection>
  )
}

function BrandMarks() {
  return (
    <Panel title="BrandMark" note="5 поверхностей · векторный сквиркл">
      <div className="flex flex-wrap items-end gap-6">
        {(["brand", "dark", "light", "mono", "outline"] as const).map((v) => (
          <div key={v} className="flex flex-col items-center gap-2">
            <BrandMark variant={v} size={48} />
            <span className="text-xs text-muted-foreground">{v}</span>
          </div>
        ))}
        <Separator orientation="vertical" className="h-16" />
        <BrandMark variant="brand" size={40} withWordmark />
      </div>
    </Panel>
  )
}

function Buttons() {
  return (
    <>
      <Panel title="Button" note="6 вариантов × 4 размера">
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">sm</Button>
            <Button size="md">md</Button>
            <Button size="lg">lg</Button>
            <Button size="icon" aria-label="Настройки">
              ⚙
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">Tooltip</Button>
                </TooltipTrigger>
                <TooltipContent>Подсказка Radix</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Button disabled>disabled</Button>
          </div>
        </div>
      </Panel>
      <Panel title="Badge" note="7 вариантов">
        <div className="flex flex-wrap gap-2">
          <Badge>default</Badge>
          <Badge variant="secondary">secondary</Badge>
          <Badge variant="outline">outline</Badge>
          <Badge variant="success">success</Badge>
          <Badge variant="warning">warning</Badge>
          <Badge variant="destructive">destructive</Badge>
          <Badge variant="info">info</Badge>
        </div>
      </Panel>
    </>
  )
}

function Forms() {
  const [checked, setChecked] = React.useState(true)
  const [switched, setSwitched] = React.useState(true)
  const [radio, setRadio] = React.useState("comfortable")
  return (
    <Panel title="Контролы" note="Radix + Field для a11y-связей">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="grid gap-4">
          <Field label="Email" helperText="Рабочая почта — для отчётов" required>
            <Input type="email" placeholder="you@trikern.com" />
          </Field>
          <Field label="Проект" error="Название занято">
            <Input defaultValue="Line Launcher" />
          </Field>
          <Field label="Комментарий" helperText="До 500 символов">
            <Textarea placeholder="Что нужно сделать…" rows={3} />
          </Field>
        </div>
        <div className="grid gap-4">
          <div className="grid gap-1.5">
            <Label>Роль</Label>
            <Select defaultValue="designer">
              <SelectTrigger>
                <SelectValue placeholder="Выберите роль" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="designer">Дизайнер</SelectItem>
                <SelectItem value="engineer">Инженер</SelectItem>
                <SelectItem value="pm">Продакт</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="agree" checked={checked} onCheckedChange={(v) => setChecked(Boolean(v))} />
            <Label htmlFor="agree">Присылать дайджест</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="beta" checked={switched} onCheckedChange={setSwitched} />
            <Label htmlFor="beta">Бета-функции</Label>
          </div>
          <RadioGroup value={radio} onValueChange={setRadio} className="grid gap-2">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="compact" id="r-compact" />
              <Label htmlFor="r-compact">Компактно</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="comfortable" id="r-comfortable" />
              <Label htmlFor="r-comfortable">Комфортно</Label>
            </div>
          </RadioGroup>
        </div>
      </div>
    </Panel>
  )
}

function Data() {
  const rows = [
    { name: "Button", group: "База", exports: 2, status: "готов" },
    { name: "Sheet", group: "Оверлеи", exports: 7, status: "готов" },
    { name: "BrandShader", group: "Бренд", exports: 1, status: "готов" },
    { name: "Table", group: "Данные", exports: 11, status: "готов" },
  ]
  return (
    <>
      <Panel title="Table">
        <Table>
          <TableCaption>Компоненты в этой витрине</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Компонент</TableHead>
              <TableHead>Группа</TableHead>
              <TableHead className="text-right">Экспортов</TableHead>
              <TableHead>Статус</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.name}>
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell className="text-muted-foreground">{r.group}</TableCell>
                <TableCell className="text-right tabular-nums">{r.exports}</TableCell>
                <TableCell>
                  <Badge variant="success">{r.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell>Всего</TableCell>
              <TableCell />
              <TableCell className="text-right tabular-nums">{rows.reduce((a, r) => a + r.exports, 0)}</TableCell>
              <TableCell />
            </TableRow>
          </TableFooter>
        </Table>
      </Panel>
      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="Progress">
          <div className="grid gap-3">
            <Progress value={68} showValue label="Загрузка" />
            <Progress value={32} showValue label="Выполнено" />
            <Progress value={null} label="Неопределённый" />
          </div>
        </Panel>
        <Panel title="Avatar · Skeleton · Separator">
          <div className="grid gap-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://github.com/ilya-lavrov68.png" alt="Автор" />
                <AvatarFallback>TR</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>UI</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <div className="font-medium">Trikern</div>
                <div className="text-muted-foreground">дизайн-система</div>
              </div>
            </div>
            <Separator />
            <SkeletonGroup className="grid gap-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-3/4" />
            </SkeletonGroup>
          </div>
        </Panel>
      </div>
      <Panel title="Accordion · Tabs">
        <div className="grid gap-6 md:grid-cols-2">
          <Accordion type="single" collapsible defaultValue="a1">
            <AccordionItem value="a1">
              <AccordionTrigger>Что внутри пакета?</AccordionTrigger>
              <AccordionContent>31 компонент, токены, логотип и WebGL2-шейдер.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="a2">
              <AccordionTrigger>Какие форматы?</AccordionTrigger>
              <AccordionContent>Двойной ESM + CJS, типы .d.ts, отдельный styles.css.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="a3">
              <AccordionTrigger>Нужен ли Tailwind?</AccordionTrigger>
              <AccordionContent>Да, v4 у потребителя. Пакет отдаёт токены и утилиты.</AccordionContent>
            </AccordionItem>
          </Accordion>
          <Tabs defaultValue="code">
            <TabsList>
              <TabsTrigger value="code">Код</TabsTrigger>
              <TabsTrigger value="preview">Превью</TabsTrigger>
              <TabsTrigger value="props">Пропсы</TabsTrigger>
            </TabsList>
            <TabsContent value="code">
              <pre className="overflow-x-auto rounded-[var(--radius-control)] bg-muted p-3 text-xs">
                <code>{`import { Button } from "@trikern/ui"\n\n<Button variant="outline">Готово</Button>`}</code>
              </pre>
            </TabsContent>
            <TabsContent value="preview">
              <Button size="sm">Готово</Button>
            </TabsContent>
            <TabsContent value="props">
              <p className="text-sm text-muted-foreground">variant: default | secondary | outline | ghost | link | destructive</p>
            </TabsContent>
          </Tabs>
        </div>
      </Panel>
    </>
  )
}

function Overlays() {
  return (
    <Panel title="Диалоги, панели, меню" note="Radix · только на клиенте">
      <div className="flex flex-wrap gap-2">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Удалить проект?</DialogTitle>
              <DialogDescription>Действие необратимо. Файлы останутся в архиве 30 дней.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Отмена</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="destructive">Удалить</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {(["right", "left", "bottom"] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild>
              <Button variant="outline">Sheet {side}</Button>
            </SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>Панель ({side})</SheetTitle>
                <SheetDescription>Компактная настройка справа, слева или снизу.</SheetDescription>
              </SheetHeader>
              <div className="grid gap-3 py-4">
                <Field label="Имя">
                  <Input placeholder="Новый проект" />
                </Field>
                <Field label="Описание">
                  <Textarea rows={3} placeholder="Коротко о задаче" />
                </Field>
              </div>
              <SheetFooter>
                <SheetClose asChild>
                  <Button variant="ghost">Отмена</Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button>Сохранить</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">DropdownMenu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>Действия</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Открыть</DropdownMenuItem>
            <DropdownMenuItem>Дублировать</DropdownMenuItem>
            <DropdownMenuItem>Экспорт</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Удалить</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Popover</Button>
          </PopoverTrigger>
          <PopoverContent>
            <div className="grid gap-2">
              <div className="text-sm font-medium">Быстрая заметка</div>
              <Textarea rows={2} placeholder="Текст…" />
              <Button size="sm">Сохранить</Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </Panel>
  )
}

function Feedback() {
  return (
    <Panel title="Alert · Toast">
      <div className="grid gap-3">
        <Alert>
          <AlertTitle>Обычное сообщение</AlertTitle>
          <AlertDescription>Компоненты собраны из одного источника.</AlertDescription>
        </Alert>
        <Alert variant="success">
          <AlertTitle>Готово</AlertTitle>
          <AlertDescription>Пакет установлен: 126 экспортов в ESM и CJS.</AlertDescription>
        </Alert>
        <Alert variant="warning">
          <AlertTitle>Внимание</AlertTitle>
          <AlertDescription>Нужен Tailwind v4 у потребителя.</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertTitle>Ошибка</AlertTitle>
          <AlertDescription>Тип не найден — проверьте версию TypeScript.</AlertDescription>
        </Alert>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button
            variant="outline"
            onClick={() =>
              toast("Компонент отрисован", { description: "Sonner + брендовые токены" })
            }
          >
            Показать toast
          </Button>
        </div>
      </div>
    </Panel>
  )
}

function Tokens() {
  const swatches = [
    ["--primary", tokens.color.primary, "BrandAccent"],
    ["--accent-active", "#487AFF", "ActiveBrandAccent"],
    ["--destructive", "#F87171", "destructive"],
    ["--success", "#4ADE80", "success"],
    ["--warning", "#FBBF24", "warning"],
    ["--info", "#8EADFF", "info"],
  ] as const
  return (
    <Panel title="Брендовые токены" note="зафиксированы брендбуком">
      <div className="grid gap-5">
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map(([name, hex, label]) => (
            <div key={name} className="grid gap-1.5">
              <div
                className="h-20 rounded-[var(--radius-control)] border border-black/10"
                style={{ background: `var(${name})` }}
              />
              <div className="text-xs font-medium">{label}</div>
              <code className="text-xs text-muted-foreground">{hex}</code>
            </div>
          ))}
        </div>
        <Separator />
        <ColorPalette />
      </div>
    </Panel>
  )
}

function TypographyScale() {
  return (
    <Panel title="Typography">
      <div className="grid gap-3">
        <Typography variant="display">Display</Typography>
        <Typography variant="h1">Заголовок h1</Typography>
        <Typography variant="h2">Заголовок h2</Typography>
        <Typography variant="h3">Заголовок h3</Typography>
        <Typography variant="lead">Лид — вводный абзац покрупнее.</Typography>
        <Typography variant="body">Обычный текст для интерфейсов и документов.</Typography>
        <Typography variant="muted">Приглушённый текст.</Typography>
        <Typography variant="caption">Caption · подпись</Typography>
        <Typography variant="code">const ui = "@trikern/ui"</Typography>
        <Typography variant="blockquote">Цитата в брендовом стиле.</Typography>
      </div>
    </Panel>
  )
}

// ── Корневой компонент ─────────────────────────────────────────────────────

export default function App() {
  const [dark, setDark] = useTheme()
  const [active, setActive] = React.useState<SectionId>("brand")
  const shaderRef = React.useRef<React.ComponentRef<typeof BrandShader>>(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id as SectionId)
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.5] },
    )
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-[min(92%,72rem)] items-center gap-4">
          <BrandMark size={32} withWordmark wordmarkClassName="font-heading font-bold tracking-tight" />
          <Badge variant="outline" className="hidden sm:inline-flex">
            @trikern/ui
          </Badge>
          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {SECTIONS.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={cn(
                  "rounded-[var(--radius-pill)] px-3 py-1.5 text-sm transition-colors",
                  active === id
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Button
              variant="ghost"
              size="icon"
              aria-label={dark ? "Светлая тема" : "Тёмная тема"}
              onClick={() => setDark(!dark)}
            >
              {dark ? "☀" : "☾"}
            </Button>
            <Button size="sm" onClick={() => shaderRef.current?.emphasize?.()}>
              Шейдер
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-[min(92%,72rem)] py-8">
        <BrandSection className="mb-2 rounded-[var(--radius-panel)]">
          <div className="grid gap-6">
            <div className="flex items-center gap-4">
              <BrandMark size={56} />
              <div>
                <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                  Trikern UI
                </h1>
                <p className="text-sm text-white/70">Дизайн-система: компоненты, токены, логотип, шейдер</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>v0.1.0</Badge>
              <Badge variant="info">React 18 / 19</Badge>
              <Badge variant="secondary">Tailwind v4</Badge>
              <Badge variant="outline">126 экспортов</Badge>
            </div>
          </div>
        </BrandSection>

        <Separator className="my-2" />

        <Section id="brand" title="Бренд" hint="BrandMark, BrandShader, BrandSection">
          <BrandMarks />
        </Section>
        <Section id="buttons" title="Кнопки" hint="Button, Badge">
          <Buttons />
        </Section>
        <Section id="forms" title="Формы" hint="Field, Input, Select, Checkbox, Switch, RadioGroup, Textarea">
          <Forms />
        </Section>
        <Section id="data" title="Данные" hint="Table, Progress, Avatar, Skeleton, Separator, Accordion, Tabs">
          <Data />
        </Section>
        <Section id="overlays" title="Оверлеи" hint="Dialog, Sheet, DropdownMenu, Popover, Tooltip">
          <Overlays />
        </Section>
        <Section id="feedback" title="Отклик" hint="Alert, Toast">
          <Feedback />
        </Section>
        <Section id="tokens" title="Токены" hint="CSS-переменные и ColorPalette">
          <Tokens />
        </Section>
        <Section id="typography" title="Типографика" hint="Typography, 11 вариантов">
          <TypographyScale />
        </Section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex w-[min(92%,72rem)] flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <BrandMark size={24} variant="mono" />
          <span>© {new Date().getFullYear()} Trikern. Дизайн-система Trikern.</span>
          <span className="ml-auto font-mono text-xs">@trikern/ui v0.1.0</span>
        </div>
      </footer>

      {/* Шейдер для императивного вызова из шапки */}
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.04]">
        <BrandShader ref={shaderRef} introOnMount={false} />
      </div>

      <Toaster />
    </div>
  )
}
