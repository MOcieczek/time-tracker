import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import type { BadgeColor } from "../Badge/Badge.js";
export type ChipColor = BadgeColor;
export interface ChipProps extends Omit<useRender.ComponentProps<"span">, "onClick" | "color"> {
    /** A leading glyph, e.g. a person or file icon. Ignored when `color` is set. */
    leadingIcon?: React.ReactNode;
    /** A coloured dot in place of `leadingIcon`, to code anything by colour: a category, a project, a state. Wins over `leadingIcon` if both are set. */
    color?: ChipColor;
    /** A trailing glyph (e.g. a chevron for a dropdown-opening chip). Ignored when `onRemove` is set. */
    trailingIcon?: React.ReactNode;
    /** Filled appearance — e.g. once a filter chip is applied. With `onClick`, also announced as pressed or not. @default false */
    selected?: boolean;
    /** Makes the chip a button. Without it (or `render`), a chip is plain text. */
    onClick?: React.MouseEventHandler<HTMLElement>;
    /** Renders a trailing remove button and calls this when it's activated. */
    onRemove?: () => void;
    /** Accessible label for the remove button. @default "Remove" */
    removeLabel?: string;
}
export declare const Chip: React.ForwardRefExoticComponent<Omit<ChipProps, "ref"> & React.RefAttributes<HTMLElement>>;
//# sourceMappingURL=Chip.d.ts.map