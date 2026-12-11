import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type NavRootProps = useRender.ComponentProps<"nav">;
export interface NavItemProps extends useRender.ComponentProps<"a"> {
    /**
     * Marks this item as the current page — sets `aria-current="page"` and
     * `data-active`, and gives the item its selected fill.
     * @default false
     */
    active?: boolean;
    /** An optional leading icon (an iconoir glyph), rendered at 24px, the size it is drawn for. */
    icon?: React.ReactNode;
    /**
     * Optional content at the item's right edge — a short helper text
     * (a count, a shortcut), rendered smaller and in a lighter grey, or a
     * `Badge`.
     */
    trailing?: React.ReactNode;
}
export declare const Nav: {
    Root: React.ForwardRefExoticComponent<Omit<NavRootProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Item: React.ForwardRefExoticComponent<Omit<NavItemProps, "ref"> & React.RefAttributes<HTMLAnchorElement>>;
};
//# sourceMappingURL=Nav.d.ts.map