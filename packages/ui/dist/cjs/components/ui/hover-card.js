"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HoverCardTrigger = exports.HoverCard = void 0;
exports.HoverCardContent = HoverCardContent;
const jsx_runtime_1 = require("react/jsx-runtime");
const HoverCardPrimitive = require("@radix-ui/react-hover-card");
const utils_1 = require("../../lib/utils.js");
/**
 * HoverCard — карточка с деталями при наведении.
 *
 *   <HoverCard>
 *     <HoverCardTrigger asChild><a href="#">@ivan</a></HoverCardTrigger>
 *     <HoverCardContent>Иван Петров, администратор с 2023 года</HoverCardContent>
 *   </HoverCard>
 *
 * Отличие от Tooltip: внутри может быть ссылка, аватар, форматирование и
 * несколько строк — это контент, а не подпись. Отличие от Popover: не
 * требует клика и закрывается сам.
 *
 * Доступность: открывается и при фокусе с клавиатуры, но на тач-устройствах
 * hover нет — поэтому такая карточка не должна содержать единственный путь
 * к действию. Если внутри важная кнопка, берите Popover.
 */
const HoverCard = HoverCardPrimitive.Root;
exports.HoverCard = HoverCard;
const HoverCardTrigger = HoverCardPrimitive.Trigger;
exports.HoverCardTrigger = HoverCardTrigger;
function HoverCardContent({ className, align = "center", sideOffset = 6, ...props }) {
    return ((0, jsx_runtime_1.jsx)(HoverCardPrimitive.Portal, { children: (0, jsx_runtime_1.jsx)(HoverCardPrimitive.Content, { "data-slot": "hover-card-content", align: align, sideOffset: sideOffset, className: (0, utils_1.cn)("z-50 w-64 origin-[var(--radix-hover-card-content-transform-origin)]", "rounded-[var(--radius-card,var(--radius-item))] border border-border bg-[var(--surface-container)] p-4 text-foreground outline-none", "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95", "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95", className), ...props }) }));
}