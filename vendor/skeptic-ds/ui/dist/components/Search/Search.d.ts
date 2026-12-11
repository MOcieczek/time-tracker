import * as React from "react";
import type { useRender } from "@base-ui/react/use-render";
export interface SearchProps extends Omit<useRender.ComponentProps<"input">, "size" | "type"> {
    /** Accessible name — there is no visible label. Inside a `Field` with a label, that one is used. */
    label: string;
}
/**
 * A search input with a leading icon. `className` and `style` apply to the
 * visible box, every other prop to the `<input>`.
 */
export declare const Search: React.ForwardRefExoticComponent<Omit<SearchProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=Search.d.ts.map