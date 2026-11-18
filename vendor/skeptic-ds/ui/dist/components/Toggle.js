import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
export const Toggle = React.forwardRef((props, ref) => _jsx(BaseToggle, { ref: ref, "data-slot": "toggle", ...props }));
Toggle.displayName = "Toggle";
