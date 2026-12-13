"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "../../lib/utils.js";
function MessageScroller({ className, children, autoScroll = true, bottomLabel = "Вниз", ...props }) {
    const ref = React.useRef(null);
    const [atBottom, setAtBottom] = React.useState(true);
    const scrollToBottom = React.useCallback((behavior = "smooth") => {
        const el = ref.current;
        if (!el)
            return;
        el.scrollTo({ top: el.scrollHeight, behavior });
    }, []);
    const handleScroll = React.useCallback(() => {
        const el = ref.current;
        if (!el)
            return;
        const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
        setAtBottom(distance < 24);
    }, []);
    React.useEffect(() => {
        if (autoScroll && atBottom)
            scrollToBottom("auto");
    }, [autoScroll, atBottom, scrollToBottom, children]);
    return (_jsxs("div", { className: cn("relative", className), children: [_jsx("div", { ref: ref, onScroll: handleScroll, "data-slot": "message-scroller", role: "log", "aria-live": "polite", className: "max-h-[32rem] overflow-y-auto overscroll-contain px-1", ...props, children: children }), !atBottom && (_jsxs("button", { type: "button", onClick: () => scrollToBottom(), className: "absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-micro transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", children: [_jsx(ArrowDown, { className: "size-3", "aria-hidden": true }), bottomLabel] }))] }));
}
export { MessageScroller };