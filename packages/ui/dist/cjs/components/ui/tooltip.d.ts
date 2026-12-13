import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
/**
 * Tooltip — подсказка на Radix (Portal, collision-aware позиционирование).
 *
 * Появляется по hover и по keyboard-focus, закрывается по Esc. Задержку
 * задаёт TooltipProvider (delayDuration): 300–500 мс — рабочий диапазон,
 * иначе подсказки начинают мешать.
 *
 * Появление короткое (fast) и без отскока: это подсказка, а не событие.
 */
declare const TooltipProvider: React.FC<TooltipPrimitive.TooltipProviderProps>;
declare const Tooltip: React.FC<TooltipPrimitive.TooltipProps>;
declare const TooltipTrigger: React.ForwardRefExoticComponent<TooltipPrimitive.TooltipTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare function TooltipContent({ className, sideOffset, children, ...props }: React.ComponentProps<typeof TooltipPrimitive.Content>): React.JSX.Element;
export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
