"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as DirectionPrimitive from "@radix-ui/react-direction";
/**
 * DirectionProvider — направление текста для RTL-языков (арабский, иврит).
 *
 *   <DirectionProvider dir="rtl"><App /></DirectionProvider>
 *
 * Radix-компоненты (Slider, Menu, Tabs) читают это значение и зеркалят
 * стрелки навигации: в RTL «вправо» означает предыдущий элемент.
 * Без провайдера направление берётся из <html dir>, но явный провайдер
 * нужен, когда RTL-блок встроен в LTR-страницу.
 *
 * useDirection — прочитать текущее направление внутри компонента.
 */
function DirectionProvider({ ...props }) {
    return _jsx(DirectionPrimitive.Provider, { "data-slot": "direction-provider", ...props });
}
const useDirection = DirectionPrimitive.useDirection;
export { DirectionProvider, useDirection };
//# sourceMappingURL=direction.js.map