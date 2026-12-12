"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useDirection = void 0;
exports.DirectionProvider = DirectionProvider;
const jsx_runtime_1 = require("react/jsx-runtime");
const DirectionPrimitive = require("@radix-ui/react-direction");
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
    return (0, jsx_runtime_1.jsx)(DirectionPrimitive.Provider, { "data-slot": "direction-provider", ...props });
}
const useDirection = DirectionPrimitive.useDirection;
exports.useDirection = useDirection;
//# sourceMappingURL=direction.js.map