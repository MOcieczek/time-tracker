import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { type ButtonAppearance, type ButtonVariant, type ButtonIconProps } from "../Button/buttonProps.js";
/** A link takes you somewhere, so unlike a `Button` it is never destructive. */
export type LinkButtonVariant = Exclude<ButtonVariant, "destructive">;
export type LinkButtonProps = useRender.ComponentProps<"a"> & Omit<ButtonAppearance, "variant"> & {
    /** @default "default", or "ghost" with `icon` */
    variant?: LinkButtonVariant;
} & ButtonIconProps;
/** A link that looks like a `Button`. Pass `render` to use a router's own link. */
export declare const LinkButton: React.ForwardRefExoticComponent<(Omit<React.ClassAttributes<HTMLAnchorElement> & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    render?: React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | import("@base-ui/react").ComponentRenderFn<import("@base-ui/react").HTMLProps, {}> | undefined;
} & Omit<ButtonAppearance, "variant"> & {
    /** @default "default", or "ghost" with `icon` */
    variant?: LinkButtonVariant;
} & {
    icon: true;
    label: string;
}, "ref"> | Omit<React.ClassAttributes<HTMLAnchorElement> & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    render?: React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | import("@base-ui/react").ComponentRenderFn<import("@base-ui/react").HTMLProps, {}> | undefined;
} & Omit<ButtonAppearance, "variant"> & {
    /** @default "default", or "ghost" with `icon` */
    variant?: LinkButtonVariant;
} & {
    icon?: false;
    label?: undefined;
}, "ref">) & React.RefAttributes<HTMLAnchorElement>>;
//# sourceMappingURL=LinkButton.d.ts.map