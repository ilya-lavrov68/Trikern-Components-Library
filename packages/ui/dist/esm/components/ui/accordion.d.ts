import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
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
declare const Accordion: React.ForwardRefExoticComponent<(AccordionPrimitive.AccordionSingleProps | AccordionPrimitive.AccordionMultipleProps) & React.RefAttributes<HTMLDivElement>>;
declare function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>): React.JSX.Element;
declare function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>): React.JSX.Element;
declare function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>): React.JSX.Element;
export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
//# sourceMappingURL=accordion.d.ts.map