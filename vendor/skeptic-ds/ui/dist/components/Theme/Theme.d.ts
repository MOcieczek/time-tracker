import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type ThemeMode = "light" | "dark";
/** The mode set by the nearest `Theme`, or `undefined` when the page decides. */
export declare function useTheme(): ThemeMode | undefined;
export interface ThemeProps extends useRender.ComponentProps<"div"> {
    /** The mode for everything inside. */
    mode: ThemeMode;
}
/**
 * Sets light or dark for one part of a page. Menus, dialogs and other overlays
 * opened from inside it follow, although they render elsewhere in the document.
 * For a whole page, put `data-theme` on `<html>` instead.
 */
export declare const Theme: React.ForwardRefExoticComponent<Omit<ThemeProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Theme.d.ts.map