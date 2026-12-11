import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { BadgeColor } from "../Badge/Badge.js";
export type AvatarSize = "sm" | "md" | "lg" | "xl";
/** Same 8 colour names as `Badge`'s tag `color` and `Thumbnail`'s `color` —
 * one shared vocabulary for "colour for anything that isn't semantic"
 * (COMPOSITION.md §13) — but the same separate, more saturated token family
 * (`--sk-color-swatch-*`, not `--sk-color-label-*`) `Thumbnail` uses: a
 * person's avatar is an identity-carrying shape that should read as full
 * colour, where a `Badge` tag stays a soft, low-key typographic label. */
export type AvatarColor = BadgeColor;
export type AvatarRootProps = React.ComponentProps<typeof BaseAvatar.Root> & {
    /** @default "lg" */
    size?: AvatarSize;
    /**
     * Fill colour for a fallback (initials) tile — never for an avatar showing
     * a real photo (COMPOSITION.md §13). Pick one of the 8 tag colours (not
     * `gray`) pseudo-randomly per person — hashed from their name/id and kept
     * stable, rather than reassigned on every render. Omit for the neutral
     * default.
     */
    color?: AvatarColor;
};
export type AvatarImageProps = React.ComponentProps<typeof BaseAvatar.Image>;
export type AvatarFallbackProps = React.ComponentProps<typeof BaseAvatar.Fallback>;
export declare const Avatar: {
    Root: React.ForwardRefExoticComponent<Omit<AvatarRootProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;
    Image: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AvatarImageProps, "ref"> & React.RefAttributes<HTMLImageElement>, "ref"> & React.RefAttributes<HTMLImageElement>>;
    Fallback: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AvatarFallbackProps, "ref"> & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
};
//# sourceMappingURL=Avatar.d.ts.map