import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type CardRadius = "xl" | "xxl";
export type CardOrientation = "vertical" | "horizontal";
export interface CardRootProps extends useRender.ComponentProps<"div"> {
    /**
     * `"xxl"` (default) for a card resting directly on the page canvas
     * (Dashboard's flat card grid, COMPOSITION.md §5); `"xl"` for a card
     * nested one level inside another surface (a floating Drawer's body,
     * §9) — one radius weight down, same recipe otherwise.
     * @default "xxl"
     */
    radius?: CardRadius;
    /**
     * `"vertical"` (default) stacks children top to bottom, with `Card.Media`
     * across the top. `"horizontal"` lays them out in a row, with
     * `Card.Media` down the card's left edge — size it with a fixed `width`.
     * @default "vertical"
     */
    orientation?: CardOrientation;
}
export type CardMediaProps = useRender.ComponentProps<"div">;
export type CardContentProps = useRender.ComponentProps<"div">;
export type CardTitleProps = useRender.ComponentProps<"h3">;
export type CardDescriptionProps = useRender.ComponentProps<"p">;
export type CardMetaProps = useRender.ComponentProps<"p">;
export declare const Card: {
    Root: React.ForwardRefExoticComponent<Omit<CardRootProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Media: React.ForwardRefExoticComponent<Omit<CardMediaProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Content: React.ForwardRefExoticComponent<Omit<useRender.ComponentProps<"div", {}, import("@base-ui/react").HTMLProps>, "ref"> & React.RefAttributes<HTMLElement>>;
    Title: React.ForwardRefExoticComponent<Omit<useRender.ComponentProps<"h3", {}, import("@base-ui/react").HTMLProps>, "ref"> & React.RefAttributes<HTMLElement>>;
    Description: React.ForwardRefExoticComponent<Omit<useRender.ComponentProps<"p", {}, import("@base-ui/react").HTMLProps>, "ref"> & React.RefAttributes<HTMLElement>>;
    Meta: React.ForwardRefExoticComponent<Omit<useRender.ComponentProps<"p", {}, import("@base-ui/react").HTMLProps>, "ref"> & React.RefAttributes<HTMLElement>>;
};
//# sourceMappingURL=Card.d.ts.map