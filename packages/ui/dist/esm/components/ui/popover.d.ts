import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
/**
 * Popover — всплывающая панель с произвольным содержимым.
 *
 *   <Popover>
 *     <PopoverTrigger asChild><Button>Открыть</Button></PopoverTrigger>
 *     <PopoverContent align="start">…</PopoverContent>
 *   </Popover>
 *
 * Отличия от Tooltip: focusable, живёт до явного закрытия, внутри можно
 * держать форму или меню. Отличия от Select: содержимое любое.
 *
 * Позиционирование — Popper: Radix сам переворачивает панель у края экрана
 * и держит её в вьюпорте (avail-width/height). Esc и клик вне закрывают.
 * По клику вне фокус возвращается на триггер сам.
 */
declare const Popover: React.FC<PopoverPrimitive.PopoverProps>;
declare function PopoverTrigger({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Trigger>): React.JSX.Element;
declare function PopoverAnchor({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Anchor>): React.JSX.Element;
declare function PopoverContent({ className, align, sideOffset, ...props }: React.ComponentProps<typeof PopoverPrimitive.Content>): React.JSX.Element;
export { Popover, PopoverAnchor, PopoverContent, PopoverTrigger };
//# sourceMappingURL=popover.d.ts.map