import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
export type ModalRootProps = React.ComponentProps<typeof BaseDialog.Root>;
export type ModalTriggerProps = React.ComponentProps<typeof BaseDialog.Trigger>;
export type ModalPortalProps = React.ComponentProps<typeof BaseDialog.Portal>;
export type ModalBackdropProps = React.ComponentProps<typeof BaseDialog.Backdrop>;
export type ModalPopupProps = React.ComponentProps<typeof BaseDialog.Popup>;
export type ModalTitleProps = React.ComponentProps<typeof BaseDialog.Title>;
export type ModalDescriptionProps = React.ComponentProps<typeof BaseDialog.Description>;
export type ModalCloseProps = React.ComponentProps<typeof BaseDialog.Close>;
declare function ModalRoot(props: ModalRootProps): React.JSX.Element;
declare namespace ModalRoot {
    var displayName: string;
}
declare function ModalPortal(props: ModalPortalProps): React.JSX.Element;
declare namespace ModalPortal {
    var displayName: string;
}
/**
 * Centered dialog for a focused task (share, assign, confirm). Always render
 * `Modal.Backdrop` before `Modal.Popup` inside `Modal.Portal` — the backdrop
 * dims the page and the popup sits above it in the same stacking context.
 * For a panel anchored to a trigger, use `Popover`; for an edge-anchored
 * sliding panel, use `Drawer`.
 */
export declare const Modal: {
    Root: typeof ModalRoot;
    Trigger: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").DialogTriggerProps<unknown> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: typeof ModalPortal;
    Backdrop: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogBackdropProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogPopupProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Title: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogTitleProps, "ref"> & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
    Description: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogDescriptionProps, "ref"> & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;
    Close: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogCloseProps, "ref"> & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
};
export {};
//# sourceMappingURL=Modal.d.ts.map