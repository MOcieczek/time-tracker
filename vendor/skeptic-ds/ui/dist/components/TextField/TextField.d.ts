import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export interface TextFieldProps extends Omit<useRender.ComponentProps<"input">, "size"> {
    /** The visible label, shown above the field. */
    label?: React.ReactNode;
    /** Shows a trailing "Optional" marker in the label row. @default false */
    optional?: boolean;
    /** Tooltip content for the info icon next to the label. Omit to hide the icon. */
    infoText?: React.ReactNode;
    /** Shown below the field when `error` is false (or absent). */
    helperText?: React.ReactNode;
    /** @default false */
    error?: boolean;
    /** Shown below the field, in place of `helperText`, when `error` is true. */
    errorMessage?: React.ReactNode;
    /** A leading icon (e.g. a calendar glyph for a date field). */
    icon?: React.ReactNode;
    /** Called when the trailing clear button is activated. Omit to hide the button. */
    onClear?: () => void;
}
export declare const TextField: React.ForwardRefExoticComponent<Omit<TextFieldProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=TextField.d.ts.map