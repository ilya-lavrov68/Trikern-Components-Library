"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Toaster as SonnerToaster, toast } from "sonner";
import { CircleCheck, CircleAlert, Info, TriangleAlert, Loader2 } from "lucide-react";
import { cn } from "../../lib/utils.js";
/**
 * Настоящая тема страницы. У sonner `theme` по умолчанию — "light", и
 * без пропа он рисует светлые поверхности поверх тёмного сайта — отсюда
 * «светлые» success-уведомления при тёмной теме. Читаем класс на <html>
 * (так тему ставит демо и shadcn) и следим за переключением.
 */
function useDocumentTheme() {
    const [theme, setTheme] = React.useState(() => typeof document !== "undefined" && document.documentElement.classList.contains("dark")
        ? "dark"
        : "light");
    React.useEffect(() => {
        const root = document.documentElement;
        const sync = () => setTheme(root.classList.contains("dark") ? "dark" : "light");
        sync();
        const observer = new MutationObserver(sync);
        observer.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
        return () => observer.disconnect();
    }, []);
    return theme;
}
function Toaster({ className, toastOptions, theme, ...props }) {
    const detected = useDocumentTheme();
    return (_jsx(SonnerToaster, { theme: theme ?? detected, 
        // data-slot не годится: sonner собирает атрибуты <ol> сам и чужие data-* теряет.
        // Опознавательный класс — "toaster"; проверить можно по data-sonner-toaster.
        className: cn("toaster group", className), 
        // Иконки в цветах статуса — как в Alert/Badge, чтобы язык был один
        icons: {
            success: _jsx(CircleCheck, { className: "size-4 text-success" }),
            error: _jsx(CircleAlert, { className: "size-4 text-destructive" }),
            warning: _jsx(TriangleAlert, { className: "size-4 text-warning" }),
            info: _jsx(Info, { className: "size-4 text-info" }),
            loading: _jsx(Loader2, { className: "size-4 animate-spin" }),
        }, toastOptions: {
            // Поверхность и радиус — те же, что у dialog/select/dropdown
            classNames: {
                toast: cn("group toast", "rounded-[var(--radius-card,var(--radius-item))]", "border-border bg-[var(--surface-container)] text-foreground shadow-lg"),
                title: "text-sm font-bold",
                description: "text-sm text-muted-foreground",
                actionButton: "rounded-full bg-primary px-3 text-xs font-bold text-primary-foreground",
                cancelButton: "rounded-full bg-secondary px-3 text-xs font-medium text-secondary-foreground",
                closeButton: "border-border bg-[var(--surface-container)] text-muted-foreground",
            },
            ...toastOptions,
            // motion не отключаем: sonner сам уважает prefers-reduced-motion
        }, ...props }));
}
export { Toaster, toast };
//# sourceMappingURL=sonner.js.map