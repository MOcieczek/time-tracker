import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
export type AlertDialogRootProps = React.ComponentProps<typeof BaseAlertDialog.Root>;
export type AlertDialogTriggerProps = React.ComponentProps<typeof BaseAlertDialog.Trigger>;
export type AlertDialogPortalProps = React.ComponentProps<typeof BaseAlertDialog.Portal>;
export type AlertDialogBackdropProps = React.ComponentProps<typeof BaseAlertDialog.Backdrop>;
export type AlertDialogPopupProps = React.ComponentProps<typeof BaseAlertDialog.Popup>;
export type AlertDialogTitleProps = React.ComponentProps<typeof BaseAlertDialog.Title>;
export type AlertDialogDescriptionProps = React.ComponentProps<typeof BaseAlertDialog.Description>;
export type AlertDialogCloseProps = React.ComponentProps<typeof BaseAlertDialog.Close>;
declare function AlertDialogRoot(props: AlertDialogRootProps): React.JSX.Element;
declare namespace AlertDialogRoot {
    var displayName: string;
}
declare function AlertDialogPortal(props: AlertDialogPortalProps): React.JSX.Element;
declare namespace AlertDialogPortal {
    var displayName: string;
}
/**
 * Asks for a decision before something that's hard to undo. Looks like `Modal`,
 * but clicking outside doesn't close it and screen readers announce it as an
 * alert. Point `AlertDialog.Popup`'s `initialFocus` at the safe choice.
 */
export declare const AlertDialog: {
    Root: typeof AlertDialogRoot;
    Trigger: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").AlertDialogTriggerProps<unknown>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: typeof AlertDialogPortal;
    Backdrop: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogBackdropProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogPopupProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Title: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogTitleProps, "ref"> & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
    Description: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogDescriptionProps, "ref"> & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;
    Close: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogCloseProps, "ref"> & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
};
export {};
//# sourceMappingURL=AlertDialog.d.ts.map