"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChartLegend = exports.ChartTooltip = void 0;
exports.ChartContainer = ChartContainer;
exports.ChartTooltipContent = ChartTooltipContent;
exports.ChartLegendContent = ChartLegendContent;
exports.ChartStyle = ChartStyle;
exports.useChart = useChart;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const RechartsPrimitive = require("recharts");
const utils_1 = require("../../lib/utils.js");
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
const THEMES = { light: "", dark: ".dark" };
const ChartContext = React.createContext(null);
function useChart() {
    const context = React.useContext(ChartContext);
    if (!context)
        throw new Error("useChart должен вызываться внутри <ChartContainer />");
    return context;
}
function ChartContainer({ id, className, children, config, ...props }) {
    const uniqueId = React.useId();
    const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;
    return ((0, jsx_runtime_1.jsx)(ChartContext.Provider, { value: { config }, children: (0, jsx_runtime_1.jsxs)("div", { "data-chart": chartId, "data-slot": "chart", className: (0, utils_1.cn)("flex aspect-video justify-center text-xs", "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground", "[&_.recharts-cartesian-grid_line]:stroke-border/50", "[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border", "[&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border", "[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted", "[&_.recharts-reference-line_[stroke='#ccc']]:stroke-border", "[&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none", className), ...props, children: [(0, jsx_runtime_1.jsx)(ChartStyle, { id: chartId, config: config }), (0, jsx_runtime_1.jsx)(RechartsPrimitive.ResponsiveContainer, { children: children })] }) }));
}
function ChartStyle({ id, config }) {
    const colorConfig = Object.entries(config).filter(([, c]) => c.theme || c.color);
    if (!colorConfig.length)
        return null;
    return ((0, jsx_runtime_1.jsx)("style", { dangerouslySetInnerHTML: {
            __html: Object.entries(THEMES)
                .map(([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
                .map(([key, itemConfig]) => {
                const color = itemConfig.theme?.[theme] || itemConfig.color;
                return color ? `  --color-${key}: ${color};` : null;
            })
                .filter(Boolean)
                .join("\n")}
}
`)
                .join("\n"),
        } }));
}
const ChartTooltip = RechartsPrimitive.Tooltip;
exports.ChartTooltip = ChartTooltip;
function ChartTooltipContent({ active, payload, className, indicator = "dot", hideLabel = false, label, labelFormatter, labelClassName, formatter, color, nameKey, labelKey, }) {
    const { config } = useChart();
    const tooltipLabel = React.useMemo(() => {
        if (hideLabel || !payload?.length)
            return null;
        const [item] = payload;
        const key = `${labelKey || item?.dataKey || item?.name || "value"}`;
        const itemConfig = getPayloadConfigFromPayload(config, item, key);
        const value = !labelKey && typeof label === "string"
            ? config[label]?.label || label
            : itemConfig?.label;
        if (labelFormatter)
            return (0, jsx_runtime_1.jsx)("div", { className: (0, utils_1.cn)("font-medium", labelClassName), children: labelFormatter(value, payload) });
        if (!value)
            return null;
        return (0, jsx_runtime_1.jsx)("div", { className: (0, utils_1.cn)("font-medium", labelClassName), children: value });
    }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);
    if (!active || !payload?.length)
        return null;
    const nestLabel = payload.length === 1 && indicator !== "dot";
    return ((0, jsx_runtime_1.jsxs)("div", { className: (0, utils_1.cn)("grid min-w-[8rem] items-start gap-1.5 rounded-[var(--radius-item)] border bg-[var(--surface-container)] px-2.5 py-1.5 text-xs shadow-xl", className), children: [!nestLabel ? tooltipLabel : null, (0, jsx_runtime_1.jsx)("div", { className: "grid gap-1.5", children: payload.map((item, index) => {
                    const key = `${nameKey || item.name || item.dataKey || "value"}`;
                    const itemConfig = getPayloadConfigFromPayload(config, item, key);
                    const indicatorColor = color || item.payload?.fill || item.color;
                    return ((0, jsx_runtime_1.jsxs)("div", { className: (0, utils_1.cn)("flex w-full flex-wrap items-stretch gap-2 [&>svg]:size-2.5 [&>svg]:text-muted-foreground", indicator === "dot" && "items-center"), children: [(0, jsx_runtime_1.jsx)("div", { className: (0, utils_1.cn)("shrink-0 rounded-[2px]", indicator === "dot" && "size-2.5", indicator === "line" && "w-1", indicator === "dashed" && "w-0 border-[1.5px] border-dashed bg-transparent"), style: { backgroundColor: indicator === "dashed" ? undefined : indicatorColor, borderColor: indicatorColor } }), (0, jsx_runtime_1.jsxs)("div", { className: (0, utils_1.cn)("flex flex-1 items-center justify-between gap-4", !nestLabel && "items-end"), children: [(0, jsx_runtime_1.jsxs)("div", { className: "grid gap-1.5", children: [!nestLabel ? tooltipLabel : null, (0, jsx_runtime_1.jsx)("span", { className: "text-muted-foreground", children: itemConfig?.label || item.name })] }), item.value != null && ((0, jsx_runtime_1.jsx)("span", { className: "font-mono font-medium text-foreground tabular-nums", children: formatter ? formatter(item.value, item.name ?? String(item.dataKey ?? ""), item, index, item.payload) : `${item.value}` }))] })] }, `${item.dataKey ?? index}`));
                }) })] }));
}
const ChartLegend = RechartsPrimitive.Legend;
exports.ChartLegend = ChartLegend;
function ChartLegendContent({ className, hideIcon = false, payload, verticalAlign = "bottom", nameKey, }) {
    const { config } = useChart();
    if (!payload?.length)
        return null;
    return ((0, jsx_runtime_1.jsx)("div", { className: (0, utils_1.cn)("flex items-center justify-center gap-4", verticalAlign === "top" ? "pb-3" : "pt-3", className), children: payload.map((item) => {
            const key = `${nameKey || item.dataKey || "value"}`;
            const itemConfig = getPayloadConfigFromPayload(config, item, key);
            return ((0, jsx_runtime_1.jsxs)("div", { className: "flex items-center gap-1.5 [&>svg]:size-3 [&>svg]:text-muted-foreground", children: [itemConfig?.icon && !hideIcon ? ((0, jsx_runtime_1.jsx)(itemConfig.icon, {})) : ((0, jsx_runtime_1.jsx)("div", { className: "size-2 shrink-0 rounded-[2px]", style: { backgroundColor: item.color } })), itemConfig?.label] }, item.value));
        }) }));
}
function getPayloadConfigFromPayload(config, payload, key) {
    if (typeof payload !== "object" || payload === null)
        return undefined;
    const payloadPayload = "payload" in payload && typeof payload.payload === "object" && payload.payload !== null
        ? payload.payload
        : undefined;
    let configLabelKey = key;
    if (key in payload && typeof payload[key] === "string") {
        configLabelKey = payload[key];
    }
    else if (payloadPayload && key in payloadPayload && typeof payloadPayload[key] === "string") {
        configLabelKey = payloadPayload[key];
    }
    return configLabelKey in config ? config[configLabelKey] : config[key];
}
//# sourceMappingURL=chart.js.map