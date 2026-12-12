import * as React from "react";
/**
 * Avatar — изображение пользователя с детерминированным фолбэком.
 * Порядок: src -> onError -> инициалы (или слот AvatarFallback).
 * Без изображения цвет подложки стабилен для одного и того же имени,
 * поэтому аватар не «мигает» между рендерами и SSR/CSR.
 */
declare function Avatar({ className, size, ...props }: React.ComponentProps<"span"> & {
    size?: "xs" | "sm" | "md" | "lg";
}): React.JSX.Element;
declare function AvatarImage({ className, alt, ...props }: React.ComponentProps<"img">): React.JSX.Element | null;
/**
 * AvatarFallback: если задан `name` — показывает инициалы на стабильном тинте,
 * иначе рендерит переданных детей.
 */
declare function AvatarFallback({ className, name, children, ...props }: React.ComponentProps<"span"> & {
    name?: string;
}): React.JSX.Element;
export { Avatar, AvatarFallback, AvatarImage };
//# sourceMappingURL=avatar.d.ts.map