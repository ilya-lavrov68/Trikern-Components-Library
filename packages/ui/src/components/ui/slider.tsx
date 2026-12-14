"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "../../lib/utils"

/**
 * Slider — выбор числа перетаскиванием.
 *
 *   <Slider defaultValue={[50]} max={100} step={1} aria-label="Громкость" />
 *   <Slider value={[lo, hi]} onValueChange={setRange} />   диапазон из двух ползунков
 *
 * Когда Slider уместен: значение неточное и важна пропорция — громкость,
 * прозрачность, масштаб, фильтр цены. Когда неуместен: точный ввод
 * (сумма перевода, дата) — там Input/Number: ползунок даёт ±1 px мыши на
 * десяток значений, попасть в 1234 сложно.
 *
 * Всегда задавайте aria-label или связывайте с Label через htmlFor+id,
 * иначе скринридер прочтёт «ползунок» без значения.
 * Стрелки двигают на step, Home/End — в край.
 */
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  const _values = React.useMemo(
    () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min]),
    [value, defaultValue, min],
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
        />
      </SliderPrimitive.Track>
      {_values.map((_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          // Рука при нажатии не масштабируется: то же правило, что у кнопки.
          // Отклик — кольцо и цвет, а не изменение размера: масштаб ручки
          // под пальцем сдвигает точку захвата, и перетаскивание уводит.
          className="block size-4 shrink-0 rounded-full border-2 border-primary bg-background transition-[color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:border-primary hover:ring-4 hover:ring-ring/15 active:ring-4 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none disabled:pointer-events-none"
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
