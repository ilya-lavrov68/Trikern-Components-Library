import * as React from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Progress,
  Separator,
  Skeleton,
  SkeletonGroup,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableEmpty,
  TableFooter,
  TableHead,
  TableHeader,
  TableLoading,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@trikern/ui"

import { Demo, PageHeader } from "../lib/ui"

const ROWS = [
  { name: "Button", group: "База", exports: 2, status: "готов" as const },
  { name: "Sheet", group: "Оверлеи", exports: 7, status: "готов" as const },
  { name: "BrandShader", group: "Бренд", exports: 1, status: "бета" as const },
  { name: "Table", group: "Данные", exports: 11, status: "готов" as const },
  { name: "Dialog", group: "Оверлеи", exports: 8, status: "готов" as const },
]

export default function DataPage() {
  const [loading, setLoading] = React.useState(false)
  const [empty, setEmpty] = React.useState(false)

  return (
    <div className="grid gap-8">
      <PageHeader title="Данные" hint="Таблицы с состояниями, прогресс, скелетоны, аккордеон, табы" />

      <Demo
        title="Table"
        note="три плотности: 32 / 44 / 56 px"
        code={`<Table density="compact">\n<Table stickyHeader>  {/* шапка держится */}`}
      >
        <div className="grid gap-6">
          {(["compact", "normal", "relaxed"] as const).map((d) => (
            <div key={d} className="grid gap-2">
              <span className="font-mono text-nano uppercase tracking-wider text-muted-foreground">
                density="{d}"
              </span>
              <Table density={d}>
                <TableHeader>
                  <TableRow>
                    <TableHead>Компонент</TableHead>
                    <TableHead>Группа</TableHead>
                    <TableHead className="text-right">Экспортов</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ROWS.slice(0, 3).map((r) => (
                    <TableRow key={r.name}>
                      <TableCell className="font-medium">{r.name}</TableCell>
                      <TableCell className="text-muted-foreground">{r.group}</TableCell>
                      <TableCell className="text-right tabular-nums">{r.exports}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ))}
          <div className="grid gap-2">
            <span className="font-mono text-nano uppercase tracking-wider text-muted-foreground">
              stickyHeader — прокрутите внутри
            </span>
            <Table
              stickyHeader
              containerClassName="max-h-44 overflow-y-auto rounded-[var(--radius-item)] border border-border"
            >
              <TableHeader>
                <TableRow>
                  <TableHead>Компонент</TableHead>
                  <TableHead className="text-right">Экспортов</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...ROWS, ...ROWS, ...ROWS].map((r, i) => (
                  <TableRow key={r.name + i}>
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell className="text-right tabular-nums">{r.exports}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </Demo>

      <Demo
        title="Table"
        note="семантичная разметка + состояния"
        code={`<Table><TableHeader>…<TableBody>{rows}</TableBody></Table>`}
      >
        <div className="grid gap-4">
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
              {loading ? null : empty ? null : (
                ROWS.map((r) => (
                  <TableRow key={r.name}>
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell className="text-muted-foreground">{r.group}</TableCell>
                    <TableCell className="text-right tabular-nums">{r.exports}</TableCell>
                    <TableCell>
                      <Badge variant={r.status === "готов" ? "success" : "warning"}>{r.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
              {loading && <TableLoading columns={4} rows={3} />}
              {empty && !loading && <TableEmpty colSpan={4} title="Ничего не найдено" description="Попробуйте другой фильтр" />}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell>Всего</TableCell>
                <TableCell />
                <TableCell className="text-right tabular-nums">{ROWS.reduce((a, r) => a + r.exports, 0)}</TableCell>
                <TableCell />
              </TableRow>
            </TableFooter>
          </Table>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant={loading ? "default" : "outline"} onClick={() => { setLoading(!loading); setEmpty(false) }}>
              TableLoading
            </Button>
            <Button size="sm" variant={empty ? "default" : "outline"} onClick={() => { setEmpty(!empty); setLoading(false) }}>
              TableEmpty
            </Button>
          </div>
        </div>
      </Demo>

      <div className="grid gap-6 md:grid-cols-2">
        <Demo title="Progress" note="детерминированный и неопределённый" code={`<Progress value={68} showValue />`}>
          <div className="grid gap-4">
            <Progress value={68} showValue label="Загрузка" />
            <Progress value={32} showValue label="Выполнено" />
            <Progress value={100} showValue label="Готово" />
            <Progress value={null} label="В процессе" />
          </div>
        </Demo>

        <Demo title="Avatar" note="изображение с фолбэком" code={`<Avatar><AvatarImage src="…" /><AvatarFallback>TR</AvatarFallback></Avatar>`}>
          <div className="grid gap-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>TR</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>UI</AvatarFallback>
              </Avatar>
              {/* Без внешней сети: витрина должна открываться офлайн и на CI,
                  где чужие домены/сертификаты — источник красных ошибок. */}
              <Avatar>
                <AvatarImage src="logo-original.svg" alt="Логотип Trikern" className="object-contain p-1" />
                <AvatarFallback>TR</AvatarFallback>
              </Avatar>
              <div className="text-base">
                <div className="font-medium">Trikern UI</div>
                <div className="text-muted-foreground">дизайн-система</div>
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-2">
              <Avatar className="size-6"><AvatarFallback className="text-[10px]">A</AvatarFallback></Avatar>
              <Avatar className="size-8"><AvatarFallback className="text-micro">B</AvatarFallback></Avatar>
              <Avatar className="size-12"><AvatarFallback>C</AvatarFallback></Avatar>
            </div>
          </div>
        </Demo>
      </div>

      <Demo title="Skeleton" note="заглушки на время загрузки" code={`<SkeletonGroup><Skeleton className="h-4 w-2/3" /></SkeletonGroup>`}>
        <div className="grid gap-4">
          <SkeletonGroup className="grid gap-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </SkeletonGroup>
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="grid flex-1 gap-2">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        </div>
      </Demo>

      <div className="grid gap-6 md:grid-cols-2">
        <Demo title="Accordion" note="одиночный и множественный" code={`<Accordion type="single" collapsible>…</Accordion>`}>
          <Accordion type="single" collapsible defaultValue="a1">
            <AccordionItem value="a1">
              <AccordionTrigger>Что внутри пакета?</AccordionTrigger>
              <AccordionContent>31 компонент, токены, логотип и градиентный фон на hazeglow.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="a2">
              <AccordionTrigger>Какие форматы сборки?</AccordionTrigger>
              <AccordionContent>Двойной ESM + CJS, свои .d.ts для каждого, отдельный styles.css.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="a3">
              <AccordionTrigger>Нужен ли Tailwind?</AccordionTrigger>
              <AccordionContent>Да, v4 у потребителя. Пакет отдаёт токены и @source для сканера.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Demo>

        <Demo title="Tabs" note="клавиатура: стрелки" code={`<Tabs defaultValue="code"><TabsList>…</TabsList></Tabs>`}>
          <Tabs defaultValue="code">
            <TabsList>
              <TabsTrigger value="code">Код</TabsTrigger>
              <TabsTrigger value="preview">Превью</TabsTrigger>
              <TabsTrigger value="props">Пропсы</TabsTrigger>
            </TabsList>
            <TabsContent value="code">
              <pre className="overflow-x-auto rounded-[var(--radius-control)] bg-muted p-3 text-micro">
                <code>{`import { Button } from "@trikern/ui"\n\n<Button variant="outline">Готово</Button>`}</code>
              </pre>
            </TabsContent>
            <TabsContent value="preview">
              <div className="flex gap-2 pt-2">
                <Button size="sm">Готово</Button>
                <Button size="sm" variant="outline">Отмена</Button>
              </div>
            </TabsContent>
            <TabsContent value="props">
              <p className="pt-2 text-base text-muted-foreground">
                <code className="font-mono text-micro">variant</code>: default · secondary · outline · ghost · link · destructive
              </p>
            </TabsContent>
          </Tabs>
        </Demo>
      </div>

      <Demo title="Separator" note="горизонтальный и вертикальный" code={`<Separator orientation="vertical" />`}>
        <div className="flex items-center gap-4 text-base">
          <span>Слева</span>
          <Separator orientation="vertical" className="h-6" />
          <span>В центре</span>
          <Separator orientation="vertical" className="h-6" />
          <span>Справа</span>
        </div>
      </Demo>
    </div>
  )
}
