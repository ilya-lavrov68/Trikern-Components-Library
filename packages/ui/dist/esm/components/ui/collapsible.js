"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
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
const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger;
function CollapsibleContent({ className, children, ...props }) {
    return (_jsx(CollapsiblePrimitive.CollapsibleContent, { "data-slot": "collapsible-content", className: className, ...props, children: _jsx("div", { className: "overflow-hidden motion-safe:data-[state=open]:animate-accordion-down motion-safe:data-[state=closed]:animate-accordion-up", children: children }) }));
}
export { Collapsible, CollapsibleTrigger, CollapsibleContent };
//# sourceMappingURL=collapsible.js.map