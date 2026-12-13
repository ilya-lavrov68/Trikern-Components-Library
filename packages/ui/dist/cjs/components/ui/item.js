"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Item = Item;
exports.ItemGroup = ItemGroup;
exports.ItemMedia = ItemMedia;
exports.ItemContent = ItemContent;
exports.ItemTitle = ItemTitle;
exports.ItemDescription = ItemDescription;
exports.ItemActions = ItemActions;
exports.ItemSeparator = ItemSeparator;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_slot_1 = require("@radix-ui/react-slot");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * Item — строка списка с медиа слева, текстом и действиями справа.
 *
 *   <ItemGroup>
 *     <Item variant="outline">
 *       <ItemMedia variant="icon"><User /></ItemMedia>
 *       <ItemContent>
 *         <ItemTitle>Иван Петров</ItemTitle>
 *         <ItemDescription>Администратор</ItemDescription>
 *       </ItemContent>
 *       <ItemActions><Button size="icon">…</Button></ItemActions>
 *     </Item>
 *   </ItemGroup>
 *
 * Заменяет ручные div-конструкции вроде «flex items-center gap-3 rounded-lg
 * border p-4»: одинаковые отступы, выравнивание медиа по центру или по
 * первой строке текста (align="start" — когда описание в две строки и иконку
 * нужно держать у заголовка), единая обработка hover и выбранного состояния.
 *
 * Item — это <li>: оборачивайте в ItemGroup (<ul>), чтобы скринридер
 * сообщал «список, 5 элементов».
 */
function ItemGroup({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("ul", { "data-slot": "item-group", role: "list", className: (0, utils_1.cn)("flex flex-col gap-1", className), ...props });
}
const itemVariants = (0, class_variance_authority_1.cva)("group/item flex w-full items-center gap-3 rounded-[var(--radius-item)] text-base outline-none transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]", {
    variants: {
        variant: {
            default: "hover:bg-muted/60",
            outline: "border border-border hover:bg-muted/40",
            muted: "bg-muted/50 hover:bg-muted/70",
        },
        size: {
            sm: "px-2.5 py-2",
            md: "px-3 py-2.5",
            lg: "px-4 py-3",
        },
        align: {
            center: "items-center",
            start: "items-start",
        },
    },
    defaultVariants: { variant: "default", size: "md", align: "center" },
});
function Item({ className, variant, size, align, asChild = false, ...props }) {
    const Comp = asChild ? react_slot_1.Slot : "li";
    return ((0, jsx_runtime_1.jsx)(Comp, { "data-slot": "item", className: (0, utils_1.cn)(itemVariants({ variant, size, align }), className), ...props }));
}
const mediaVariants = (0, class_variance_authority_1.cva)("flex shrink-0 items-center justify-center", {
    variants: {
        variant: {
            default: "",
            icon: "size-9 rounded-[var(--radius-item)] bg-muted text-muted-foreground [&_svg]:size-4",
            image: "size-10 overflow-hidden rounded-[var(--radius-item)]",
        },
    },
    defaultVariants: { variant: "default" },
});
function ItemMedia({ className, variant, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "item-media", className: (0, utils_1.cn)(mediaVariants({ variant }), className), ...props });
}
function ItemContent({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "item-content", className: (0, utils_1.cn)("flex min-w-0 flex-1 flex-col gap-0.5", className), ...props });
}
function ItemTitle({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "item-title", className: (0, utils_1.cn)("truncate font-medium leading-snug", className), ...props });
}
function ItemDescription({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("p", { "data-slot": "item-description", className: (0, utils_1.cn)("line-clamp-2 text-micro text-muted-foreground", className), ...props }));
}
function ItemActions({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "item-actions", className: (0, utils_1.cn)("flex shrink-0 items-center gap-1", className), ...props });
}
function ItemSeparator({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "item-separator", role: "separator", className: (0, utils_1.cn)("mx-3 h-px bg-border", className), ...props });
}