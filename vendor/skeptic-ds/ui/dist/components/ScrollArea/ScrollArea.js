"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./ScrollArea.module.css";
const ScrollAreaRoot = React.forwardRef((props, ref) => {
    const defaultProps = { className: styles.Root, "data-slot": "scroll-area" };
    return _jsx(BaseScrollArea.Root, { ref: ref, ...withDefaults(defaultProps, props) });
});
ScrollAreaRoot.displayName = "ScrollArea.Root";
const ScrollAreaViewport = React.forwardRef((props, ref) => {
    const defaultProps = { className: styles.Viewport, "data-slot": "scroll-area-viewport" };
    return _jsx(BaseScrollArea.Viewport, { ref: ref, ...withDefaults(defaultProps, props) });
});
ScrollAreaViewport.displayName = "ScrollArea.Viewport";
const ScrollAreaScrollbar = React.forwardRef((props, ref) => {
    const defaultProps = { className: styles.Scrollbar, "data-slot": "scroll-area-scrollbar" };
    return _jsx(BaseScrollArea.Scrollbar, { ref: ref, ...withDefaults(defaultProps, props) });
});
ScrollAreaScrollbar.displayName = "ScrollArea.Scrollbar";
const ScrollAreaThumb = React.forwardRef((props, ref) => {
    const defaultProps = { className: styles.Thumb, "data-slot": "scroll-area-thumb" };
    return _jsx(BaseScrollArea.Thumb, { ref: ref, ...withDefaults(defaultProps, props) });
});
ScrollAreaThumb.displayName = "ScrollArea.Thumb";
export const ScrollArea = {
    Root: ScrollAreaRoot,
    Viewport: ScrollAreaViewport,
    Scrollbar: ScrollAreaScrollbar,
    Thumb: ScrollAreaThumb,
};
