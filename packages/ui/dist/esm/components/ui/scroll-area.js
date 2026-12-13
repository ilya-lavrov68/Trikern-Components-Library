"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import { cn } from "../../lib/utils.js";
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
    return (_jsxs(ScrollAreaPrimitive.Root, { "data-slot": "scroll-area", className: cn("relative overflow-hidden", className), ...props, children: [_jsx(ScrollAreaPrimitive.Viewport, { "data-slot": "scroll-area-viewport", className: "size-full rounded-[inherit] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45", children: children }), _jsx(ScrollBar, {}), _jsx(ScrollAreaPrimitive.Corner, {})] }));
}
function ScrollBar({ className, orientation = "vertical", ...props }) {
    return (_jsx(ScrollAreaPrimitive.Scrollbar, { "data-slot": "scroll-area-scrollbar", orientation: orientation, className: cn(
        // Трек прозрачный: ползунок Radix не должен выглядеть полосой.
        "flex touch-none p-px transition-colors duration-[var(--motion-fast)] select-none", orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent", orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent", className), ...props, children: _jsx(ScrollAreaPrimitive.Thumb, { "data-slot": "scroll-area-thumb", className: "relative flex-1 rounded-full bg-muted-foreground/35 transition-colors duration-[var(--motion-fast)] hover:bg-muted-foreground/55" }) }));
}
export { ScrollArea, ScrollBar };