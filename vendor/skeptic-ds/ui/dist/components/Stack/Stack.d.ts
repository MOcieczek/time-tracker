import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type StackDirection = "row" | "column";
export type StackGap = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";
export type StackAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type StackJustify = "start" | "center" | "end" | "between" | "around" | "evenly";
export interface StackProps extends useRender.ComponentProps<"div"> {
    direction?: StackDirection;
    /** Gap between children, as a Skeptic DS space-scale step (0–8). @default "4" */
    gap?: StackGap;
    align?: StackAlign;
    justify?: StackJustify;
    wrap?: boolean;
}
export declare const Stack: React.ForwardRefExoticComponent<Omit<StackProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Stack.d.ts.map