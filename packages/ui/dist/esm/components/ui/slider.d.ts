import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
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
declare function Slider({ className, defaultValue, value, min, max, ...props }: React.ComponentProps<typeof SliderPrimitive.Root>): React.JSX.Element;
export { Slider };
//# sourceMappingURL=slider.d.ts.map