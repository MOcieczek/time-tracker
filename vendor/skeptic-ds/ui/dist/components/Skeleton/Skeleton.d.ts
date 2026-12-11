import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type SkeletonShape = "text" | "box" | "circle";
export interface SkeletonProps extends useRender.ComponentProps<"span"> {
    /** `text` is one line tall; give `box` and `circle` a size through `style`. @default "text" */
    shape?: SkeletonShape;
}
/**
 * A grey stand-in for content that is loading. It is hidden from screen
 * readers, so put `aria-busy` on the region and announce loading there.
 */
export declare const Skeleton: React.ForwardRefExoticComponent<Omit<SkeletonProps, "ref"> & React.RefAttributes<HTMLElement>>;
//# sourceMappingURL=Skeleton.d.ts.map