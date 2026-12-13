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
 */
type ToasterProps = React.ComponentProps<typeof SonnerToaster>;
declare function Toaster({ className, toastOptions, theme, ...props }: ToasterProps): React.JSX.Element;
export { Toaster, toast };
//# sourceMappingURL=sonner.d.ts.map