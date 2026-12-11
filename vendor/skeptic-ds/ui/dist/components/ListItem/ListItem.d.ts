import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export interface ListItemRootProps extends useRender.ComponentProps<"div"> {
    /**
     * Lines the row's content up with what is above and below it, so only the
     * hover fill sticks out past the container's edges — which needs 16px
     * (`--sk-space-6`) of free room on each side. @default false
     */
    bleed?: boolean;
}
export type ListItemContentProps = useRender.ComponentProps<"div">;
export type ListItemTitleProps = useRender.ComponentProps<"span">;
export type ListItemSubtitleProps = useRender.ComponentProps<"div">;
export type ListItemDetailsProps = useRender.ComponentProps<"span">;
export type ListItemTrailingProps = useRender.ComponentProps<"div">;
export type ListItemActionsProps = useRender.ComponentProps<"div">;
export declare const ListItem: {
    Root: React.ForwardRefExoticComponent<Omit<ListItemRootProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Content: React.ForwardRefExoticComponent<Omit<ListItemContentProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Title: React.ForwardRefExoticComponent<Omit<ListItemTitleProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Subtitle: React.ForwardRefExoticComponent<Omit<ListItemSubtitleProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Details: React.ForwardRefExoticComponent<Omit<ListItemDetailsProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Trailing: React.ForwardRefExoticComponent<Omit<ListItemTrailingProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Actions: React.ForwardRefExoticComponent<Omit<ListItemActionsProps, "ref"> & React.RefAttributes<HTMLElement>>;
};
//# sourceMappingURL=ListItem.d.ts.map