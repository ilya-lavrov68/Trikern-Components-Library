"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Kbd = Kbd;
exports.KbdGroup = KbdGroup;
const jsx_runtime_1 = require("react/jsx-runtime");
const utils_1 = require("../../lib/utils.js");
/**
 * Kbd — обозначение клавиши или сочетания.
 *
 *   <Kbd>⌘</Kbd> <Kbd>K</Kbd>
 *
 * Нужен в подсказках, командной палитре и документации: пользователь видит,
 * какую клавишу нажать, в том же виде, что в системе. Начертание —
 * mono, чтобы буквы не «прыгали» между раскладками.
 */
function Kbd({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("kbd", { "data-slot": "kbd", className: (0, utils_1.cn)("pointer-events-none inline-flex h-5 min-w-5 items-center justify-center gap-1", "rounded-[var(--radius-item)] border border-border bg-muted px-1.5", "font-mono text-[0.6875rem] font-medium text-muted-foreground select-none", "[&_svg:not([class*='size-'])]:size-3", className), ...props }));
}
/** KbdGroup — несколько клавиш подряд, например ⌘ + K. */
function KbdGroup({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("span", { "data-slot": "kbd-group", className: (0, utils_1.cn)("inline-flex items-center gap-1", className), ...props });
}
//# sourceMappingURL=kbd.js.map