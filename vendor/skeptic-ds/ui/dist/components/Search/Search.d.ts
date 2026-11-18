import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export interface SearchProps extends Omit<useRender.ComponentProps<"input">, "size" | "type"> {
    /** Accessible name for the input — not shown visually. */
    label: string;
}
export declare const Search: React.ForwardRefExoticComponent<Omit<SearchProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=Search.d.ts.map