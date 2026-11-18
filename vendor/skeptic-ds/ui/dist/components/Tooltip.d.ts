import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
export type TooltipRootProps = React.ComponentProps<typeof BaseTooltip.Root>;
export type TooltipTriggerProps = React.ComponentProps<typeof BaseTooltip.Trigger>;
export type TooltipPortalProps = React.ComponentProps<typeof BaseTooltip.Portal>;
export type TooltipPositionerProps = React.ComponentProps<typeof BaseTooltip.Positioner>;
export type TooltipPopupProps = React.ComponentProps<typeof BaseTooltip.Popup>;
export declare const Tooltip: {
    Root: {
        (props: TooltipRootProps): React.JSX.Element;
        displayName: string;
    };
    Trigger: React.ForwardRefExoticComponent<Omit<BaseTooltip.Trigger.Props<unknown> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TooltipPortalProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Positioner: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TooltipPositionerProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TooltipPopupProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
};
//# sourceMappingURL=Tooltip.d.ts.map