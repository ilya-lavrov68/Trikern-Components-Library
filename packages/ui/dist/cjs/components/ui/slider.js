"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Slider = Slider;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const SliderPrimitive = require("@radix-ui/react-slider");
const utils_1 = require("../../lib/utils.js");
/**
 * Slider — выбор числа перетаскиванием.
 *
 *   <Slider defaultValue={[50]} max={100} step={1} aria-label="Громкость" />
 *   <Slider value={[lo, hi]} onValueChange={setRange} />   диапазон из двух ползунков
 *
 * Когда Slider уместен: значение неточное и важна пропорция — громкость,
 * прозрачность, масштаб, фильтр цены. Когда неуместен: точный ввод
 * (сумма перевода, дата) — там Input/Number: ползунок даёт ±1 px мыши на
 * десяток значений, попасть в 1234 сложно.
 *
 * Всегда задавайте aria-label или связывайте с Label через htmlFor+id,
 * иначе скринридер прочтёт «ползунок» без значения.
 * Стрелки двигают на step, Home/End — в край.
 */
function Slider({ className, defaultValue, value, min = 0, max = 100, ...props }) {
    const _values = React.useMemo(() => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min]), [value, defaultValue, min]);
    return ((0, jsx_runtime_1.jsxs)(SliderPrimitive.Root, { "data-slot": "slider", defaultValue: defaultValue, value: value, min: min, max: max, className: (0, utils_1.cn)("relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50", "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col", className), ...props, children: [(0, jsx_runtime_1.jsx)(SliderPrimitive.Track, { "data-slot": "slider-track", className: "relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5", children: (0, jsx_runtime_1.jsx)(SliderPrimitive.Range, { "data-slot": "slider-range", className: "absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full" }) }), _values.map((_, index) => ((0, jsx_runtime_1.jsx)(SliderPrimitive.Thumb, { "data-slot": "slider-thumb", 
                // Рука при нажатии не масштабируется: то же правило, что у кнопки.
                // Отклик — кольцо и цвет, а не изменение размера: масштаб ручки
                // под пальцем сдвигает точку захвата, и перетаскивание уводит.
                className: "block size-4 shrink-0 rounded-full border-2 border-primary bg-background transition-[color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:border-primary hover:ring-4 hover:ring-ring/15 focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none disabled:pointer-events-none" }, index)))] }));
}