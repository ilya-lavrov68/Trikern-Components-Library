"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils.js";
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
function AccordionItem({ className, ...props }) {
    return (_jsx(AccordionPrimitive.Item, { "data-slot": "accordion-item", className: cn("border-b border-border last:border-b-0", className), ...props }));
}
function AccordionTrigger({ className, children, ...props }) {
    return (_jsx(AccordionPrimitive.Header, { className: "flex", children: _jsxs(AccordionPrimitive.Trigger, { "data-slot": "accordion-trigger", className: cn("group flex flex-1 items-center justify-between gap-3 py-4 text-left text-base font-bold outline-none", "hover:text-primary transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:rounded-[var(--radius-badge,var(--radius-micro))]", "disabled:pointer-events-none disabled:opacity-50", "", className), ...props, children: [children, _jsx(ChevronDown, { className: cn("size-4 shrink-0 text-muted-foreground", "transition-transform duration-[var(--motion-base)] ease-[var(--ease-brand)]", "group-data-[state=open]:rotate-180", "motion-reduce:transition-none") })] }) }));
}
function AccordionContent({ className, children, ...props }) {
    return (_jsx(AccordionPrimitive.Content, { "data-slot": "accordion-content", className: cn("overflow-hidden text-base", 
        // Radix сам обновляет --radix-accordion-content-height под фактическую высоту
        "motion-safe:data-[state=closed]:animate-accordion-up", "motion-safe:data-[state=open]:animate-accordion-down", className), ...props, children: _jsx("div", { className: "pb-4 text-muted-foreground", children: children }) }));
}
export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };