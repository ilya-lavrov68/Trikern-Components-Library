import * as React from "react";
import * as RechartsPrimitive from "recharts";
/**
 * Chart — обёртка над recharts с брендовыми цветами.
 *
 *   const config = { revenue: { label: "Выручка", color: "var(--chart-1)" } }
 *
 *   <ChartContainer config={config} className="h-64 w-full">
 *     <BarChart data={data}>
 *       <CartesianGrid vertical={false} />
 *       <XAxis dataKey="month" tickLine={false} axisLine={false} />
 *       <ChartTooltip content={<ChartTooltipContent />} />
 *       <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
 *     </BarChart>
 *   </ChartContainer>
 *
 * Зачем обёртка: recharts сам по себе — SVG без темы. ChartContainer
 * пробрасывает цвета из config в CSS-переменные --color-<key>, поэтому
 * заливка задаётся как var(--color-revenue), а не хардкодом hex.
 * ChartTooltip и ChartLegend читают тот же config и рисуют подписи
 * по-русски.
 *
 * Требование: у контейнера должна быть высота (h-64, aspect-video), иначе
 * ResponsiveContainer схлопнется в 0 и графика не будет видна.
 *
 * Для доступности добавьте текстовое описание данных (таблица или
 * aria-label на контейнере) — SVG-график скринридер не прочитает.
 */
declare const THEMES: {
    readonly light: "";
    readonly dark: ".dark";
};
type ChartConfig = {
    [k in string]: {
        label?: React.ReactNode;
        icon?: React.ComponentType;
    } & ({
        color?: string;
        theme?: never;
    } | {
        color?: never;
        theme: Record<keyof typeof THEMES, string>;
    });
};
type ChartContextProps = {
    config: ChartConfig;
};
declare function useChart(): ChartContextProps;
declare function ChartContainer({ id, className, children, config, ...props }: React.ComponentProps<"div"> & {
    config: ChartConfig;
    children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"];
}): React.JSX.Element;
declare function ChartStyle({ id, config }: {
    id: string;
    config: ChartConfig;
}): React.JSX.Element | null;
declare const ChartTooltip: typeof RechartsPrimitive.Tooltip;
declare function ChartTooltipContent({ active, payload, className, indicator, hideLabel, label, labelFormatter, labelClassName, formatter, color, nameKey, labelKey, }: React.ComponentProps<typeof RechartsPrimitive.Tooltip> & React.ComponentProps<"div"> & {
    hideLabel?: boolean;
    indicator?: "line" | "dot" | "dashed";
    nameKey?: string;
    labelKey?: string;
}): React.JSX.Element | null;
declare const ChartLegend: typeof RechartsPrimitive.Legend;
declare function ChartLegendContent({ className, hideIcon, payload, verticalAlign, nameKey, }: React.ComponentProps<"div"> & Pick<RechartsPrimitive.LegendProps, "payload" | "verticalAlign"> & {
    hideIcon?: boolean;
    nameKey?: string;
}): React.JSX.Element | null;
export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle, useChart, };
export type { ChartConfig };
//# sourceMappingURL=chart.d.ts.map