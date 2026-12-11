"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { MediaImage } from "iconoir-react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Image.module.css";
/**
 * A content-image slot that fills its parent (no fixed size of its own).
 * With a `src` it shows that image, per `fit`; with no `src`, or once the
 * image fails to load, it shows the empty state — a muted icon centered on a
 * light grey box, sized in percent so it scales continuously with the box
 * rather than snapping between `Icon`'s fixed steps.
 */
export const Image = React.forwardRef(function Image({ render, src, alt, fit = "cover", radius = "xl", emptyLabel = "No image", ...otherProps }, forwardedRef) {
    // Remember which src failed, so a new src gets a fresh attempt.
    const [failedSrc, setFailedSrc] = React.useState(null);
    const showImage = src !== undefined && src !== "" && failedSrc !== src;
    const defaultProps = showImage
        ? {
            className: styles.Root,
            "data-slot": "image",
            "data-radius": radius,
            "data-fit": fit,
            children: (_jsx("img", { className: styles.Image, "data-slot": "image-img", src: src, alt: alt, onError: () => setFailedSrc(src) })),
        }
        : {
            className: styles.Root,
            "data-slot": "image",
            "data-radius": radius,
            "data-empty": "",
            role: "img",
            "aria-label": emptyLabel,
            children: _jsx(MediaImage, { className: styles.Icon, width: "40%", height: "40%" }),
        };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
