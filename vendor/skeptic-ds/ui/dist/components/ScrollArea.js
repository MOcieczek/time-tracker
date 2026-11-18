import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
const ScrollAreaRoot = React.forwardRef((props, ref) => _jsx(BaseScrollArea.Root, { ref: ref, "data-slot": "scroll-area", ...props }));
ScrollAreaRoot.displayName = "ScrollArea.Root";
const ScrollAreaViewport = React.forwardRef((props, ref) => (_jsx(BaseScrollArea.Viewport, { ref: ref, "data-slot": "scroll-area-viewport", ...props })));
ScrollAreaViewport.displayName = "ScrollArea.Viewport";
const ScrollAreaScrollbar = React.forwardRef((props, ref) => (_jsx(BaseScrollArea.Scrollbar, { ref: ref, "data-slot": "scroll-area-scrollbar", ...props })));
ScrollAreaScrollbar.displayName = "ScrollArea.Scrollbar";
const ScrollAreaThumb = React.forwardRef((props, ref) => _jsx(BaseScrollArea.Thumb, { ref: ref, "data-slot": "scroll-area-thumb", ...props }));
ScrollAreaThumb.displayName = "ScrollArea.Thumb";
export const ScrollArea = {
    Root: ScrollAreaRoot,
    Viewport: ScrollAreaViewport,
    Scrollbar: ScrollAreaScrollbar,
    Thumb: ScrollAreaThumb,
};
