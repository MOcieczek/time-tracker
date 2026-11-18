import * as React from "react";
import { Toast as BaseToast } from "@base-ui/react/toast";
export type ToastProviderProps = React.ComponentProps<typeof BaseToast.Provider>;
export type ToastPortalProps = React.ComponentProps<typeof BaseToast.Portal>;
export type ToastViewportProps = React.ComponentProps<typeof BaseToast.Viewport>;
export type ToastRootProps = React.ComponentProps<typeof BaseToast.Root>;
export type ToastContentProps = React.ComponentProps<typeof BaseToast.Content>;
export type ToastTitleProps = React.ComponentProps<typeof BaseToast.Title>;
export type ToastDescriptionProps = React.ComponentProps<typeof BaseToast.Description>;
export type ToastActionProps = React.ComponentProps<typeof BaseToast.Action>;
export type ToastCloseProps = React.ComponentProps<typeof BaseToast.Close>;
declare function ToastProvider(props: ToastProviderProps): React.JSX.Element;
declare function ToastPortal(props: ToastPortalProps): React.JSX.Element;
export declare const Toast: {
    Provider: typeof ToastProvider;
    Portal: typeof ToastPortal;
    Viewport: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ToastViewportProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Root: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ToastRootProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Content: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ToastContentProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Title: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ToastTitleProps, "ref"> & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
    Description: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ToastDescriptionProps, "ref"> & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;
    Action: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ToastActionProps, "ref"> & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Close: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ToastCloseProps, "ref"> & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
};
export declare const useToastManager: typeof BaseToast.useToastManager;
export declare const createToastManager: typeof BaseToast.createToastManager;
export {};
//# sourceMappingURL=Toast.d.ts.map