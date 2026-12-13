"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
import { Label } from "./label.js";
/**
 * Field — Label + контрол + helper/ошибка.
 *
 * Связи для скринридера: label → htmlFor, ошибка → role="alert" и
 * aria-describedby. Ошибка появляется мгновенно (это факт о вводе),
 * helper остаётся статичным.
 */
function Field({ label, helperText, error, required, className, children }) {
    const generatedId = React.useId();
    const id = children.props.id ?? generatedId;
    const descId = `${id}-desc`;
    const hasDesc = Boolean(error || helperText);
    return (_jsxs("div", { "data-slot": "field", className: cn("grid gap-1.5", className), children: [label && (_jsxs(Label, { htmlFor: id, children: [label, required && (_jsx("span", { className: "text-destructive", "aria-hidden": true, children: " *" }))] })), React.cloneElement(children, {
                id,
                "aria-invalid": error ? true : undefined,
                "aria-describedby": hasDesc ? descId : undefined,
            }), hasDesc && (_jsx("p", { id: descId, className: cn("text-micro", error ? "text-destructive" : "text-muted-foreground"), role: error ? "alert" : undefined, children: error ?? helperText }))] }));
}
export { Field };