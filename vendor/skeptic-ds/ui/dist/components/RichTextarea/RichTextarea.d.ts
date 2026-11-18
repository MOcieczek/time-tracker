import * as React from "react";
export interface RichTextareaProps extends Omit<React.ComponentProps<"textarea">, "size"> {
    /** The visible label, shown above the field. */
    label?: React.ReactNode;
    /** Shows a trailing "Optional" marker in the label row. @default false */
    optional?: boolean;
    /** Shown below the field when `error` is false (or absent). */
    helperText?: React.ReactNode;
    /** @default false */
    error?: boolean;
    /** Shown below the field, in place of `helperText`, when `error` is true. */
    errorMessage?: React.ReactNode;
    /**
     * Called with the action's label (e.g. `"Bold"`) when a toolbar button is activated.
     * The toolbar is presentational only — wire this to your own rich-text/markdown
     * editing logic; RichTextarea does not format the text itself.
     */
    onToolbarAction?: (action: string) => void;
}
export declare const RichTextarea: React.ForwardRefExoticComponent<Omit<RichTextareaProps, "ref"> & React.RefAttributes<HTMLTextAreaElement>>;
//# sourceMappingURL=RichTextarea.d.ts.map