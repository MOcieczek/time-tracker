import * as React from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
export type ScrollAreaRootProps = React.ComponentProps<typeof BaseScrollArea.Root>;
export type ScrollAreaViewportProps = React.ComponentProps<typeof BaseScrollArea.Viewport>;
export type ScrollAreaScrollbarProps = React.ComponentProps<typeof BaseScrollArea.Scrollbar>;
export type ScrollAreaThumbProps = React.ComponentProps<typeof BaseScrollArea.Thumb>;
export declare const ScrollArea: {
    Root: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ScrollAreaRootProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Viewport: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ScrollAreaViewportProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Scrollbar: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ScrollAreaScrollbarProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Thumb: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ScrollAreaThumbProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
};
//# sourceMappingURL=ScrollArea.d.ts.map