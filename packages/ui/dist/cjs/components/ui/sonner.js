"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toast = void 0;
exports.Toaster = Toaster;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const sonner_1 = require("sonner");
Object.defineProperty(exports, "toast", { enumerable: true, get: function () { return sonner_1.toast; } });
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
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
    return ((0, jsx_runtime_1.jsx)(sonner_1.Toaster, { theme: theme ?? detected, 
        // data-slot не годится: sonner собирает атрибуты <ol> сам и чужие data-* теряет.
        // Опознавательный класс — "toaster"; проверить можно по data-sonner-toaster.
        className: (0, utils_1.cn)("toaster group", className), 
        // Иконки в цветах статуса — как в Alert/Badge, чтобы язык был один
        icons: {
            success: (0, jsx_runtime_1.jsx)(lucide_react_1.CircleCheck, { className: "size-4 text-success" }),
            error: (0, jsx_runtime_1.jsx)(lucide_react_1.CircleAlert, { className: "size-4 text-destructive" }),
            warning: (0, jsx_runtime_1.jsx)(lucide_react_1.TriangleAlert, { className: "size-4 text-warning" }),
            info: (0, jsx_runtime_1.jsx)(lucide_react_1.Info, { className: "size-4 text-info" }),
            loading: (0, jsx_runtime_1.jsx)(lucide_react_1.Loader2, { className: "size-4 animate-spin" }),
        }, toastOptions: {
            // Стекло — единственная поверхность библиотеки с размытием.
            // У X уведомление висит над лентой: содержимое под ним размыто,
            // а кромка не нарисована линией — её видно по перепаду светлоты.
            //
            // sonner рисует радиус, границу и тень из своих CSS-переменных,
            // поэтому недостаточно classNames: --border-radius и --shadow
            // перебивают классы утилит. Тень обнуляем здесь же — иначе
            // возвращается дефолтная rgba(0,0,0,0.1) 4px 12px, которую
            // запрещают правила системы.
            style: {
                "--border-radius": "var(--radius-panel)",
                "--border-width": "0px",
                "--shadow": "none",
                background: "transparent",
            },
            classNames: {
                // sonner задаёт border и box-shadow литералами в своей таблице,
                // не через переменные, — переменные ниже их не перебивают.
                // !border-0 и !shadow-none — единственный способ, иначе
                // возвращается rgba(0,0,0,0.1) 4px 12px и серая рамка.
                toast: (0, utils_1.cn)("group toast", "surface-glass-soft", "!border-0 !shadow-none", "text-foreground"),
                title: "text-base font-bold",
                description: "text-base text-muted-foreground",
                actionButton: "rounded-full bg-primary px-3 text-micro font-bold text-primary-foreground",
                cancelButton: "rounded-full bg-secondary px-3 text-micro font-medium text-secondary-foreground",
                closeButton: "text-muted-foreground",
            },
            ...toastOptions,
            // motion не отключаем: sonner сам уважает prefers-reduced-motion
        }, ...props }));
}