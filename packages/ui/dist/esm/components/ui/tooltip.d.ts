import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
/**
 * Tooltip — подсказка на Radix (Portal, collision-aware позиционирование).
 * Появляется и по hover, и по keyboard-focus; закрывается по Esc.
 * Задержки настраиваются через TooltipProvider (delayDuration).
 */
declare const TooltipProvider: React.FC<TooltipPrimitive.TooltipProviderProps>;
declare const Tooltip: React.FC<TooltipPrimitive.TooltipProps>;
declare const TooltipTrigger: React.ForwardRefExoticComponent<TooltipPrimitive.TooltipTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare function TooltipContent({ className, sideOffset, children, ...props }: React.ComponentProps<typeof TooltipPrimitive.Content>): React.JSX.Element;
export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
//# sourceMappingURL=tooltip.d.ts.map