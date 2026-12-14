"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Textarea = Textarea;
const jsx_runtime_1 = require("react/jsx-runtime");
const utils_1 = require("../../lib/utils.js");
const input_1 = require("./input.js");
/**
 * Textarea — многострочное поле в том же ритме, что и Input.
 *
 * Стили берутся из общей фабрики (fieldBase/fieldStates в input.tsx),
 * а не переписываются здесь: иначе Textarea незаметно разойдётся с Input
 * по фону, рамке или фокусу — ровно это и случилось (bg-background
 * против bg-card у соседнего поля).
 *
 * Ресайз вертикальный: горизонтальный ломает сетку формы.
 * Счётчик символов — отдельным блоком рядом с label (см. Field).
 */
function Textarea({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("textarea", { "data-slot": "textarea", className: (0, utils_1.cn)("flex min-h-20 px-3 py-2", input_1.fieldBase, input_1.fieldStates, "field-sizing-content resize-y", className), ...props }));
}