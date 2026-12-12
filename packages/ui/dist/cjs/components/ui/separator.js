"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Separator = Separator;
const jsx_runtime_1 = require("react/jsx-runtime");
const SeparatorPrimitive = require("@radix-ui/react-separator");
const utils_1 = require("../../lib/utils.js");
/**
 * Separator — разделитель на Radix (role="separator", aria-orientation).
 * Декоративный по умолчанию: не попадает в дерево доступности,
 * пока не передан decorative={false}.
 */
function Separator({ className, orientation = "horizontal", decorative = true, ...props }) {
    return ((0, jsx_runtime_1.jsx)(SeparatorPrimitive.Root, { "data-slot": "separator", decorative: decorative, orientation: orientation, className: (0, utils_1.cn)("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className), ...props }));
}
//# sourceMappingURL=separator.js.map