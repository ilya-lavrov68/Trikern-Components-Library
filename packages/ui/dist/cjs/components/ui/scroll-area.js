"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScrollArea = ScrollArea;
exports.ScrollBar = ScrollBar;
const jsx_runtime_1 = require("react/jsx-runtime");
const ScrollAreaPrimitive = require("@radix-ui/react-scroll-area");
const utils_1 = require("../../lib/utils.js");
/**
 * ScrollArea — прокручиваемая область с тонким ползунком.
 *
 *   <ScrollArea className="h-72 rounded border border-border">
 *     <div className="p-4">Длинный список</div>
 *   </ScrollArea>
 *
 * Зачем, если есть overflow-auto: системный ползунок в Windows/Linux
 * выглядит чужеродно рядом с интерфейсом и занимает 15 px. ScrollArea
 * рисует свой поверх контента, с задержкой исчезновения и поддержкой
 * тача.
 *
 * Внутренний контент обязан иметь фиксированную высоту у самого
 * ScrollArea (h-72, max-h-…), иначе он растянется и прокрутки не будет.
 *
 * Для больших таблиц (1000+ строк) выгоднее виртуализация — ScrollArea
 * держит все элементы в DOM.
 */
function ScrollArea({ className, children, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(ScrollAreaPrimitive.Root, { "data-slot": "scroll-area", className: (0, utils_1.cn)("relative overflow-hidden", className), ...props, children: [(0, jsx_runtime_1.jsx)(ScrollAreaPrimitive.Viewport, { "data-slot": "scroll-area-viewport", className: "size-full rounded-[inherit] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45", children: children }), (0, jsx_runtime_1.jsx)(ScrollBar, {}), (0, jsx_runtime_1.jsx)(ScrollAreaPrimitive.Corner, {})] }));
}
function ScrollBar({ className, orientation = "vertical", ...props }) {
    return ((0, jsx_runtime_1.jsx)(ScrollAreaPrimitive.Scrollbar, { "data-slot": "scroll-area-scrollbar", orientation: orientation, className: (0, utils_1.cn)(
        // Трек прозрачный: ползунок Radix не должен выглядеть полосой.
        "flex touch-none p-px transition-colors duration-[var(--motion-fast)] select-none", orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent", orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent", className), ...props, children: (0, jsx_runtime_1.jsx)(ScrollAreaPrimitive.Thumb, { "data-slot": "scroll-area-thumb", className: "relative flex-1 rounded-full bg-muted-foreground/35 transition-colors duration-[var(--motion-fast)] hover:bg-muted-foreground/55" }) }));
}