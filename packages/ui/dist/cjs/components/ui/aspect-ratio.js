"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AspectRatio = AspectRatio;
const jsx_runtime_1 = require("react/jsx-runtime");
const AspectRatioPrimitive = require("@radix-ui/react-aspect-ratio");
/**
 * AspectRatio — держит пропорции содержимого.
 *
 *   <AspectRatio ratio={16 / 9}>
 *     <img src="…" className="h-full w-full object-cover" />
 *   </AspectRatio>
 *
 * Работает через CSS aspect-ratio: в modern-browser это одна строка, но
 * компонент оставлен ради единообразия и чтобы жестко задать пропорцию
 * там, где контент грузится позже (иначе картинка «прыгнет» и сдвинет
 * вёрстку — cumulative layout shift).
 *
 * Пропорция задаётся числом: 16/9, 4/3, 1. Внутренний элемент обязан иметь
 * h-full w-full, иначе он не заполнит контейнер.
 */
function AspectRatio({ ...props }) {
    return (0, jsx_runtime_1.jsx)(AspectRatioPrimitive.Root, { "data-slot": "aspect-ratio", ...props });
}
//# sourceMappingURL=aspect-ratio.js.map