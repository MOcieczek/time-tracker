import * as React from "react";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
export interface ToggleGroupItem {
    /** The value Base UI reports for this item as the group's value, an array of one. */
    value: string;
    /** Visible content — text, or an `Icon` for an icon-only item. */
    label: React.ReactNode;
    /** Required when `label` isn't itself readable text (e.g. an icon-only item). */
    "aria-label"?: string;
    disabled?: boolean;
}
type ToggleGroupBaseProps = Omit<React.ComponentProps<typeof BaseToggleGroup>, "children" | "multiple">;
export interface ToggleGroupProps extends ToggleGroupBaseProps {
    /**
     * The buttons to render, in order — add or remove entries for as many as
     * the choice needs. A toggle is always a group of at least 2 buttons;
     * there's no such thing as a single-button toggle.
     */
    items?: ToggleGroupItem[];
    /** Compose `Toggle` items by hand instead of `items`, for a child `items` can't express. */
    children?: React.ReactNode;
}
/**
 * A row of `Toggle` buttons of which one can be on at a time (COMPOSITION.md) — never a single button. Pass `items` for the
 * common case (its length is the number of buttons); pass `children`
 * directly to compose `Toggle`s by hand instead.
 */
export declare const ToggleGroup: React.ForwardRefExoticComponent<Omit<ToggleGroupProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
export {};
//# sourceMappingURL=ToggleGroup.d.ts.map