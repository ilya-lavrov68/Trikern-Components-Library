"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Questionnaire = Questionnaire;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const utils_1 = require("../../lib/utils.js");
const button_1 = require("./button.js");
const progress_1 = require("./progress.js");
function Questionnaire({ steps, onComplete, className, finishLabel = "Готово" }) {
    const [index, setIndex] = React.useState(0);
    const [answers, setAnswers] = React.useState({});
    const step = steps[index];
    const isLast = index === steps.length - 1;
    const progress = ((index + 1) / steps.length) * 100;
    if (!step)
        return null;
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "questionnaire", className: (0, utils_1.cn)("flex flex-col gap-5", className), children: [(0, jsx_runtime_1.jsxs)("div", { className: "flex flex-col gap-2", children: [(0, jsx_runtime_1.jsxs)("div", { className: "flex items-center justify-between text-micro text-muted-foreground", children: [(0, jsx_runtime_1.jsxs)("span", { children: ["\u0428\u0430\u0433 ", index + 1, " \u0438\u0437 ", steps.length] }), (0, jsx_runtime_1.jsxs)("span", { children: [Math.round(progress), "%"] })] }), (0, jsx_runtime_1.jsx)(progress_1.Progress, { value: progress, "aria-label": "\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u043E\u043F\u0440\u043E\u0441\u0430" })] }), (0, jsx_runtime_1.jsxs)("div", { className: "flex flex-col gap-1", children: [(0, jsx_runtime_1.jsx)("h3", { className: "text-base font-semibold", children: step.title }), (0, jsx_runtime_1.jsx)("p", { className: "text-base text-muted-foreground", children: step.question }), step.helperText && (0, jsx_runtime_1.jsx)("p", { className: "text-micro text-muted-foreground", children: step.helperText })] }), (0, jsx_runtime_1.jsx)("div", { role: "radiogroup", "aria-label": step.question, className: "flex flex-col gap-2", children: step.options.map((option) => {
                    const selected = answers[step.id] === option;
                    return ((0, jsx_runtime_1.jsx)("button", { type: "button", role: "radio", "aria-checked": selected, onClick: () => setAnswers((a) => ({ ...a, [step.id]: option })), className: (0, utils_1.cn)("rounded-[var(--radius-item)] border border-border px-3 py-2 text-left text-base transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", selected ? "border-primary bg-primary/5 font-medium" : "hover:bg-muted/60"), children: option }, option));
                }) }), (0, jsx_runtime_1.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, jsx_runtime_1.jsx)(button_1.Button, { variant: "ghost", onClick: () => setIndex((i) => Math.max(0, i - 1)), disabled: index === 0, children: "\u041D\u0430\u0437\u0430\u0434" }), (0, jsx_runtime_1.jsx)(button_1.Button, { onClick: () => {
                            if (isLast)
                                onComplete?.(answers);
                            else
                                setIndex((i) => Math.min(steps.length - 1, i + 1));
                        }, disabled: !answers[step.id], children: isLast ? finishLabel : "Далее" })] })] }));
}