import * as React from "react";
declare const TOOLBAR_ACTIONS: readonly [{
    readonly action: "Bold";
    readonly Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & React.RefAttributes<SVGSVGElement>>;
}, {
    readonly action: "Italic";
    readonly Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & React.RefAttributes<SVGSVGElement>>;
}, {
    readonly action: "Underline";
    readonly Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & React.RefAttributes<SVGSVGElement>>;
}, {
    readonly action: "Strikethrough";
    readonly Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & React.RefAttributes<SVGSVGElement>>;
}, {
    readonly action: "Link";
    readonly Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & React.RefAttributes<SVGSVGElement>>;
}, {
    readonly action: "Numbered list";
    readonly Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & React.RefAttributes<SVGSVGElement>>;
}, {
    readonly action: "Bulleted list";
    readonly Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & React.RefAttributes<SVGSVGElement>>;
}, {
    readonly action: "Quote";
    readonly Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & React.RefAttributes<SVGSVGElement>>;
}, {
    readonly action: "Code";
    readonly Icon: React.ForwardRefExoticComponent<Omit<React.SVGProps<SVGSVGElement>, "ref"> & React.RefAttributes<SVGSVGElement>>;
}];
export type RichTextareaAction = (typeof TOOLBAR_ACTIONS)[number]["action"];
export interface RichTextareaProps extends Omit<React.ComponentProps<"textarea">, "size"> {
    label?: React.ReactNode;
    /** Shows a trailing "Optional" marker in the label row; pass your own text to replace the word. @default false */
    optional?: React.ReactNode;
    /** Helper text below the field. Replaced by `errorMessage` when `error` is true. */
    helperText?: React.ReactNode;
    /** Marks the field invalid. A surrounding `Form`'s `errors` and native validation do so on their own. @default false */
    error?: boolean;
    errorMessage?: React.ReactNode;
    /**
     * Called with the pressed formatting button. This component draws the toolbar
     * but doesn't format the text — connect it to an editor.
     */
    onToolbarAction?: (action: RichTextareaAction) => void;
    /** Accessible name of the toolbar. @default "Formatting" */
    toolbarLabel?: string;
    /** Translated names for the formatting buttons. Each defaults to the action itself. */
    actionLabels?: Partial<Record<RichTextareaAction, string>>;
}
/**
 * A labelled textarea with a formatting toolbar. `className` and `style` apply
 * to the whole field, every other prop to the `<textarea>`.
 */
export declare const RichTextarea: React.ForwardRefExoticComponent<Omit<RichTextareaProps, "ref"> & React.RefAttributes<HTMLTextAreaElement>>;
export {};
//# sourceMappingURL=RichTextarea.d.ts.map