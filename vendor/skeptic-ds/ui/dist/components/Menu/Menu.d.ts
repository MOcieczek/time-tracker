import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
export type MenuRootProps = React.ComponentProps<typeof BaseMenu.Root>;
export type MenuTriggerProps = React.ComponentProps<typeof BaseMenu.Trigger>;
export type MenuPortalProps = React.ComponentProps<typeof BaseMenu.Portal>;
export type MenuPositionerProps = React.ComponentProps<typeof BaseMenu.Positioner>;
export type MenuPopupProps = React.ComponentProps<typeof BaseMenu.Popup>;
export type MenuItemProps = React.ComponentProps<typeof BaseMenu.Item>;
export type MenuSeparatorProps = React.ComponentProps<typeof BaseMenu.Separator>;
export type MenuRadioGroupProps = React.ComponentProps<typeof BaseMenu.RadioGroup>;
export type MenuRadioItemProps = React.ComponentProps<typeof BaseMenu.RadioItem>;
export type MenuRadioItemIndicatorProps = React.ComponentProps<typeof BaseMenu.RadioItemIndicator>;
export type MenuCheckboxItemProps = React.ComponentProps<typeof BaseMenu.CheckboxItem>;
export type MenuCheckboxItemIndicatorProps = React.ComponentProps<typeof BaseMenu.CheckboxItemIndicator>;
declare function MenuRoot(props: MenuRootProps): React.JSX.Element;
declare namespace MenuRoot {
    var displayName: string;
}
declare function MenuPortal(props: MenuPortalProps): React.JSX.Element;
declare namespace MenuPortal {
    var displayName: string;
}
/**
 * A small dropdown of actions, a single-select list (e.g. an account/
 * workspace switcher, `RadioGroup` + `RadioItem`) or a multi-select list
 * (`CheckboxItem`), anchored to its trigger — COMPOSITION.md §2. For a
 * standalone form control that picks one value from a list, use `Select`
 * instead; `Menu` is for a trigger-opened list of actions or a switcher.
 */
export declare const Menu: {
    Root: typeof MenuRoot;
    Trigger: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuTriggerProps<unknown> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: typeof MenuPortal;
    Positioner: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").MenuPositionerProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ContextMenuPopupProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Item: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ContextMenuItemProps, "ref"> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
    Separator: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").SeparatorProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    RadioGroup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ContextMenuRadioGroupProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    RadioItem: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ContextMenuRadioItemProps, "ref"> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
    RadioItemIndicator: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ContextMenuRadioItemIndicatorProps, "ref"> & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
    CheckboxItem: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ContextMenuCheckboxItemProps, "ref"> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
    CheckboxItemIndicator: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ContextMenuCheckboxItemIndicatorProps, "ref"> & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
};
export {};
//# sourceMappingURL=Menu.d.ts.map