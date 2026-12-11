import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { BadgeColor } from "../Badge/Badge.js";
export type ThumbnailSize = "sm" | "md" | "lg" | "xl";
/** Same 8 colour names as `Badge`'s tag `color` — one shared vocabulary for
 * "colour for anything that isn't semantic" (COMPOSITION.md §13) — but a
 * separate, more saturated token family (`--sk-color-swatch-*`, not
 * `--sk-color-label-*`): a logo/icon tile is a bigger, identity-carrying
 * shape that should read as full colour, where a `Badge` tag stays a soft,
 * low-key typographic label. */
export type ThumbnailColor = BadgeColor;
export type ThumbnailRootProps = React.ComponentProps<typeof BaseAvatar.Root> & {
    /** @default "lg" */
    size?: ThumbnailSize;
    /**
     * Fill colour for a fallback (initials/icon) tile — never for a thumbnail
     * showing a real image (COMPOSITION.md §13). Two distinct, legitimate uses,
     * never mixed on the same tile:
     * (1) Entity identity — a company/other non-person entity with no inherent
     *     brand colour of its own: pick one of the 8 tag colours (not `gray`)
     *     pseudo-randomly per entity, kept stable (e.g. hashed from its
     *     name/id) rather than reassigned on every render. Never implies
     *     status here. (A *person's* identity tile is `Avatar`, not
     *     `Thumbnail` — see Avatar.meta.ts.)
     * (2) A status tile — a deliberate, fixed colour-to-state mapping (e.g.
     *     gray=Sent, yellow=In progress, green=Completed) paired with a
     *     matching icon — see COMPOSITION.md §13a for the convention and icon
     *     vocabulary.
     * Omit `color` for the neutral default.
     */
    color?: ThumbnailColor;
};
export type ThumbnailImageProps = React.ComponentProps<typeof BaseAvatar.Image>;
export type ThumbnailFallbackProps = React.ComponentProps<typeof BaseAvatar.Fallback>;
export declare const Thumbnail: {
    Root: React.ForwardRefExoticComponent<Omit<ThumbnailRootProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;
    Image: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AvatarImageProps, "ref"> & React.RefAttributes<HTMLImageElement>, "ref"> & React.RefAttributes<HTMLImageElement>>;
    Fallback: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AvatarFallbackProps, "ref"> & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
};
//# sourceMappingURL=Thumbnail.d.ts.map