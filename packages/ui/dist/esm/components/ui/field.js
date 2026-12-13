"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
import { Label } from "./label.js";
/**
 * Field — Label + контрол + helper/ошибка + счётчик.
 *
 * Чем отличается от shadcn: Field здесь не обёртка, а микро-форма. Он держит
 * то, что в каждом проекте пишут заново:
 *
 *   связи        label → htmlFor, ошибка → role="alert" и aria-describedby
 *   счётчик      считает символы и краснеет на подходе к лимиту
 *   prefix/suffix рамка одна, элементы внутри неё
 *
 * Ошибка показывается мгновенно: это факт о вводе, а не анимация.
 * Helper остаётся статичным и меняется на ошибку, а не соседствует с ней —
 * две строки мелкого текста под полем читаются хуже одной.
 */
function Field({ label, helperText, error, required, className, maxLength, prefix, suffix, children, }) {
    const generatedId = React.useId();
    const id = children.props.id ?? generatedId;
    const descId = `${id}-desc`;
    const counterId = `${id}-counter`;
    const hasDesc = Boolean(error || helperText);
    // Значение контролируем, если задан maxLength: без него счётчик не о чем.
    const [length, setLength] = React.useState(() => {
        const initial = children.props.value ?? children.props.defaultValue;
        return typeof initial === "string" ? initial.length : 0;
    });
    const decorated = prefix != null || suffix != null;
    const control = React.cloneElement(children, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": [hasDesc ? descId : null, maxLength ? counterId : null]
            .filter(Boolean)
            .join(" ") || undefined,
        ...(maxLength
            ? {
                maxLength,
                onChange: (e) => {
                    setLength(e.target.value.length);
                    children.props.onChange?.(e);
                },
            }
            : null),
    });
    const nearLimit = Boolean(maxLength && length >= maxLength * 0.9);
    return (_jsxs("div", { "data-slot": "field", className: cn("grid gap-1.5", className), children: [label && (_jsxs(Label, { htmlFor: id, children: [label, required && (_jsx("span", { className: "text-destructive", "aria-hidden": true, children: "*" }))] })), decorated ? (
            // Рамку держит обёртка, а не контрол: иначе префикс и поле дают
            // двойную границу, и при фокусе подсвечивается только половина.
            _jsxs("div", { className: cn("flex items-center gap-2 rounded-[var(--radius-input)] border border-input bg-card px-3", "transition-[border-color,outline-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/45", error && "border-destructive", "group/decorated"), children: [prefix != null && (_jsx("span", { className: "shrink-0 text-small text-muted-foreground", "aria-hidden": true, children: prefix })), _jsx("div", { className: "min-w-0 flex-1 [&_input]:rounded-none [&_input]:border-0 [&_input]:bg-transparent [&_input]:px-0 [&_input]:shadow-none [&_input]:ring-0 [&_input]:focus-visible:ring-0 [&_textarea]:rounded-none [&_textarea]:border-0 [&_textarea]:bg-transparent [&_textarea]:px-0 [&_textarea]:focus-visible:ring-0", children: control }), suffix != null && (_jsx("span", { className: "shrink-0 text-small text-muted-foreground", "aria-hidden": true, children: suffix }))] })) : (control), (hasDesc || maxLength) && (_jsxs("div", { className: "flex items-start justify-between gap-3", children: [hasDesc && (_jsx("p", { id: descId, className: cn("text-micro", error ? "text-destructive" : "text-muted-foreground"), role: error ? "alert" : undefined, children: error ?? helperText })), maxLength && (_jsxs("span", { id: counterId, className: cn("ml-auto shrink-0 font-mono text-micro tabular-nums transition-colors duration-[var(--motion-fast)]", nearLimit ? "text-warning" : "text-muted-foreground"), "aria-live": "polite", children: [length, "/", maxLength] }))] }))] }));
}
export { Field };