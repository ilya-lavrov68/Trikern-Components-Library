"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Empty = Empty;
exports.EmptyHeader = EmptyHeader;
exports.EmptyMedia = EmptyMedia;
exports.EmptyTitle = EmptyTitle;
exports.EmptyDescription = EmptyDescription;
exports.EmptyContent = EmptyContent;
const jsx_runtime_1 = require("react/jsx-runtime");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * Empty — пустое состояние: данных нет, список ещё не создан, фильтр ничего
 * не нашёл.
 *
 *   <Empty>
 *     <EmptyHeader>
 *       <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
 *       <EmptyTitle>Пока ни одной задачи</EmptyTitle>
 *       <EmptyDescription>Создайте первую — она появится здесь.</EmptyDescription>
 *     </EmptyHeader>
 *     <EmptyContent><Button>Новая задача</Button></EmptyContent>
 *   </Empty>
 *
 * Правило: пустой экран обязан объяснять, почему пусто, и что сделать.
 * «Нет данных» без действия — тупик для пользователя. Если пусто из-за
 * фильтра, кнопка должна сбрасывать фильтр, а не предлагать создать заново.
 */
function Empty({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "empty", className: (0, utils_1.cn)("flex flex-col items-center justify-center gap-4 px-6 py-12 text-center", className), ...props }));
}
function EmptyHeader({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "empty-header", className: (0, utils_1.cn)("flex max-w-sm flex-col items-center gap-2", className), ...props });
}
const emptyMediaVariants = (0, class_variance_authority_1.cva)("flex items-center justify-center text-muted-foreground", {
    variants: {
        variant: {
            default: "",
            icon: "size-12 rounded-full bg-muted [&_svg]:size-5",
            image: "mb-2 [&_svg]:size-10",
        },
    },
    defaultVariants: { variant: "default" },
});
function EmptyMedia({ className, variant, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "empty-media", className: (0, utils_1.cn)(emptyMediaVariants({ variant }), className), ...props });
}
function EmptyTitle({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("h3", { "data-slot": "empty-title", className: (0, utils_1.cn)("text-base font-semibold", className), ...props });
}
function EmptyDescription({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("p", { "data-slot": "empty-description", className: (0, utils_1.cn)("text-sm text-muted-foreground", className), ...props });
}
function EmptyContent({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "empty-content", className: (0, utils_1.cn)("flex flex-wrap items-center justify-center gap-2", className), ...props });
}
//# sourceMappingURL=empty.js.map