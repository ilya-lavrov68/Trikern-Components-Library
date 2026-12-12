"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tabs = void 0;
exports.TabsContent = TabsContent;
exports.TabsList = TabsList;
exports.TabsTrigger = TabsTrigger;
const jsx_runtime_1 = require("react/jsx-runtime");
const TabsPrimitive = require("@radix-ui/react-tabs");
const utils_1 = require("../../lib/utils.js");
/**
 * Tabs — переключатель разделов на Radix (roving tabindex, стрелки ←/→).
 * Активный триггер подчёркнут акцентным цветом; фокус виден с клавиатуры.
 */
const Tabs = TabsPrimitive.Root;
exports.Tabs = Tabs;
function TabsList({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(TabsPrimitive.List, { "data-slot": "tabs-list", className: (0, utils_1.cn)("inline-flex h-10 items-center gap-1 rounded-[var(--radius-pill,9999px)] bg-secondary p-1", className), ...props }));
}
function TabsTrigger({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(TabsPrimitive.Trigger, { "data-slot": "tabs-trigger", className: (0, utils_1.cn)("inline-flex h-8 items-center justify-center gap-1.5 rounded-[var(--radius-pill,9999px)] px-3.5", "text-sm font-bold whitespace-nowrap text-muted-foreground outline-none select-none", "hover:text-foreground", "focus-visible:ring-[3px] focus-visible:ring-ring/50", "disabled:pointer-events-none disabled:opacity-50", "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground", "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "motion-safe:transition-colors", className), ...props }));
}
function TabsContent({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(TabsPrimitive.Content, { "data-slot": "tabs-content", className: (0, utils_1.cn)("mt-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50", className), ...props }));
}
//# sourceMappingURL=tabs.js.map