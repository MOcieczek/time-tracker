import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Thumbnail.module.css";
const ThumbnailRoot = React.forwardRef(function ThumbnailRoot({ size = "lg", shape = "square", ...otherProps }, ref) {
    const defaultProps = {
        className: styles.Thumbnail,
        role: "img",
        "data-slot": "thumbnail",
        "data-size": size,
        "data-shape": shape,
    };
    return _jsx(BaseAvatar.Root, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ThumbnailImage = React.forwardRef(function ThumbnailImage(otherProps, ref) {
    const defaultProps = { className: styles.Image, "data-slot": "thumbnail-image" };
    return _jsx(BaseAvatar.Image, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
const ThumbnailFallback = React.forwardRef(function ThumbnailFallback(otherProps, ref) {
    const defaultProps = { className: styles.Fallback, "data-slot": "thumbnail-fallback" };
    return _jsx(BaseAvatar.Fallback, { ref: ref, ...mergeProps(defaultProps, otherProps) });
});
export const Thumbnail = {
    Root: ThumbnailRoot,
    Image: ThumbnailImage,
    Fallback: ThumbnailFallback,
};
