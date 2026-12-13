"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageScroller = MessageScroller;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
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
    return ((0, jsx_runtime_1.jsxs)("div", { className: (0, utils_1.cn)("relative", className), children: [(0, jsx_runtime_1.jsx)("div", { ref: ref, onScroll: handleScroll, "data-slot": "message-scroller", role: "log", "aria-live": "polite", className: "max-h-[32rem] overflow-y-auto overscroll-contain px-1", ...props, children: children }), !atBottom && ((0, jsx_runtime_1.jsxs)("button", { type: "button", onClick: () => scrollToBottom(), className: "absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-micro transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.ArrowDown, { className: "size-3", "aria-hidden": true }), bottomLabel] }))] }));
}