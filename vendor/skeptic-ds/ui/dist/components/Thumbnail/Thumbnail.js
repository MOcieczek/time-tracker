"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { withDefaults } from "../../utils/withDefaults.js";
import { Logo } from "./Logo.js";
import styles from "./Thumbnail.module.css";
/** With nothing inside and no `color`, it shows the Skeptic DS logo. */
const ThumbnailRoot = React.forwardRef(function ThumbnailRoot({ size = "lg", color, children, ...otherProps }, ref) {
    const defaultProps = {
        className: styles.Thumbnail,
        // A named tile is one image; an unnamed one leaves its image's own `alt`
        // or its fallback text to speak for itself.
        role: otherProps["aria-label"] || otherProps["aria-labelledby"] ? "img" : undefined,
        "data-slot": "thumbnail",
        "data-size": size,
        ...(color ? { "data-color": color } : {}),
    };
    return (_jsx(BaseAvatar.Root, { ref: ref, ...withDefaults(defaultProps, otherProps), children: children === undefined && !color ? _jsx(ThumbnailFallback, {}) : children }));
});
const ThumbnailImage = React.forwardRef(function ThumbnailImage(otherProps, ref) {
    const defaultProps = { className: styles.Image, "data-slot": "thumbnail-image" };
    return _jsx(BaseAvatar.Image, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
/** Shown when there is no image, or it doesn't load: initials, an icon, or the Skeptic DS logo if left empty. */
const ThumbnailFallback = React.forwardRef(function ThumbnailFallback({ children, ...otherProps }, ref) {
    const defaultProps = {
        className: styles.Fallback,
        "data-slot": "thumbnail-fallback",
        ...(children === undefined ? { "data-logo": "" } : {}),
    };
    return (_jsx(BaseAvatar.Fallback, { ref: ref, ...withDefaults(defaultProps, otherProps), children: children === undefined ? _jsx(Logo, {}) : children }));
});
export const Thumbnail = {
    Root: ThumbnailRoot,
    Image: ThumbnailImage,
    Fallback: ThumbnailFallback,
};
