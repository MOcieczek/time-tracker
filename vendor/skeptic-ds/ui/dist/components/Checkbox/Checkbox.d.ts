import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
export type CheckboxShape = "square" | "circle";
export type CheckboxProps = React.ComponentProps<typeof BaseCheckbox.Root> & {
    /** @default "square" */
    shape?: CheckboxShape;
};
export declare const Checkbox: React.ForwardRefExoticComponent<Omit<CheckboxProps, "ref"> & React.RefAttributes<HTMLElement>>;
//# sourceMappingURL=Checkbox.d.ts.map