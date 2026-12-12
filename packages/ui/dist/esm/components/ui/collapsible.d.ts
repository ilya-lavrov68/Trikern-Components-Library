import * as React from "react";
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
declare const Collapsible: React.ForwardRefExoticComponent<CollapsiblePrimitive.CollapsibleProps & React.RefAttributes<HTMLDivElement>>;
declare const CollapsibleTrigger: React.ForwardRefExoticComponent<CollapsiblePrimitive.CollapsibleTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare function CollapsibleContent({ className, children, ...props }: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>): React.JSX.Element;
export { Collapsible, CollapsibleTrigger, CollapsibleContent };
//# sourceMappingURL=collapsible.d.ts.map