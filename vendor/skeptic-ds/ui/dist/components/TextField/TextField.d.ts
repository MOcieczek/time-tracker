import * as React from "react";
import type { useRender } from "@base-ui/react/use-render";
export interface TextFieldProps extends Omit<useRender.ComponentProps<"input">, "size"> {
    label?: React.ReactNode;
    /** Shows a trailing "Optional" marker in the label row; pass your own text to replace the word. @default false */
    optional?: React.ReactNode;
    /** Shows an info button next to the label that reveals this text. */
    infoText?: React.ReactNode;
    /** Accessible name of the info button. @default "More info" */
    infoLabel?: string;
    /** Helper text below the field. Replaced by `errorMessage` when `error` is true. */
    helperText?: React.ReactNode;
    /** Marks the field invalid. A surrounding `Form`'s `errors` and native validation do so on their own. @default false */
    error?: boolean;
    errorMessage?: React.ReactNode;
    /** A leading icon inside the box. */
    icon?: React.ReactNode;
    /** Something at the end of the box: a unit, or a small ghost `Button`. */
    trailing?: React.ReactNode;
    /** Shows a trailing clear button that calls this. */
    onClear?: () => void;
    /** Accessible name of the clear button. @default "Clear" */
    clearLabel?: string;
}
/**
 * A complete labelled text field, assembled from `Field`. Use `Field` itself
 * for a layout this doesn't cover; don't wrap one in the other.
 *
 * `className` and `style` apply to the whole field, every other prop to the `<input>`.
 */
export declare const TextField: React.ForwardRefExoticComponent<Omit<TextFieldProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=TextField.d.ts.map