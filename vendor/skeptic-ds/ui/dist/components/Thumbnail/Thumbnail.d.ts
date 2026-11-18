import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
export type ThumbnailSize = "sm" | "md" | "lg" | "xl";
export type ThumbnailShape = "square" | "circle";
export type ThumbnailRootProps = React.ComponentProps<typeof BaseAvatar.Root> & {
    /** @default "lg" */
    size?: ThumbnailSize;
    /** @default "square" */
    shape?: ThumbnailShape;
};
export type ThumbnailImageProps = React.ComponentProps<typeof BaseAvatar.Image>;
export type ThumbnailFallbackProps = React.ComponentProps<typeof BaseAvatar.Fallback>;
export declare const Thumbnail: {
    Root: React.ForwardRefExoticComponent<Omit<ThumbnailRootProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;
    Image: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AvatarImageProps, "ref"> & React.RefAttributes<HTMLImageElement>, "ref"> & React.RefAttributes<HTMLImageElement>>;
    Fallback: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").AvatarFallbackProps, "ref"> & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
};
//# sourceMappingURL=Thumbnail.d.ts.map