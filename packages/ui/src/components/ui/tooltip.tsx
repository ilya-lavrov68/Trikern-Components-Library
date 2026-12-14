"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

import { cn } from "../../lib/utils"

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
const TooltipProvider = TooltipPrimitive.Provider
const Tooltip = TooltipPrimitive.Root
const TooltipTrigger = TooltipPrimitive.Trigger
const TooltipArrow = TooltipPrimitive.Arrow

function TooltipContent({
  className,
  sideOffset = 8,
  children,
  arrow = false,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content> & {
  /** Указатель на триггер. Нужен, когда подсказка стоит далеко от элемента. */
  arrow?: boolean
}) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-fit max-w-[16rem] text-balance rounded-[var(--radius-control)] px-2.5 py-1.5 font-ui",
          // Инверсия по теме: тёмное на светлом, светлое на тёмном.
          "bg-foreground text-background text-micro font-medium",
          "animate-in fade-in-0 duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
          "data-[side=top]:slide-in-from-bottom-0.5 data-[side=bottom]:slide-in-from-top-0.5",
          "data-[side=left]:slide-in-from-right-0.5 data-[side=right]:slide-in-from-left-0.5",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
          "data-[state=closed]:duration-[var(--motion-instant)]",
          "motion-reduce:animate-none",
          className,
        )}
        {...props}
      >
        {children}
        {arrow ? (
          <TooltipArrow
            data-slot="tooltip-arrow"
            width={10}
            height={5}
            className="fill-foreground translate-y-[-1px]"
          />
        ) : null}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipArrow, TooltipContent, TooltipProvider, TooltipTrigger }
