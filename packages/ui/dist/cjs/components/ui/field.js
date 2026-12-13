"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Field = Field;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const utils_1 = require("../../lib/utils.js");
const label_1 = require("./label.js");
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
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "field", className: (0, utils_1.cn)("grid gap-1.5", className), children: [label && ((0, jsx_runtime_1.jsxs)(label_1.Label, { htmlFor: id, children: [label, required && ((0, jsx_runtime_1.jsx)("span", { className: "text-destructive", "aria-hidden": true, children: " *" }))] })), React.cloneElement(children, {
                id,
                "aria-invalid": error ? true : undefined,
                "aria-describedby": hasDesc ? descId : undefined,
            }), hasDesc && ((0, jsx_runtime_1.jsx)("p", { id: descId, className: (0, utils_1.cn)("text-micro", error ? "text-destructive" : "text-muted-foreground"), role: error ? "alert" : undefined, children: error ?? helperText }))] }));
}