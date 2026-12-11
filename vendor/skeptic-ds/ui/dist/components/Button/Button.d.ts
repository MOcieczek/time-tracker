import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { type ButtonAppearance, type ButtonIconProps } from "./buttonProps.js";
export type { ButtonSize, ButtonVariant } from "./buttonProps.js";
export type ButtonProps = React.ComponentPropsWithoutRef<typeof BaseButton> & React.RefAttributes<HTMLButtonElement> & ButtonAppearance & ButtonIconProps;
/** Does something on this page. To go somewhere else, use `LinkButton`. */
export declare const Button: React.ForwardRefExoticComponent<(Omit<Omit<Omit<import("@base-ui/react").ButtonProps, "ref"> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLButtonElement> & ButtonAppearance & {
    icon: true;
    label: string;
}, "ref"> | Omit<Omit<Omit<import("@base-ui/react").ButtonProps, "ref"> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLButtonElement> & ButtonAppearance & {
    icon?: false;
    label?: undefined;
}, "ref">) & React.RefAttributes<HTMLButtonElement>>;
//# sourceMappingURL=Button.d.ts.map