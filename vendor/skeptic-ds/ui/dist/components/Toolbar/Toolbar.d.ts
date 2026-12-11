import * as React from "react";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import { type ButtonAppearance, type ButtonIconProps } from "../Button/buttonProps.js";
export type ToolbarProps = React.ComponentProps<typeof BaseToolbar.Root>;
export type ToolbarButtonProps = React.ComponentProps<typeof BaseToolbar.Button> & ButtonAppearance & ButtonIconProps;
/**
 * A floating pill of buttons. The whole toolbar is one tab stop and the arrow
 * keys move between its `Toolbar.Button`s — a plain `Button` inside would stay
 * outside that. Split groups with a vertical `Separator`. Where the toolbar
 * sits is up to the consumer, as with `Panel`.
 */
export declare const Toolbar: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ToolbarRootProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>> & {
    Button: React.ForwardRefExoticComponent<(Omit<Omit<import("@base-ui/react").ToolbarButtonProps, "ref"> & React.RefAttributes<HTMLButtonElement> & ButtonAppearance & {
        icon: true;
        label: string;
    }, "ref"> | Omit<Omit<import("@base-ui/react").ToolbarButtonProps, "ref"> & React.RefAttributes<HTMLButtonElement> & ButtonAppearance & {
        icon?: false;
        label?: undefined;
    }, "ref">) & React.RefAttributes<HTMLButtonElement>>;
};
//# sourceMappingURL=Toolbar.d.ts.map