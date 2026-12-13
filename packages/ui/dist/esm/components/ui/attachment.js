import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { FileText, X } from "lucide-react";
import { cn } from "../../lib/utils.js";
function Attachment({ name, size, icon, onRemove, removeLabel = "Удалить файл", className, ...props }) {
    return (_jsxs("div", { "data-slot": "attachment", className: cn("flex max-w-xs items-center gap-2.5 rounded-[var(--radius-item)] border border-border bg-muted/40 px-2.5 py-2", className), ...props, children: [_jsx("span", { className: "flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-item)] bg-background text-muted-foreground", children: icon ?? _jsx(FileText, { className: "size-4", "aria-hidden": true }) }), _jsxs("span", { className: "flex min-w-0 flex-col", children: [_jsx("span", { className: "truncate text-base font-medium", children: name }), size && _jsx("span", { className: "text-nano text-muted-foreground", children: size })] }), onRemove && (_jsx("button", { type: "button", onClick: onRemove, "aria-label": removeLabel, className: "ml-auto rounded-[var(--radius-item)] p-1 text-muted-foreground transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", children: _jsx(X, { className: "size-3.5" }) }))] }));
}
function AttachmentGroup({ className, ...props }) {
    return _jsx("div", { "data-slot": "attachment-group", className: cn("flex flex-wrap gap-2", className), ...props });
}
export { Attachment, AttachmentGroup };