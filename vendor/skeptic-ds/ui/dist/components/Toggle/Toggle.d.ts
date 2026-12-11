import * as React from "react";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
export type ToggleProps = React.ComponentProps<typeof BaseToggle>;
/**
 * A single pressed/unpressed button. Always used as an item inside a
 * `ToggleGroup` — a toggle is never offered on its own, it's always one of
 * at least two mutually-relevant choices. Reach for `ToggleGroup`'s `items`
 * prop first; compose `Toggle` by hand only for a child `ToggleGroup.items`
 * can't express (e.g. a rich, non-text item).
 */
export declare const Toggle: React.ForwardRefExoticComponent<Omit<BaseToggle.Props<string> & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
//# sourceMappingURL=Toggle.d.ts.map