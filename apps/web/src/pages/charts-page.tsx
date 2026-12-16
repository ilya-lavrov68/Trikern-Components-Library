import { useMemo, useState } from "react"
import {
  RiBarChartGroupedLine,
  RiDownloadLine,
  RiLineChartLine,
} from "@remixicon/react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@trikern/ui/components/chart"

const weekly = [
  { label: "Пн", desktop: 186, mobile: 90 },
  { label: "Вт", desktop: 305, mobile: 145 },
  { label: "Ср", desktop: 237, mobile: 118 },
  { label: "Чт", desktop: 273, mobile: 170 },
  { label: "Пт", desktop: 209, mobile: 125 },
  { label: "Сб", desktop: 324, mobile: 187 },
  { label: "Вс", desktop: 290, mobile: 153 },
]

const monthly = [
  { label: "Янв", desktop: 1320, mobile: 680 },
  { label: "Фев", desktop: 1580, mobile: 710 },
  { label: "Мар", desktop: 1470, mobile: 890 },
  { label: "Апр", desktop: 1910, mobile: 1020 },
  { label: "Май", desktop: 1760, mobile: 970 },
  { label: "Июн", desktop: 2240, mobile: 1280 },
]

const traffic = [
  { channel: "Органический поиск", value: 44, color: "var(--chart-1)" },
  { channel: "Прямые переходы", value: 28, color: "var(--chart-2)" },
  { channel: "Рекомендации", value: 18, color: "var(--chart-3)" },
  { channel: "Другое", value: 10, color: "var(--chart-4)" },
]

const trafficConfig = {
  value: { label: "Переходы", color: "var(--chart-1)" },
  desktop: { label: "Десктоп", color: "var(--chart-1)" },
  mobile: { label: "Мобильные", color: "var(--chart-2)" },
}

export function ChartsPage() {
  const [range, setRange] = useState("7 дней")
  const data = useMemo(() => (range === "7 дней" ? weekly : monthly), [range])
  const total = traffic.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="site-container py-10 sm:py-14">
      <header className="flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row sm:items-end">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-medium text-teal-700 dark:text-teal-300">
            <RiBarChartGroupedLine className="size-4" />
            Данные и аналитика
          </div>
          <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Charts
          </h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Графики Recharts с общей системой цветов, темизацией и
            tooltip-компонентами из Trikern UI.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <RiDownloadLine className="size-4" />
            Экспорт
          </Button>
          <div className="flex rounded-lg border bg-card p-1">
            {["7 дней", "6 месяцев"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRange(item)}
                aria-pressed={range === item}
                className={`rounded-md px-2.5 py-1.5 text-xs transition-colors ${range === item ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section
        className="mt-7 grid gap-3 sm:grid-cols-3"
        aria-label="Ключевые метрики"
      >
        {[
          { label: "Активные пользователи", value: "8 492", change: "+12,8%" },
          { label: "Среднее время", value: "4:38", change: "+4,2%" },
          { label: "Конверсия", value: "6,24%", change: "+0,8%" },
        ].map((metric) => (
          <Card key={metric.label} className="rounded-xl">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{metric.label}</p>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <span className="font-heading text-2xl font-semibold tracking-tight">
                  {metric.value}
                </span>
                <Badge variant="secondary" className="text-[10px]">
                  {metric.change}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="rounded-2xl">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2 text-base">
                <RiLineChartLine className="size-4 text-muted-foreground" />
                Аудитория
              </CardTitle>
              <CardDescription className="mt-1">
                Уникальные посетители по типу устройства
              </CardDescription>
            </div>
            <Badge variant="outline">{range}</Badge>
          </CardHeader>
          <CardContent>
            <ChartContainer config={trafficConfig} className="h-[280px] w-full">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 6, bottom: 0, left: -18 }}
              >
                <defs>
                  <linearGradient id="desktopFill" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--color-desktop)"
                      stopOpacity={0.22}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-desktop)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                  <linearGradient id="mobileFill" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--color-mobile)"
                      stopOpacity={0.16}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-mobile)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tickMargin={12}
                />
                <YAxis axisLine={false} tickLine={false} tickMargin={8} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Area
                  type="monotone"
                  dataKey="desktop"
                  stroke="var(--color-desktop)"
                  strokeWidth={2}
                  fill="url(#desktopFill)"
                />
                <Area
                  type="monotone"
                  dataKey="mobile"
                  stroke="var(--color-mobile)"
                  strokeWidth={2}
                  fill="url(#mobileFill)"
                />
              </AreaChart>
            </ChartContainer>
            <div className="mt-3 flex flex-wrap gap-4 text-xs">
              <span className="inline-flex items-center gap-2">
                <i className="size-2 rounded-full bg-[var(--chart-1)]" />
                Десктоп
              </span>
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <i className="size-2 rounded-full bg-[var(--chart-2)]" />
                Мобильные
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base">Источники трафика</CardTitle>
            <CardDescription>Доля от всех переходов</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <ChartContainer
                config={trafficConfig}
                className="mx-auto h-[205px] max-w-[320px]"
              >
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                  <Pie
                    data={traffic}
                    dataKey="value"
                    nameKey="channel"
                    innerRadius={58}
                    outerRadius={82}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {traffic.map((entry) => (
                      <Cell key={entry.channel} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-heading text-2xl font-semibold">
                  {total}%
                </span>
                <span className="text-[10px] text-muted-foreground">всего</span>
              </div>
            </div>
            <div className="mt-3 grid gap-2">
              {traffic.map((item) => (
                <div
                  key={item.channel}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                    <i
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate">{item.channel}</span>
                  </span>
                  <span className="font-mono font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base">Сравнение платформ</CardTitle>
            <CardDescription>Переходы по дням и устройствам</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={trafficConfig} className="h-[240px] w-full">
              <BarChart
                data={data}
                margin={{ top: 8, right: 8, bottom: 0, left: -18 }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tickMargin={10}
                />
                <YAxis axisLine={false} tickLine={false} tickMargin={8} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar
                  dataKey="desktop"
                  fill="var(--color-desktop)"
                  radius={[5, 5, 0, 0]}
                />
                <Bar
                  dataKey="mobile"
                  fill="var(--color-mobile)"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base">Конверсия по неделям</CardTitle>
            <CardDescription>
              Доля посетителей, завершивших регистрацию
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Конверсия", color: "var(--chart-3)" },
              }}
              className="h-[240px] w-full"
            >
              <LineChart
                data={[
                  { label: "1", value: 3.1 },
                  { label: "2", value: 4.2 },
                  { label: "3", value: 3.8 },
                  { label: "4", value: 5.2 },
                  { label: "5", value: 4.9 },
                  { label: "6", value: 6.2 },
                  { label: "7", value: 6.4 },
                ]}
                margin={{ top: 8, right: 8, bottom: 0, left: -18 }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tickMargin={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickMargin={8}
                  unit="%"
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="var(--color-value)"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "var(--color-value)" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground">
        Графики используют CSS-токены темы — переключите оформление в шапке,
        чтобы проверить обе палитры.
      </p>
    </div>
  )
}
