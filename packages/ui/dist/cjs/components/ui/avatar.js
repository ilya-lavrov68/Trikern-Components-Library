"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Avatar = Avatar;
exports.AvatarFallback = AvatarFallback;
exports.AvatarImage = AvatarImage;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const utils_1 = require("../../lib/utils.js");
/**
 * Avatar — изображение пользователя с детерминированным фолбэком.
 * Порядок: src -> onError -> инициалы (или слот AvatarFallback).
 * Без изображения цвет подложки стабилен для одного и того же имени,
 * поэтому аватар не «мигает» между рендерами и SSR/CSR.
 */
function Avatar({ className, size = "md", ...props }) {
    return ((0, jsx_runtime_1.jsx)("span", { "data-slot": "avatar", className: (0, utils_1.cn)("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full", "bg-secondary text-secondary-foreground font-bold select-none", {
            xs: "size-6 text-[10px]",
            sm: "size-8 text-xs",
            md: "size-10 text-sm",
            lg: "size-14 text-base",
        }[size], className), ...props }));
}
function AvatarImage({ className, alt = "", ...props }) {
    const [failed, setFailed] = React.useState(false);
    if (failed)
        return null;
    return ((0, jsx_runtime_1.jsx)("img", { "data-slot": "avatar-image", alt: alt, onError: () => setFailed(true), className: (0, utils_1.cn)("aspect-square size-full object-cover", className), ...props }));
}
const FALLBACK_TINTS = [
    "bg-primary/15 text-primary",
    "bg-info/20 text-info",
    "bg-success/20 text-success",
    "bg-warning/20 text-warning",
    "bg-accent/20 text-accent-foreground",
];
function hashToIndex(text, mod) {
    let h = 0;
    for (let i = 0; i < text.length; i += 1)
        h = (h * 31 + text.charCodeAt(i)) % 997;
    return h % mod;
}
function initialsOf(name) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0] ?? "")
        .join("")
        .toUpperCase();
}
/**
 * AvatarFallback: если задан `name` — показывает инициалы на стабильном тинте,
 * иначе рендерит переданных детей.
 */
function AvatarFallback({ className, name, children, ...props }) {
    const tint = name ? FALLBACK_TINTS[hashToIndex(name, FALLBACK_TINTS.length)] : null;
    return ((0, jsx_runtime_1.jsx)("span", { "data-slot": "avatar-fallback", className: (0, utils_1.cn)("flex size-full items-center justify-center rounded-full", tint, className), ...props, children: children ?? (name ? initialsOf(name) : null) }));
}
//# sourceMappingURL=avatar.js.map