import * as React from "react";
declare function Trace({ className, defaultOpen, children, ...props }: React.ComponentProps<"div"> & {
    defaultOpen?: boolean;
}): React.JSX.Element;
declare function TraceHeader({ className, children, ...props }: React.ComponentProps<"button">): React.JSX.Element;
declare const stepStyles: {
    readonly done: {
        readonly dot: "bg-emerald-500";
        readonly label: "Готово";
    };
    readonly running: {
        readonly dot: "bg-primary motion-safe:animate-pulse";
        readonly label: "Выполняется";
    };
    readonly error: {
        readonly dot: "bg-destructive";
        readonly label: "Ошибка";
    };
    readonly pending: {
        readonly dot: "bg-muted-foreground";
        readonly label: "Ожидает";
    };
};
declare function TraceStep({ className, status, title, detail, duration, ...props }: React.ComponentProps<"div"> & {
    status?: keyof typeof stepStyles;
    title: string;
    detail?: string;
    duration?: string;
}): React.JSX.Element | null;
export { Trace, TraceHeader, TraceStep };
//# sourceMappingURL=trace.d.ts.map