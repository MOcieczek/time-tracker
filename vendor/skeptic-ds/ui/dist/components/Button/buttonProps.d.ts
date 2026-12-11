export type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md";
/** The look shared by `Button`, `LinkButton` and `Toolbar.Button`. */
export interface ButtonAppearance {
    /** @default "default", or "ghost" with `icon` */
    variant?: ButtonVariant;
    /** @default "md" */
    size?: ButtonSize;
}
/** `icon` makes a square, icon-only button, which must then have a `label`. */
export type ButtonIconProps = {
    icon: true;
    /** Accessible name, required because there is no visible text. */
    label: string;
} | {
    icon?: false;
    label?: undefined;
};
/** Splits the shared look off a button's props, as the attributes that apply it. */
export declare function splitButtonProps<Props extends ButtonAppearance & {
    icon?: boolean;
    label?: string;
}>({ icon, label, variant, size, ...rest }: Props): readonly [{
    "data-icon"?: string | undefined;
    "aria-label"?: string | undefined;
    className: string;
    "data-slot": string;
    "data-variant": ButtonVariant;
    "data-size": ButtonSize;
}, Omit<Props, "label" | "icon" | "variant" | "size">];
//# sourceMappingURL=buttonProps.d.ts.map