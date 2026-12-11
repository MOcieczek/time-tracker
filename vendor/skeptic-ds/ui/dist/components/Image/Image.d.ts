import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type ImageFit = "cover" | "contain";
export type ImageRadius = "none" | "md" | "lg" | "xl" | "xxl" | "full";
type ImageSource = {
    /** The image to show. Omit it (or let it fail to load) for the empty state. */
    src: string;
    /**
     * Required whenever `src` is set — a content image's `alt` is never
     * optional. Pass `alt=""` explicitly for a genuinely decorative image.
     */
    alt: string;
} | {
    src?: undefined;
    alt?: undefined;
};
export type ImageProps = useRender.ComponentProps<"div"> & ImageSource & {
    /** How the image fills the box when `src` is set. @default "cover" */
    fit?: ImageFit;
    /** @default "xl" */
    radius?: ImageRadius;
    /** Accessible name of the empty state. @default "No image" */
    emptyLabel?: string;
};
/**
 * A content-image slot that fills its parent (no fixed size of its own).
 * With a `src` it shows that image, per `fit`; with no `src`, or once the
 * image fails to load, it shows the empty state — a muted icon centered on a
 * light grey box, sized in percent so it scales continuously with the box
 * rather than snapping between `Icon`'s fixed steps.
 */
export declare const Image: React.ForwardRefExoticComponent<(Omit<React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & {
    render?: React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | import("@base-ui/react").ComponentRenderFn<import("@base-ui/react").HTMLProps, {}> | undefined;
} & {
    /** The image to show. Omit it (or let it fail to load) for the empty state. */
    src: string;
    /**
     * Required whenever `src` is set — a content image's `alt` is never
     * optional. Pass `alt=""` explicitly for a genuinely decorative image.
     */
    alt: string;
} & {
    /** How the image fills the box when `src` is set. @default "cover" */
    fit?: ImageFit;
    /** @default "xl" */
    radius?: ImageRadius;
    /** Accessible name of the empty state. @default "No image" */
    emptyLabel?: string;
}, "ref"> | Omit<React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & {
    render?: React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | import("@base-ui/react").ComponentRenderFn<import("@base-ui/react").HTMLProps, {}> | undefined;
} & {
    src?: undefined;
    alt?: undefined;
} & {
    /** How the image fills the box when `src` is set. @default "cover" */
    fit?: ImageFit;
    /** @default "xl" */
    radius?: ImageRadius;
    /** Accessible name of the empty state. @default "No image" */
    emptyLabel?: string;
}, "ref">) & React.RefAttributes<HTMLDivElement>>;
export {};
//# sourceMappingURL=Image.d.ts.map