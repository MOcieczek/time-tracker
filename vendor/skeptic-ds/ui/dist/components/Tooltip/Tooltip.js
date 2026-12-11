"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { withDefaults } from "../../utils/withDefaults.js";
import { useTheme } from "../Theme/Theme.js";
import styles from "./Tooltip.module.css";
const TooltipRoot = (props) => _jsx(BaseTooltip.Root, { ...props });
TooltipRoot.displayName = "Tooltip.Root";
const TooltipTrigger = React.forwardRef((props, ref) => _jsx(BaseTooltip.Trigger, { ref: ref, "data-slot": "tooltip-trigger", ...props }));
TooltipTrigger.displayName = "Tooltip.Trigger";
const TooltipPortal = React.forwardRef((props, ref) => _jsx(BaseTooltip.Portal, { ref: ref, "data-theme": useTheme(), ...props }));
TooltipPortal.displayName = "Tooltip.Portal";
const TooltipPositioner = React.forwardRef((props, ref) => {
    const defaultProps = { className: styles.Positioner, "data-slot": "tooltip-positioner" };
    return _jsx(BaseTooltip.Positioner, { ref: ref, ...withDefaults(defaultProps, props) });
});
TooltipPositioner.displayName = "Tooltip.Positioner";
const TooltipPopup = React.forwardRef((props, ref) => {
    const defaultProps = { className: styles.Popup, "data-slot": "tooltip-popup" };
    return _jsx(BaseTooltip.Popup, { ref: ref, ...withDefaults(defaultProps, props) });
});
TooltipPopup.displayName = "Tooltip.Popup";
/** The main line, for a tooltip that says more than one thing. */
const TooltipTitle = React.forwardRef(({ render, ...props }, ref) => useRender({
    defaultTagName: "div",
    render,
    ref,
    props: mergeProps({ className: styles.Title, "data-slot": "tooltip-title" }, props),
}));
TooltipTitle.displayName = "Tooltip.Title";
/** Softer text below the title. Use one for each line of a list. */
const TooltipDescription = React.forwardRef(({ render, ...props }, ref) => useRender({
    defaultTagName: "div",
    render,
    ref,
    props: mergeProps({ className: styles.Description, "data-slot": "tooltip-description" }, props),
}));
TooltipDescription.displayName = "Tooltip.Description";
/** A short fact in a pill, after the title's text: a count, a change from one value to another. */
const TooltipDetail = React.forwardRef(({ render, ...props }, ref) => useRender({
    defaultTagName: "span",
    render,
    ref,
    props: mergeProps({ className: styles.Detail, "data-slot": "tooltip-detail" }, props),
}));
TooltipDetail.displayName = "Tooltip.Detail";
export const Tooltip = {
    Root: TooltipRoot,
    Trigger: TooltipTrigger,
    Portal: TooltipPortal,
    Positioner: TooltipPositioner,
    Popup: TooltipPopup,
    Title: TooltipTitle,
    Description: TooltipDescription,
    Detail: TooltipDetail,
};
