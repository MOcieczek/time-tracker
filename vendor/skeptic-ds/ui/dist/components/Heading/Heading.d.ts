import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 1 | 2 | 3 | 4 | 5 | 6;
export interface HeadingProps extends useRender.ComponentProps<"h1"> {
    /** Semantic heading level — which tag renders (h1…h6). @default 2 */
    level?: HeadingLevel;
    /** Visual size — decoupled from `level` so hierarchy and type scale can differ. Defaults to `level`. */
    size?: HeadingSize;
}
export declare const Heading: React.ForwardRefExoticComponent<Omit<HeadingProps, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
//# sourceMappingURL=Heading.d.ts.map