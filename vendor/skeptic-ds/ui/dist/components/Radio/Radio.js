import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import styles from "./Radio.module.css";
export const Radio = React.forwardRef(function Radio({ className, ...otherProps }, ref) {
    const mergedClassName = typeof className === "string" ? `${styles.Radio} ${className}` : className ?? styles.Radio;
    return (_jsx(BaseRadio.Root, { ref: ref, "data-slot": "radio", className: mergedClassName, ...otherProps, children: _jsx(BaseRadio.Indicator, { className: styles.Indicator, "data-slot": "radio-indicator" }) }));
});
