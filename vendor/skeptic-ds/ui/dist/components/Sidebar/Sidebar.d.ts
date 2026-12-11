import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type SidebarRootProps = useRender.ComponentProps<"aside">;
export type SidebarHeaderProps = useRender.ComponentProps<"div">;
export type SidebarContentProps = useRender.ComponentProps<"div">;
export type SidebarFooterProps = useRender.ComponentProps<"div">;
export interface SidebarButtonProps extends useRender.ComponentProps<"button"> {
    /** A `Thumbnail` or an `Avatar` before the label. */
    media?: React.ReactNode;
    /**
     * The sign that it opens a menu: a chevron right after the label, for
     * switching to something else, or dots at the far end, for actions.
     * @default "chevron"
     */
    indicator?: "chevron" | "dots";
}
export declare const Sidebar: {
    Root: React.ForwardRefExoticComponent<Omit<SidebarRootProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Header: React.ForwardRefExoticComponent<Omit<SidebarHeaderProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Content: React.ForwardRefExoticComponent<Omit<SidebarContentProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Footer: React.ForwardRefExoticComponent<Omit<SidebarFooterProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Button: React.ForwardRefExoticComponent<Omit<SidebarButtonProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;
};
//# sourceMappingURL=Sidebar.d.ts.map