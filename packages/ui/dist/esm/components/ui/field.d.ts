import * as React from "react";
interface FieldProps {
    label?: React.ReactNode;
    helperText?: React.ReactNode;
    error?: React.ReactNode;
    required?: boolean;
    className?: string;
    children: React.ReactElement<{
        id?: string;
        "aria-invalid"?: boolean;
        "aria-describedby"?: string;
    }>;
}
/**
 * Field — Label + контрол + helper/error.
 * Наличие частей управляется брифом (`brandbook brief`).
 * Связи a11y: label -> htmlFor, ошибка -> role="alert" и aria-describedby.
 */
declare function Field({ label, helperText, error, required, className, children }: FieldProps): React.JSX.Element;
export { Field };
//# sourceMappingURL=field.d.ts.map