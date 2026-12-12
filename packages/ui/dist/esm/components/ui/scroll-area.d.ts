import * as React from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
/**
 * ScrollArea — прокручиваемая область с тонким ползунком.
 *
 *   <ScrollArea className="h-72 rounded border">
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
declare function ScrollArea({ className, children, ...props }: React.ComponentProps<typeof ScrollAreaPrimitive.Root>): React.JSX.Element;
declare function ScrollBar({ className, orientation, ...props }: React.ComponentProps<typeof ScrollAreaPrimitive.Scrollbar>): React.JSX.Element;
export { ScrollArea, ScrollBar };
//# sourceMappingURL=scroll-area.d.ts.map