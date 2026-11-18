import * as React from "react";
import { type ButtonProps, type ButtonSize } from "../Button/Button.js";
export type IconButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive";
export interface IconButtonProps extends Omit<ButtonProps, "variant"> {
    variant?: IconButtonVariant;
    size?: ButtonSize;
    /** Accessible name — required, since an icon alone conveys nothing to assistive tech. */
    label: string;
}
export declare const IconButton: React.ForwardRefExoticComponent<Omit<IconButtonProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;
//# sourceMappingURL=IconButton.d.ts.map