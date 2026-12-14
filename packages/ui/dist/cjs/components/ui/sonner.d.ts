import * as React from "react";
import { Toaster as SonnerToaster, toast } from "sonner";
/**
 * Sonner — очередь тостов на библиотеке `sonner`.
 *
 * Отличие от `toast.tsx` (Radix Toast): sonner не требует размечать очередь
 * вручную — вызвал `toast(...)` в любом месте, и уведомление появилось.
 * Нужен `use client` и один <Toaster /> рядом с корнем приложения.
 *
 *   // app/layout.tsx (Next) или main.tsx (Vite)
 *   <Toaster />
 *
 *   // где угодно в коде
 *   toast.success("Сохранено", { description: "Изменения применены" })
 *
 * Тема — «system» по умолчанию (повторяет класс .dark на <html>).
 * Ставится через `theme`, чтобы не тянуть next-themes.
 *
 * Поверхность — стекло: уведомление висит над контентом, и размытие
 * показывает, что под ним что-то есть, не перекрывая это полностью.
 * Кромка — внутренняя подсветка 1px, без линии и без тени.
 * Стекло не используют карточки и поля: там нужна читаемость, а не
 * глубина. Чем реже приём, тем сильнее эффект.
 */
type ToasterProps = React.ComponentProps<typeof SonnerToaster>;
declare function Toaster({ className, toastOptions, theme, ...props }: ToasterProps): React.JSX.Element;
export { Toaster, toast };
