"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./Avatar.module.css";
const AvatarRoot = React.forwardRef(function AvatarRoot({ size = "lg", color, ...otherProps }, ref) {
    const defaultProps = {
        className: styles.Avatar,
        // A named tile is one image; an unnamed one leaves its image's own `alt`
        // or its fallback text to speak for itself.
        role: otherProps["aria-label"] || otherProps["aria-labelledby"] ? "img" : undefined,
        "data-slot": "avatar",
        "data-size": size,
        ...(color ? { "data-color": color } : {}),
    };
    return _jsx(BaseAvatar.Root, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const AvatarImage = React.forwardRef(function AvatarImage(otherProps, ref) {
    const defaultProps = { className: styles.Image, "data-slot": "avatar-image" };
    return _jsx(BaseAvatar.Image, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const AvatarFallback = React.forwardRef(function AvatarFallback(otherProps, ref) {
    const defaultProps = { className: styles.Fallback, "data-slot": "avatar-fallback" };
    return _jsx(BaseAvatar.Fallback, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
export const Avatar = {
    Root: AvatarRoot,
    Image: AvatarImage,
    Fallback: AvatarFallback,
};
