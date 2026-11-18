import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export interface ChipProps extends useRender.ComponentProps<"span"> {
    /** A leading glyph, e.g. a person or file icon. */
    leadingIcon?: React.ReactNode;
    /** A trailing glyph (e.g. a chevron for a dropdown-opening chip). Ignored when `onRemove` is set. */
    trailingIcon?: React.ReactNode;
    /** Darker, filled appearance — e.g. once a filter chip is applied. @default false */
    selected?: boolean;
    /** Renders a trailing remove button and calls this when it's activated. */
    onRemove?: () => void;
    /** Accessible label for the remove button. @default "Remove" */
    removeLabel?: string;
}
export declare const Chip: React.ForwardRefExoticComponent<Omit<ChipProps, "ref"> & React.RefAttributes<HTMLElement>>;
//# sourceMappingURL=Chip.d.ts.map