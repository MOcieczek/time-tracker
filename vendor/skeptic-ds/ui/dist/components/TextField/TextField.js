import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { InfoCircle, Xmark } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Button } from "../Button/Button.js";
import { Tooltip } from "../Tooltip.js";
import styles from "./TextField.module.css";
export const TextField = React.forwardRef(function TextField({ render, label, optional = false, infoText, helperText, error = false, errorMessage, icon, onClear, id, disabled, className, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const defaultProps = {
        className: styles.Control,
        "data-slot": "text-field-input",
        id: inputId,
        disabled,
        "aria-invalid": error || undefined,
    };
    return (_jsxs("div", { className: styles.Root, "data-slot": "text-field", children: [label ? (_jsxs("div", { className: styles.LabelRow, children: [_jsxs("label", { htmlFor: inputId, className: styles.LabelText, children: [label, infoText ? (_jsxs(Tooltip.Root, { children: [_jsx(Tooltip.Trigger, { className: styles.InfoTrigger, type: "button", children: _jsx(Icon, { size: "sm", label: "More info", children: _jsx(InfoCircle, {}) }) }), _jsx(Tooltip.Portal, { children: _jsx(Tooltip.Positioner, { sideOffset: 4, children: _jsx(Tooltip.Popup, { children: infoText }) }) })] })) : null] }), optional ? _jsx("span", { className: styles.Optional, children: "Optional" }) : null] })) : null, _jsxs("div", { className: [styles.Box, className].filter(Boolean).join(" "), "data-error": error ? "" : undefined, "data-disabled": disabled ? "" : undefined, children: [icon ? (_jsx(Icon, { size: "md", className: styles.LeadingIcon, children: icon })) : null, useRender({
                        defaultTagName: "input",
                        render,
                        ref: [forwardedRef, internalRef],
                        props: mergeProps(defaultProps, otherProps),
                    }), onClear && !disabled ? (_jsx(Button, { icon: true, label: "Clear", variant: "ghost", size: "sm", className: styles.ClearButton, onClick: onClear, children: _jsx(Xmark, {}) })) : null] }), error && errorMessage ? (_jsx("p", { className: styles.ErrorMessage, children: errorMessage })) : helperText ? (_jsx("p", { className: styles.HelperText, children: helperText })) : null] }));
});
