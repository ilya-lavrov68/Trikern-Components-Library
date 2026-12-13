"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollapsibleTrigger = exports.Collapsible = void 0;
exports.CollapsibleContent = CollapsibleContent;
const jsx_runtime_1 = require("react/jsx-runtime");
const CollapsiblePrimitive = require("@radix-ui/react-collapsible");
const utils_1 = require("../../lib/utils.js");
/**
 * Collapsible — один сворачиваемый блок.
 *
 *   <Collapsible defaultOpen>
 *     <CollapsibleTrigger asChild><Button variant="ghost">Подробнее</Button></CollapsibleTrigger>
 *     <CollapsibleContent>Скрытый текст</CollapsibleContent>
 *   </Collapsible>
 *
 * Отличие от Accordion: Accordion управляет набором блоков и помнит, какой
 * открыт; Collapsible — одиночный, вставляется куда угодно. Часто нужен
 * для «Показать ещё» в описании товара или дополнительных настроек формы.
 *
 * Содержимое анимируется по измеренной высоте (--radix-collapsible-content-height),
 * поэтому высота текста не важна. Уважает prefers-reduced-motion.
 */
const Collapsible = CollapsiblePrimitive.Root;
exports.Collapsible = Collapsible;
const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger;
exports.CollapsibleTrigger = CollapsibleTrigger;
function CollapsibleContent({ className, children, ...props }) {
    return ((0, jsx_runtime_1.jsx)(CollapsiblePrimitive.CollapsibleContent, { "data-slot": "collapsible-content", className: className, ...props, children: (0, jsx_runtime_1.jsx)("div", { className: (0, utils_1.cn)("overflow-hidden", 
            // Длительность и easing заданы в styles.css: --animate-accordion-*
            // собраны из var(--motion-base) и var(--ease-brand).
            "motion-safe:data-[state=open]:animate-accordion-down motion-safe:data-[state=closed]:animate-accordion-up", "motion-reduce:animate-none"), children: children }) }));
}