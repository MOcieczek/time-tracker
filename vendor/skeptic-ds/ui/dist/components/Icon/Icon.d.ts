import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type IconSize = "sm" | "md" | "lg";
export interface IconProps extends useRender.ComponentProps<"span"> {
    /** @default "md" */
    size?: IconSize;
    /** An accessible name. Omit for a purely decorative icon (the default). */
    label?: string;
}
export declare const Icon: React.ForwardRefExoticComponent<Omit<IconProps, "ref"> & React.RefAttributes<HTMLElement>>;
//# sourceMappingURL=Icon.d.ts.map