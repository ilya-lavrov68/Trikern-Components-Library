import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
/**
 * Tooltip — подсказка на Radix (Portal, collision-aware позиционирование).
 *
 *   <TooltipProvider>
 *     <Tooltip>
 *       <TooltipTrigger asChild><Button size="icon" aria-label="Справка">?</Button></TooltipTrigger>
 *       <TooltipContent side="bottom">Справка по компоненту</TooltipContent>
 *     </Tooltip>
 *   </TooltipProvider>
 *
 * Появляется по hover после задержки и по keyboard-focus — сразу.
 * Закрывается по Esc и при уходе курсора.
 *
 * Что подсказка берёт на себя:
 *
 *   контраст   тёмная плашка на светлом фоне и светлая на тёмном — через
 *              пару foreground/background, а не фиксированные цвета.
 *              Раньше плашка была светло-серой в обеих темах, и в светлой
 *              повисала на почти белом фоне с контрастом 1.0: подсказку
 *              приходилось искать. Подсказка — это единственная поверхность
 *              библиотеки, которую красят инверсией: она не должна
 *              конкурировать с контентом, но обязана быть замечена;
 *   задержка   400 мс по умолчанию — в рабочем диапазоне 300–500.
 *              Дефолт Radix 700 мс читается как «не отзывчиво»: палец уже
 *              ушёл, а подсказки всё нет;
 *   размер     max-w-[16rem], а не 20rem: подсказка — короткая фраза,
 *              длинная строка на 320px не читается, а сканируется;
 *   движение   только проявление, без масштаба. Подсказка — реплика,
 *              а не событие: она не должна привлекать больше внимания,
 *              чем элемент, к которому относится.
 *
 * Не заменяйте подсказкой aria-label: если у элемента есть доступное имя,
 * подсказка его дублирует и скринридер читает описание дважды. Подсказка —
 * для того, что не помещается в подпись, а не вместо неё.
 */
declare const TooltipProvider: React.FC<TooltipPrimitive.TooltipProviderProps>;
declare const Tooltip: React.FC<TooltipPrimitive.TooltipProps>;
declare const TooltipTrigger: React.ForwardRefExoticComponent<TooltipPrimitive.TooltipTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const TooltipArrow: React.ForwardRefExoticComponent<TooltipPrimitive.TooltipArrowProps & React.RefAttributes<SVGSVGElement>>;
declare function TooltipContent({ className, sideOffset, children, arrow, ...props }: React.ComponentProps<typeof TooltipPrimitive.Content> & {
    /** Указатель на триггер. Нужен, когда подсказка стоит далеко от элемента. */
    arrow?: boolean;
}): React.JSX.Element;
export { Tooltip, TooltipArrow, TooltipContent, TooltipProvider, TooltipTrigger };
