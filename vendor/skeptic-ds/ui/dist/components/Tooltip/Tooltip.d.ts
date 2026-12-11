import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { useRender } from "@base-ui/react/use-render";
export type TooltipRootProps = React.ComponentProps<typeof BaseTooltip.Root>;
export type TooltipTriggerProps = React.ComponentProps<typeof BaseTooltip.Trigger>;
export type TooltipPortalProps = React.ComponentProps<typeof BaseTooltip.Portal>;
export type TooltipPositionerProps = React.ComponentProps<typeof BaseTooltip.Positioner>;
export type TooltipPopupProps = React.ComponentProps<typeof BaseTooltip.Popup>;
export type TooltipTitleProps = useRender.ComponentProps<"div">;
export type TooltipDescriptionProps = useRender.ComponentProps<"div">;
export type TooltipDetailProps = useRender.ComponentProps<"span">;
export declare const Tooltip: {
    Root: {
        (props: TooltipRootProps): React.JSX.Element;
        displayName: string;
    };
    Trigger: React.ForwardRefExoticComponent<Omit<BaseTooltip.Trigger.Props<unknown> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TooltipPortalProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Positioner: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TooltipPositionerProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TooltipPopupProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Title: React.ForwardRefExoticComponent<Omit<TooltipTitleProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Description: React.ForwardRefExoticComponent<Omit<TooltipDescriptionProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Detail: React.ForwardRefExoticComponent<Omit<TooltipDetailProps, "ref"> & React.RefAttributes<HTMLElement>>;
};
//# sourceMappingURL=Tooltip.d.ts.map