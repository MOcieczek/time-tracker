import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
export type DrawerRootProps = React.ComponentProps<typeof BaseDialog.Root>;
export type DrawerTriggerProps = React.ComponentProps<typeof BaseDialog.Trigger>;
export type DrawerPortalProps = React.ComponentProps<typeof BaseDialog.Portal>;
export type DrawerBackdropProps = React.ComponentProps<typeof BaseDialog.Backdrop>;
export type DrawerPopupProps = React.ComponentProps<typeof BaseDialog.Popup> & {
    /**
     * "edge" (default): full-height, flush with the right edge, backdrop
     * behind it — a page-blocking surface. Pair with the default `modal`
     * (Drawer.Root) and render Drawer.Backdrop.
     * "floating": inset from the viewport edges on all 4 sides, rounded on
     * all 4 corners, no backdrop — a non-blocking surface. Pair with
     * `<Drawer.Root modal={false}>` and don't render Drawer.Backdrop. See
     * COMPOSITION.md for when to reach for each.
     */
    variant?: "edge" | "floating";
};
export type DrawerTitleProps = React.ComponentProps<typeof BaseDialog.Title>;
export type DrawerDescriptionProps = React.ComponentProps<typeof BaseDialog.Description>;
export type DrawerCloseProps = React.ComponentProps<typeof BaseDialog.Close>;
declare function DrawerRoot(props: DrawerRootProps): React.JSX.Element;
declare namespace DrawerRoot {
    var displayName: string;
}
declare function DrawerPortal(props: DrawerPortalProps): React.JSX.Element;
declare namespace DrawerPortal {
    var displayName: string;
}
/**
 * A side panel built on Base UI's Dialog (not its Drawer primitive) since
 * neither variant below needs swipe-to-dismiss — see Base UI's dialog.md:
 * "A panel that slides in from the edge of the screen and doesn't need
 * gesture support is a positioned Dialog."
 *
 * Two variants, set via `Drawer.Popup`'s `variant` prop:
 * - `"edge"` (default) — full-height, flush with the right edge, backdrop
 *   behind it, page-blocking. For a multi-section surface (tabs + stacked
 *   settings groups) that would crowd a centered Modal.
 * - `"floating"` — inset from the viewport edges on all 4 sides, no
 *   backdrop, non-blocking (pair with `<Drawer.Root modal={false}>` and
 *   skip `Drawer.Backdrop`). For a supplementary panel — an insights/detail
 *   view — the user can leave open while still working the page behind it.
 *
 * See COMPOSITION.md for the internal layout each variant uses and for
 * choosing Drawer vs Modal vs Popover.
 */
export declare const Drawer: {
    Root: typeof DrawerRoot;
    Trigger: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").DialogTriggerProps<unknown> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: typeof DrawerPortal;
    Backdrop: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogBackdropProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<DrawerPopupProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Title: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogTitleProps, "ref"> & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
    Description: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogDescriptionProps, "ref"> & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;
    Close: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AlertDialogCloseProps, "ref"> & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
};
export {};
//# sourceMappingURL=Drawer.d.ts.map