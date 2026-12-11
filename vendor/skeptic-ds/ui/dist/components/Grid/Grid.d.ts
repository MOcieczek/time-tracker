import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type GridGap = "4" | "5" | "6" | "7" | "8";
export interface GridProps extends useRender.ComponentProps<"div"> {
    /** Narrowest a column may get. As many columns as fit share the width. @default "240px" */
    minColumnWidth?: string;
    /** Gap between items, as a space-scale step. @default "6" */
    gap?: GridGap;
}
/** Equal columns that reflow on their own: four across on a desktop, one on a phone. */
export declare const Grid: React.ForwardRefExoticComponent<Omit<GridProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Grid.d.ts.map