import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type PanelProps = useRender.ComponentProps<"div">;
/**
 * A floating surface that stays open for as long as its parent renders it —
 * the same visual weight as `Drawer`'s `floating` variant (radius-xl,
 * shadow-md, no backdrop), but with none of Dialog's machinery: no
 * trigger, no open/close state, no portal, no focus trap, no Escape/outside-
 * click dismissal. For a canvas tool's own inspector/layers/component-picker
 * chrome, or any panel that should persist alongside the content it floats
 * over rather than appear and disappear like an overlay.
 */
export declare const Panel: React.ForwardRefExoticComponent<Omit<PanelProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Panel.d.ts.map