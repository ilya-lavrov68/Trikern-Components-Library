import * as React from "react";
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
declare function Textarea({ className, ...props }: React.ComponentProps<"textarea">): React.JSX.Element;
export { Textarea };
