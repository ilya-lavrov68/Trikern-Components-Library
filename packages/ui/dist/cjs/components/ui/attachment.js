"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Attachment = Attachment;
exports.AttachmentGroup = AttachmentGroup;
const jsx_runtime_1 = require("react/jsx-runtime");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
function Attachment({ name, size, icon, onRemove, removeLabel = "Удалить файл", className, ...props }) {
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "attachment", className: (0, utils_1.cn)("flex max-w-xs items-center gap-2.5 rounded-[var(--radius-item)] border border-border bg-muted/40 px-2.5 py-2", className), ...props, children: [(0, jsx_runtime_1.jsx)("span", { className: "flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-item)] bg-background text-muted-foreground", children: icon ?? (0, jsx_runtime_1.jsx)(lucide_react_1.FileText, { className: "size-4", "aria-hidden": true }) }), (0, jsx_runtime_1.jsxs)("span", { className: "flex min-w-0 flex-col", children: [(0, jsx_runtime_1.jsx)("span", { className: "truncate text-base font-medium", children: name }), size && (0, jsx_runtime_1.jsx)("span", { className: "text-nano text-muted-foreground", children: size })] }), onRemove && ((0, jsx_runtime_1.jsx)("button", { type: "button", onClick: onRemove, "aria-label": removeLabel, className: "ml-auto rounded-[var(--radius-item)] p-1 text-muted-foreground transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", children: (0, jsx_runtime_1.jsx)(lucide_react_1.X, { className: "size-3.5" }) }))] }));
}
function AttachmentGroup({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "attachment-group", className: (0, utils_1.cn)("flex flex-wrap gap-2", className), ...props });
}