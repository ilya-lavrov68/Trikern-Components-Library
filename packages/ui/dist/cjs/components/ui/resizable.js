"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResizablePanel = exports.ResizablePanelGroup = void 0;
exports.ResizableHandle = ResizableHandle;
const jsx_runtime_1 = require("react/jsx-runtime");
const lucide_react_1 = require("lucide-react");
const ResizablePrimitive = require("react-resizable-panels");
const utils_1 = require("../../lib/utils.js");
/**
 * Resizable — панели с перетаскиваемой границей.
 *
 *   <ResizablePanelGroup direction="horizontal">
 *     <ResizablePanel defaultSize={30}><Sidebar /></ResizablePanel>
 *     <ResizableHandle withHandle />
 *     <ResizablePanel><Content /></ResizablePanel>
 *   </ResizablePanelGroup>
 *
 * Где нужен: редакторы (код слева, превью справа), админки с деревом и
 * деталями, сравнение двух версий. Где не нужен: обычный лэйаут сайта —
 * пользователь не должен подстраивать вёрстку, и на мобильном это
 * превращается в мучение.
 *
 * Размеры в процентах сохраняются при перетаскивании и пересчитываются при
 * ресайзе окна. handle — маленькая цель, поэтому делайте его шире через
 * className на тач-устройствах.
 */
const ResizablePanelGroup = ({ className, ...props }) => ((0, jsx_runtime_1.jsx)(ResizablePrimitive.PanelGroup, { "data-slot": "resizable-panel-group", className: (0, utils_1.cn)("flex h-full w-full data-[panel-group-direction=vertical]:flex-col", className), ...props }));
exports.ResizablePanelGroup = ResizablePanelGroup;
const ResizablePanel = ResizablePrimitive.Panel;
exports.ResizablePanel = ResizablePanel;
function ResizableHandle({ withHandle, className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(ResizablePrimitive.PanelResizeHandle, { "data-slot": "resizable-handle", className: (0, utils_1.cn)("relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2", "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none", "data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full", "data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1", "data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:translate-x-0", "data-[panel-group-direction=vertical]:after:-translate-y-1/2 [&[data-panel-group-direction=vertical]>div]:rotate-90", className), ...props, children: withHandle && ((0, jsx_runtime_1.jsx)("div", { className: "z-10 flex h-4 w-3 items-center justify-center rounded-sm border bg-border", children: (0, jsx_runtime_1.jsx)(lucide_react_1.GripVertical, { className: "size-2.5" }) })) }));
}
//# sourceMappingURL=resizable.js.map