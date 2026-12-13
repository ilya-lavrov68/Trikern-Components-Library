"use client";
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
import { Button } from "./button.js";
import { Progress } from "./progress.js";
function Questionnaire({ steps, onComplete, className, finishLabel = "Готово" }) {
    const [index, setIndex] = React.useState(0);
    const [answers, setAnswers] = React.useState({});
    const step = steps[index];
    const isLast = index === steps.length - 1;
    const progress = ((index + 1) / steps.length) * 100;
    if (!step)
        return null;
    return (_jsxs("div", { "data-slot": "questionnaire", className: cn("flex flex-col gap-5", className), children: [_jsxs("div", { className: "flex flex-col gap-2", children: [_jsxs("div", { className: "flex items-center justify-between text-micro text-muted-foreground", children: [_jsxs("span", { children: ["\u0428\u0430\u0433 ", index + 1, " \u0438\u0437 ", steps.length] }), _jsxs("span", { children: [Math.round(progress), "%"] })] }), _jsx(Progress, { value: progress, "aria-label": "\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u043E\u043F\u0440\u043E\u0441\u0430" })] }), _jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("h3", { className: "text-base font-semibold", children: step.title }), _jsx("p", { className: "text-base text-muted-foreground", children: step.question }), step.helperText && _jsx("p", { className: "text-micro text-muted-foreground", children: step.helperText })] }), _jsx("div", { role: "radiogroup", "aria-label": step.question, className: "flex flex-col gap-2", children: step.options.map((option) => {
                    const selected = answers[step.id] === option;
                    return (_jsx("button", { type: "button", role: "radio", "aria-checked": selected, onClick: () => setAnswers((a) => ({ ...a, [step.id]: option })), className: cn("rounded-[var(--radius-item)] border border-border px-3 py-2 text-left text-base transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", selected ? "border-primary bg-primary/5 font-medium" : "hover:bg-muted/60"), children: option }, option));
                }) }), _jsxs("div", { className: "flex items-center justify-between gap-2", children: [_jsx(Button, { variant: "ghost", onClick: () => setIndex((i) => Math.max(0, i - 1)), disabled: index === 0, children: "\u041D\u0430\u0437\u0430\u0434" }), _jsx(Button, { onClick: () => {
                            if (isLast)
                                onComplete?.(answers);
                            else
                                setIndex((i) => Math.min(steps.length - 1, i + 1));
                        }, disabled: !answers[step.id], children: isLast ? finishLabel : "Далее" })] })] }));
}
export { Questionnaire };