import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
export const Badge = React.forwardRef(({ variant = "default", color = "gray", ...props }, ref) => {
    return (_jsx("span", { ref: ref, "data-slot": "badge", "data-variant": variant, "data-color": color, ...props }));
});
Badge.displayName = "Badge";
