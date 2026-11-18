import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
export type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";
type ButtonCommonProps = Omit<React.ComponentProps<typeof BaseButton>, "render"> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    render?: React.ComponentProps<typeof BaseButton>["render"];
};
export type ButtonProps = 
/** Icon-only button — `label` is required for an accessible name, since the icon alone conveys nothing to assistive tech. */
(ButtonCommonProps & {
    icon: true;
    label: string;
}) | (ButtonCommonProps & {
    icon?: false;
});
export declare const Button: React.ForwardRefExoticComponent<(Omit<Omit<Omit<import("@base-ui/react").ButtonProps, "ref"> & React.RefAttributes<HTMLElement>, "render"> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    render?: React.ComponentProps<typeof BaseButton>["render"];
} & {
    icon: true;
    label: string;
}, "ref"> | Omit<Omit<Omit<import("@base-ui/react").ButtonProps, "ref"> & React.RefAttributes<HTMLElement>, "render"> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    render?: React.ComponentProps<typeof BaseButton>["render"];
} & {
    icon?: false;
}, "ref">) & React.RefAttributes<HTMLButtonElement>>;
export {};
//# sourceMappingURL=Button.d.ts.map