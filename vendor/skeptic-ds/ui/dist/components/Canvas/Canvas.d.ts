import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type CanvasAlign = "start" | "center";
/**
 * Which edges sit flush against the real screen edge (no gap, square
 * corner) vs. float free with a visible gap (rounded corner). The top is
 * never flush against the actual screen edge — a `TopBar` with no
 * background of its own always occupies that boundary instead — so the top
 * stays rounded in every state.
 * @default "bottom"
 */
export type CanvasAttach = "bottom" | "none";
/** How wide the content column gets: 640px, 1120px, or the whole canvas. */
export type CanvasWidth = "default" | "wide" | "full";
export interface CanvasProps extends useRender.ComponentProps<"div"> {
    /** `default` for reading, forms and lists; `wide` for tables and grids; `full` for boards and maps. @default "default" */
    width?: CanvasWidth;
    /** Horizontal alignment of the content column. @default "center" */
    align?: CanvasAlign;
    /** Which edges sit flush/square vs. inset/rounded. @default "bottom" */
    attach?: CanvasAttach;
}
/**
 * The white surface a page's content sits on (COMPOSITION.md §1) — inset
 * from the page's own `--sk-color-bg-subtle` background. Only a free corner
 * (a visible gap before the real edge) is rounded; a corner flush against
 * the real edge is square. Exactly two states: by default (`attach="bottom"`)
 * it sits flush under a `TopBar` at the top (rounded — the TopBar, not the
 * canvas, occupies the real top edge) and flush at the bottom too (square —
 * nothing below it but the real screen edge), so only the top corners are
 * ever rounded. `attach="none"` insets every edge instead for a floating
 * card in the middle of the page, all four corners rounded. Scrolls its own
 * content, in a column whose width `width` sets.
 */
export declare const Canvas: React.ForwardRefExoticComponent<Omit<CanvasProps, "ref"> & React.RefAttributes<HTMLElement>>;
//# sourceMappingURL=Canvas.d.ts.map