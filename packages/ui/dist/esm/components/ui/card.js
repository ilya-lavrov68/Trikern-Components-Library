import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";
/**
 * Card — поверхность для группировки контента.
 *
 * Чем отличается от shadcn:
 *
 *   loading      скелетон вместо содержимого: карточка не «схлопывается»
 *                после загрузки, потому что держит высоту
 *   interactive  честный фокус и клавиатура: Enter/Space срабатывают, как
 *                у кнопки, а рамка меняется цветом, а не подъёмом
 *   без подъёма  элемент не сдвигается при наведении: сдвиг ломает сетку
 *                и читается как дешёвый эффект
 *
 * Варианты:
 *   default      поверхность с границей
 *   interactive  кликабельная: Enter/Space, фокус-кольцо, курсор
 *   featured     акцентная: утолщённая граница и светлое кольцо
 *   media        контент вплотную к краю (картинка или график)
 */
const cardVariants = cva("flex flex-col gap-6 rounded-[var(--radius-card)] bg-card text-card-foreground", {
    variants: {
        variant: {
            default: "border border-border bg-card",
            interactive: [
                "border border-border bg-card cursor-pointer",
                "transition-[border-color,background-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
                // Наведение меняет цвет, а не положение: граница темнеет к тексту,
                // фон остаётся. Ничего не съезжает относительно сетки.
                "hover:border-[color-mix(in_oklab,var(--border)_55%,var(--foreground))]",
                "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45",
            ].join(" "),
            featured: "border-2 border-primary bg-card ring-4 ring-primary/10",
            media: "overflow-hidden border border-border bg-card p-0 gap-0",
        },
        padding: {
            compact: "py-4 [--card-px:--spacing(4)] [--card-py:--spacing(4)]",
            normal: "py-6 [--card-px:--spacing(6)] [--card-py:--spacing(6)]",
            spacious: "py-8 [--card-px:--spacing(8)] [--card-py:--spacing(8)]",
        },
    },
    defaultVariants: {
        variant: "default",
        padding: "normal",
    },
});
/** Строка-заглушка нужной ширины. */
function Bar({ w }) {
    return _jsx("div", { className: cn("h-3 rounded-[var(--radius-micro)] bg-muted", w) });
}
/**
 * Скелетон повторяет анатомию карточки: заголовок, две строки текста,
 * кнопка. Пустая карточка с серым блоком посередине выглядит как ошибка
 * загрузки, а не как «почти готово».
 */
function CardSkeleton({ padding }) {
    const box = padding === "compact" ? "p-4" : padding === "spacious" ? "p-8" : "p-6";
    return (_jsxs("div", { "data-slot": "card-skeleton", className: cn("grid gap-3", box), "aria-busy": "true", "aria-label": "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430", role: "status", children: [_jsx(Bar, { w: "w-2/5" }), _jsx(Bar, { w: "w-full" }), _jsx(Bar, { w: "w-4/5" }), _jsx("div", { className: "mt-2 h-9 w-28 rounded-[var(--radius-button)] bg-muted" })] }));
}
function Card({ className, variant, padding, loading, onClick, ...props }) {
    // interactive + onClick = карточка ведёт себя как кнопка. Без обработчика
    // это просто панель с курсором, что вводит в заблуждение — поэтому
    // клавиатурные обработчики ставим только когда есть onClick.
    const clickable = variant === "interactive" && Boolean(onClick);
    const handleKeyDown = (e) => {
        if (!clickable || !onClick)
            return;
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick(e);
        }
        props.onKeyDown?.(e);
    };
    return (_jsx("div", { "data-slot": "card", "data-variant": variant, "data-loading": loading || undefined, className: cn(cardVariants({ variant, padding }), loading && "p-0", className), role: clickable ? "button" : undefined, tabIndex: clickable ? 0 : props.tabIndex, onClick: onClick, onKeyDown: handleKeyDown, ...props, children: loading ? _jsx(CardSkeleton, { padding: padding }) : props.children }));
}
/**
 * CardMedia — изображение от края до края.
 * Внешние отступы компенсируют padding карточки через переменную --card-px.
 */
function CardMedia({ className, ...props }) {
    return (_jsx("div", { "data-slot": "card-media", className: cn("overflow-hidden rounded-t-[inherit] [margin-inline:calc(var(--card-px)*-1)] [margin-top:calc(var(--card-py)*-1)]", className), ...props }));
}
function CardHeader({ className, ...props }) {
    return (_jsx("div", { "data-slot": "card-header", className: cn("grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-(--card-px) has-data-[slot=card-action]:grid-cols-[1fr_auto]", className), ...props }));
}
function CardTitle({ className, ...props }) {
    return (_jsx("h3", { "data-slot": "card-title", className: cn("font-heading text-h3 leading-tight font-semibold", className), ...props }));
}
function CardDescription({ className, ...props }) {
    return (_jsx("p", { "data-slot": "card-description", className: cn("text-base text-muted-foreground", className), ...props }));
}
function CardAction({ className, ...props }) {
    return (_jsx("div", { "data-slot": "card-action", className: cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className), ...props }));
}
function CardContent({ className, ...props }) {
    return _jsx("div", { "data-slot": "card-content", className: cn("px-(--card-px)", className), ...props });
}
function CardFooter({ className, ...props }) {
    return (_jsx("div", { "data-slot": "card-footer", className: cn("flex items-center gap-2 px-(--card-px) [.border-t]:pt-6", className), ...props }));
}
export { Card, CardMedia, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter, cardVariants, };