"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Accordion = void 0;
exports.AccordionContent = AccordionContent;
exports.AccordionItem = AccordionItem;
exports.AccordionTrigger = AccordionTrigger;
const jsx_runtime_1 = require("react/jsx-runtime");
const AccordionPrimitive = require("@radix-ui/react-accordion");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * Accordion — раскрывающиеся секции на Radix.
 *
 * Режимы:
 *   type="single" collapsible  — открыта одна секция, можно схлопнуть все;
 *   type="multiple"            — открыто сколько угодно.
 *
 * a11y: триггер — это <button> с aria-expanded/aria-controls из Radix,
 * навигация ↑/↓ между заголовками работает из коробки.
 *
 * Высота анимируется через CSS-переменную --radix-accordion-content-height,
 * которую Radix обновляет сам; prefers-reduced-motion отключает движение.
 */
const Accordion = AccordionPrimitive.Root;
exports.Accordion = Accordion;
function AccordionItem({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(AccordionPrimitive.Item, { "data-slot": "accordion-item", className: (0, utils_1.cn)("border-b border-border last:border-b-0", className), ...props }));
}
function AccordionTrigger({ className, children, ...props }) {
    return ((0, jsx_runtime_1.jsx)(AccordionPrimitive.Header, { className: "flex", children: (0, jsx_runtime_1.jsxs)(AccordionPrimitive.Trigger, { "data-slot": "accordion-trigger", className: (0, utils_1.cn)("group flex flex-1 items-center justify-between gap-3 py-4 text-left text-base font-bold outline-none", "hover:text-primary transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:rounded-[var(--radius-badge,var(--radius-micro))]", "disabled:pointer-events-none disabled:opacity-50", "", className), ...props, children: [children, (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronDown, { className: (0, utils_1.cn)("size-4 shrink-0 text-muted-foreground", "transition-transform duration-[var(--motion-base)] ease-[var(--ease-brand)]", "group-data-[state=open]:rotate-180", "motion-reduce:transition-none") })] }) }));
}
function AccordionContent({ className, children, ...props }) {
    return ((0, jsx_runtime_1.jsx)(AccordionPrimitive.Content, { "data-slot": "accordion-content", className: (0, utils_1.cn)("overflow-hidden text-base", 
        // Radix сам обновляет --radix-accordion-content-height под фактическую высоту
        "motion-safe:data-[state=closed]:animate-accordion-up", "motion-safe:data-[state=open]:animate-accordion-down", className), ...props, children: (0, jsx_runtime_1.jsx)("div", { className: "pb-4 text-muted-foreground", children: children }) }));
}