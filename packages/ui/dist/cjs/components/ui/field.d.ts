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
 * Field — Label + контрол + helper/ошибка.
 *
 * Связи для скринридера: label → htmlFor, ошибка → role="alert" и
 * aria-describedby. Ошибка появляется мгновенно (это факт о вводе),
 * helper остаётся статичным.
 */
declare function Field({ label, helperText, error, required, className, children }: FieldProps): React.JSX.Element;
export { Field };
