import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
export type ComboboxRootProps<Value> = Omit<BaseCombobox.Root.Props<Value, false>, "multiple" | "inline" | "grid">;
export type ComboboxPortalProps = React.ComponentProps<typeof BaseCombobox.Portal>;
export type ComboboxPositionerProps = React.ComponentProps<typeof BaseCombobox.Positioner>;
export type ComboboxPopupProps = React.ComponentProps<typeof BaseCombobox.Popup>;
export type ComboboxEmptyProps = React.ComponentProps<typeof BaseCombobox.Empty>;
export type ComboboxListProps = React.ComponentProps<typeof BaseCombobox.List>;
export type ComboboxItemProps = React.ComponentProps<typeof BaseCombobox.Item>;
export type ComboboxGroupProps = React.ComponentProps<typeof BaseCombobox.Group>;
export type ComboboxGroupLabelProps = React.ComponentProps<typeof BaseCombobox.GroupLabel>;
export type ComboboxCollectionProps = React.ComponentProps<typeof BaseCombobox.Collection>;
declare function ComboboxRoot<Value>(props: ComboboxRootProps<Value>): React.JSX.Element;
declare namespace ComboboxRoot {
    var displayName: string;
}
export interface ComboboxInputProps extends React.ComponentProps<typeof BaseCombobox.Input> {
    /** Accessible name of the button that clears the choice. @default "Clear" */
    clearLabel?: string;
    /** Accessible name of the button that opens the list. @default "Show options" */
    openLabel?: string;
}
declare function ComboboxPortal(props: ComboboxPortalProps): React.JSX.Element;
declare namespace ComboboxPortal {
    var displayName: string;
}
/**
 * A select people can type in to filter. For a short list that everyone can
 * scan, use `Select`. Picks one value; there is no multiple choice yet.
 */
export declare const Combobox: {
    Root: typeof ComboboxRoot;
    Input: React.ForwardRefExoticComponent<Omit<ComboboxInputProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
    Portal: typeof ComboboxPortal;
    Positioner: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AutocompletePositionerProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AutocompletePopupProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Empty: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AutocompleteEmptyProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    List: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AutocompleteListProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Item: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ComboboxItemProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Group: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AutocompleteGroupProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    GroupLabel: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AutocompleteGroupLabelProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    /** Renders a group's filtered items. */
    Collection: typeof BaseCombobox.Collection;
};
export {};
//# sourceMappingURL=Combobox.d.ts.map