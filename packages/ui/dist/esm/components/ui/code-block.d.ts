import * as React from "react";
/**
 * CodeBlock — блок кода с кнопкой копирования.
 *
 *   <CodeBlock code={snippet} language="tsx" filename="button.tsx" />
 *
 * Копирование — главное действие: без него пользователь выделяет текст
 * мышью и ловит лишние отступы. Кнопка меняется на галочку на 2 секунды
 * и объявляет результат через aria-live — иначе разница не видна
 * скринридеру.
 *
 * Подсветку синтаксиса не навязываем: подключите shiki или prism-react-renderer
 * и передайте готовый ReactNode в children. Это оставляет библиотеку
 * свободной от тяжёлых зависимостей.
 */
interface CodeBlockProps extends Omit<React.ComponentProps<"div">, "children"> {
    code: string;
    language?: string;
    filename?: string;
    children?: React.ReactNode;
}
declare function CodeBlock({ code, language, filename, children, className, ...props }: CodeBlockProps): React.JSX.Element;
export { CodeBlock };
export type { CodeBlockProps };
//# sourceMappingURL=code-block.d.ts.map