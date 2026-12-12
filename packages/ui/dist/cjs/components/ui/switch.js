"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Switch = Switch;
const jsx_runtime_1 = require("react/jsx-runtime");
const SwitchPrimitive = require("@radix-ui/react-switch");
const utils_1 = require("../../lib/utils.js");
/**
 * Switch — переключатель на Radix (role="switch", aria-checked).
 * Включённый — акцентный primary, выключенный — secondary.
 * Reduced motion: переход отключается, состояние остаётся различимым по цвету.
 */
function Switch({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(SwitchPrimitive.Root, { "data-slot": "switch", className: (0, utils_1.cn)("peer inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent shadow-xs outline-none", "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", "disabled:cursor-not-allowed disabled:opacity-50", "motion-safe:transition-colors", className), ...props, children: (0, jsx_runtime_1.jsx)(SwitchPrimitive.Thumb, { "data-slot": "switch-thumb", className: (0, utils_1.cn)("pointer-events-none block size-4 rounded-full bg-background shadow-sm ring-0", "data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0.5", "motion-safe:transition-transform") }) }));
}
//# sourceMappingURL=switch.js.map