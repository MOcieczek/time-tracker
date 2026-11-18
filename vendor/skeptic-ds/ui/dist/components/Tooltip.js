import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
const TooltipRoot = (props) => _jsx(BaseTooltip.Root, { ...props });
TooltipRoot.displayName = "Tooltip.Root";
const TooltipTrigger = React.forwardRef((props, ref) => _jsx(BaseTooltip.Trigger, { ref: ref, "data-slot": "tooltip-trigger", ...props }));
TooltipTrigger.displayName = "Tooltip.Trigger";
const TooltipPortal = React.forwardRef((props, ref) => _jsx(BaseTooltip.Portal, { ref: ref, ...props }));
TooltipPortal.displayName = "Tooltip.Portal";
const TooltipPositioner = React.forwardRef((props, ref) => (_jsx(BaseTooltip.Positioner, { ref: ref, "data-slot": "tooltip-positioner", ...props })));
TooltipPositioner.displayName = "Tooltip.Positioner";
const TooltipPopup = React.forwardRef((props, ref) => _jsx(BaseTooltip.Popup, { ref: ref, "data-slot": "tooltip-popup", ...props }));
TooltipPopup.displayName = "Tooltip.Popup";
export const Tooltip = {
    Root: TooltipRoot,
    Trigger: TooltipTrigger,
    Portal: TooltipPortal,
    Positioner: TooltipPositioner,
    Popup: TooltipPopup,
};
