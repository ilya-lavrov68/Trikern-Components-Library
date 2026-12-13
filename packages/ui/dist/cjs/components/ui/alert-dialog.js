"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.alertDialogContentVariants = exports.AlertDialogTrigger = exports.AlertDialog = void 0;
exports.AlertDialogAction = AlertDialogAction;
exports.AlertDialogCancel = AlertDialogCancel;
exports.AlertDialogContent = AlertDialogContent;
exports.AlertDialogDescription = AlertDialogDescription;
exports.AlertDialogFooter = AlertDialogFooter;
exports.AlertDialogHeader = AlertDialogHeader;
exports.AlertDialogOverlay = AlertDialogOverlay;
exports.AlertDialogPortal = AlertDialogPortal;
exports.AlertDialogTitle = AlertDialogTitle;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const AlertDialogPrimitive = require("@radix-ui/react-alert-dialog");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
const button_1 = require("./button.js");
/**
 * AlertDialog — подтверждение необратимого действия.
 *
 *   <AlertDialog>
 *     <AlertDialogTrigger asChild><Button variant="destructive">Удалить</Button></AlertDialogTrigger>
 *     <AlertDialogContent tone="destructive" busy={deleting}>
 *       <AlertDialogHeader>
 *         <AlertDialogTitle>Удалить проект?</AlertDialogTitle>
 *         <AlertDialogDescription>Восстановить не получится.</AlertDialogDescription>
 *       </AlertDialogHeader>
 *       <AlertDialogFooter>
 *         <AlertDialogCancel>Отмена</AlertDialogCancel>
 *         <AlertDialogAction loading={deleting}>Удалить</AlertDialogAction>
 *       </AlertDialogFooter>
 *     </AlertDialogContent>
 *   </AlertDialog>
 *
 * Отличие от Dialog: не закрывается кликом мимо и по Esc, а фокус стартует
 * на «Отмена». Так диалог не теряется случайно, и удаление не подтверждается
 * Enter по инерции.
 *
 * Что подтверждение берёт на себя:
 *
 *   tone     одна полоса вверху окна вместо иконки: у подтверждения она
 *            не украшение, а сигнал степени риска. Красная — необратимо,
 *            жёлтая — с последствиями, синяя — обычное действие.
 *            tone задаёт и вариант кнопки действия: красная полоса при
 *            синей кнопке «Удалить» — это две разные оценки одного риска;
 *   действие глагол, а не «ОК»: кнопка повторяет глагол из заголовка.
 *            Пользователь читает не заголовок, а кнопку — она должна
 *            называть то, что произойдёт;
 *   busy     пока идёт операция, окно не закрывается и по Esc. Клик мимо
 *            и так не работает: это подтверждение, а не форма.
 *
 * Не используйте для неважного: если отмена ничего не стоит, хватит Toast
 * с возможностью «Вернуть».
 */
const AlertDialog = AlertDialogPrimitive.Root;
exports.AlertDialog = AlertDialog;
const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
exports.AlertDialogTrigger = AlertDialogTrigger;
/** Тон полосы, чтобы кнопка действия не спорила с ним цветом. */
const AlertDialogToneContext = React.createContext(null);
function AlertDialogPortal({ ...props }) {
    return (0, jsx_runtime_1.jsx)(AlertDialogPrimitive.Portal, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(AlertDialogPrimitive.Overlay, { "data-slot": "alert-dialog-overlay", className: (0, utils_1.cn)("fixed inset-0 z-50 bg-[var(--surface)]/80 backdrop-blur-sm", "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-[var(--motion-base)]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-[var(--motion-fast)]", "motion-reduce:animate-none", className), ...props }));
}
/**
 * Полоса по тону. Цвет — единственное, что отличает подтверждение удаления
 * от подтверждения отправки: текст у них часто одинаковый.
 */
const alertDialogContentVariants = (0, class_variance_authority_1.cva)([
    "fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col",
    "overflow-hidden rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-6 pt-7 font-ui text-foreground",
    // Появление поверхности: без scale — окно не должно «наезжать».
    "data-[state=open]:animate-in data-[state=open]:fade-in-0",
    "data-[state=open]:slide-in-from-bottom-1 data-[state=open]:duration-[var(--motion-base)]",
    "data-[state=open]:ease-[var(--ease-brand)]",
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
    "data-[state=closed]:duration-[var(--motion-fast)] data-[state=closed]:ease-[var(--ease-brand-in-out)]",
    "motion-reduce:animate-none",
    // Полоса: псевдоэлемент вместо отдельного div — не ломает дочерние селекторы.
    "before:absolute before:inset-x-0 before:top-0 before:h-1 before:content-['']",
], {
    variants: {
        tone: {
            default: "before:bg-border",
            info: "before:bg-info",
            warning: "before:bg-warning",
            destructive: "before:bg-destructive",
        },
    },
    defaultVariants: { tone: "destructive" },
});
exports.alertDialogContentVariants = alertDialogContentVariants;
function AlertDialogContent({ className, tone, busy = false, onEscapeKeyDown, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(AlertDialogPortal, { children: [(0, jsx_runtime_1.jsx)(AlertDialogOverlay, {}), (0, jsx_runtime_1.jsx)(AlertDialogToneContext.Provider, { value: tone ?? "destructive", children: (0, jsx_runtime_1.jsx)(AlertDialogPrimitive.Content, { "data-slot": "alert-dialog-content", "aria-busy": busy || undefined, onEscapeKeyDown: (event) => {
                        if (busy)
                            event.preventDefault();
                        onEscapeKeyDown?.(event);
                    }, className: (0, utils_1.cn)(alertDialogContentVariants({ tone }), className), ...props }) })] }));
}
function AlertDialogHeader({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "alert-dialog-header", className: (0, utils_1.cn)("flex flex-col gap-1.5", className), ...props });
}
function AlertDialogFooter({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "alert-dialog-footer", className: (0, utils_1.cn)("mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className), ...props }));
}
function AlertDialogTitle({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(AlertDialogPrimitive.Title, { "data-slot": "alert-dialog-title", className: (0, utils_1.cn)("text-h3 font-extrabold tracking-tight text-foreground", className), ...props }));
}
function AlertDialogDescription({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(AlertDialogPrimitive.Description, { "data-slot": "alert-dialog-description", className: (0, utils_1.cn)("text-base text-muted-foreground", className), ...props }));
}
/** Тон полосы задаёт и вариант кнопки действия: два разных сигнала об одном риске путают. */
const TONE_TO_ACTION = {
    default: "default",
    info: "default",
    warning: "default",
    destructive: "destructive",
};
function AlertDialogAction({ className, variant, ...props }) {
    // Явно переданный variant главнее: иногда риск и кнопка расходятся намеренно.
    const tone = React.useContext(AlertDialogToneContext);
    const resolved = variant ?? TONE_TO_ACTION[tone ?? "destructive"] ?? "default";
    return ((0, jsx_runtime_1.jsx)(AlertDialogPrimitive.Action, { "data-slot": "alert-dialog-action", className: (0, utils_1.cn)((0, button_1.buttonVariants)({ variant: resolved }), className), ...props }));
}
function AlertDialogCancel({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(AlertDialogPrimitive.Cancel, { "data-slot": "alert-dialog-cancel", className: (0, utils_1.cn)((0, button_1.buttonVariants)({ variant: "ghost" }), className), ...props }));
}