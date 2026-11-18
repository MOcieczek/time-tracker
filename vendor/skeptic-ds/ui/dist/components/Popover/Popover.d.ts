import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
export type PopoverRootProps = React.ComponentProps<typeof BasePopover.Root>;
export type PopoverTriggerProps = React.ComponentProps<typeof BasePopover.Trigger>;
export type PopoverPortalProps = React.ComponentProps<typeof BasePopover.Portal>;
export type PopoverPositionerProps = React.ComponentProps<typeof BasePopover.Positioner>;
export type PopoverPopupProps = React.ComponentProps<typeof BasePopover.Popup>;
export type PopoverTitleProps = React.ComponentProps<typeof BasePopover.Title>;
export type PopoverDescriptionProps = React.ComponentProps<typeof BasePopover.Description>;
export type PopoverCloseProps = React.ComponentProps<typeof BasePopover.Close>;
declare function PopoverRoot(props: PopoverRootProps): React.JSX.Element;
declare namespace PopoverRoot {
    var displayName: string;
}
declare function PopoverPortal(props: PopoverPortalProps): React.JSX.Element;
declare namespace PopoverPortal {
    var displayName: string;
}
/**
 * Lightweight panel anchored to its trigger — pickers, mention/assignee
 * lists, color pickers. No backdrop: it dismisses on outside click/Escape
 * like a menu. For a surface that should block the page, use `Modal`.
 */
export declare const Popover: {
    Root: typeof PopoverRoot;
    Trigger: React.ForwardRefExoticComponent<Omit<import("@base-ui/react/internals/types").NativeButtonProps & Omit<import("@base-ui/react/internals/types").WithBaseUIEvent<React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>>, "className" | "color" | "defaultValue" | "defaultChecked" | "style"> & {
        className?: string | ((state: import("@base-ui/react").PopoverTriggerState) => string | undefined) | undefined;
        render?: React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | import("@base-ui/react").ComponentRenderFn<import("@base-ui/react").HTMLProps, import("@base-ui/react").PopoverTriggerState> | undefined;
        style?: React.CSSProperties | ((state: import("@base-ui/react").PopoverTriggerState) => React.CSSProperties | undefined) | undefined;
    } & {
        nativeButton?: boolean | undefined;
        handle?: BasePopover.Handle<unknown> | undefined;
        payload?: unknown;
        id?: string | undefined;
        openOnHover?: boolean | undefined;
        delay?: number | undefined;
        closeDelay?: number | undefined;
    } & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: typeof PopoverPortal;
    Positioner: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").PopoverPositionerProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").PopoverPopupProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Title: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").PopoverTitleProps, "ref"> & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
    Description: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").PopoverDescriptionProps, "ref"> & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;
    Close: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").PopoverCloseProps, "ref"> & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
};
export {};
//# sourceMappingURL=Popover.d.ts.map