import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { ChartContainer, type ChartConfig } from "@trikern/ui"

const ACTIVITY = [
  { month: "Дек", changes: 18 },
  { month: "Янв", changes: 31 },
  { month: "Фев", changes: 24 },
  { month: "Мар", changes: 38 },
  { month: "Апр", changes: 27 },
  { month: "Май", changes: 42 },
]

const ACTIVITY_CONFIG = {
  changes: { label: "Изменения", color: "var(--muted-foreground)" },
} satisfies ChartConfig

export default function HomeActivityChart() {
  return (
    <ChartContainer config={ACTIVITY_CONFIG} className="h-full min-w-0 w-full">
      <AreaChart data={ACTIVITY} margin={{ left: 0, right: 4, top: 8, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <Area
          dataKey="changes"
          type="monotone"
          stroke="var(--color-changes)"
          strokeWidth={2}
          fill="var(--color-changes)"
          fillOpacity={0.12}
        />
      </AreaChart>
    </ChartContainer>
  )
}
