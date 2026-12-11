"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./Progress.module.css";
/** Ring diameter in px — mirrors `--sk-space-8/9/10/(10+6)` (24/32/40/56),
 * same as `.Ring`'s CSS sizing. SVG geometry (the circle's `r`, `viewBox`)
 * needs real numbers, same reasoning as Button.module.css's per-size px. */
const RING_PX = { sm: 24, md: 32, lg: 40, xl: 56 };
/** Ring stroke thickness in px — mirrors `--sk-space-1/2/2/3` (2/4/4/6). */
const RING_STROKE_PX = { sm: 2, md: 4, lg: 4, xl: 6 };
function toPercent(value, min, max) {
    if (value == null || !Number.isFinite(value))
        return null;
    const raw = max === min ? 0 : ((value - min) / (max - min)) * 100;
    return Math.min(100, Math.max(0, Number.isNaN(raw) ? 0 : raw));
}
const ProgressRoot = React.forwardRef(function ProgressRoot({ variant = "linear", size = "md", value, min = 0, max = 100, children, ...otherProps }, ref) {
    const defaultProps = {
        className: styles.Progress,
        "data-slot": "progress",
        "data-variant": variant,
        "data-size": size,
    };
    if (variant === "circular") {
        const pct = toPercent(value, min, max);
        const box = RING_PX[size];
        const stroke = RING_STROKE_PX[size];
        const radius = (box - stroke) / 2;
        const circumference = 2 * Math.PI * radius;
        const dashOffset = circumference * (1 - (pct ?? 25) / 100);
        return (_jsx(BaseProgress.Root, { ref: ref, value: value, min: min, max: max, ...withDefaults(defaultProps, otherProps), children: _jsxs("div", { className: styles.Ring, "data-slot": "progress-ring", children: [_jsxs("svg", { className: styles.RingSvg, width: "100%", height: "100%", viewBox: `0 0 ${box} ${box}`, "aria-hidden": "true", children: [_jsx("circle", { className: styles.RingTrack, cx: box / 2, cy: box / 2, r: radius, strokeWidth: stroke }), _jsx("circle", { className: styles.RingIndicator, cx: box / 2, cy: box / 2, r: radius, strokeWidth: stroke, strokeLinecap: "round", strokeDasharray: circumference, strokeDashoffset: dashOffset, transform: `rotate(-90 ${box / 2} ${box / 2})` })] }), _jsx("div", { className: styles.Center, "data-slot": "progress-center", children: children ??
                            (size === "xl" ? (_jsx(BaseProgress.Value, { className: styles.Value, "data-slot": "progress-value" })) : null) })] }) }));
    }
    return (_jsx(BaseProgress.Root, { ref: ref, value: value, min: min, max: max, ...withDefaults(defaultProps, otherProps), children: children }));
});
const ProgressTrack = React.forwardRef(function ProgressTrack(otherProps, ref) {
    const defaultProps = { className: styles.Track, "data-slot": "progress-track" };
    return _jsx(BaseProgress.Track, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ProgressIndicator = React.forwardRef(function ProgressIndicator(otherProps, ref) {
    const defaultProps = { className: styles.Indicator, "data-slot": "progress-indicator" };
    return _jsx(BaseProgress.Indicator, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ProgressLabel = React.forwardRef(function ProgressLabel(otherProps, ref) {
    const defaultProps = { className: styles.Label, "data-slot": "progress-label" };
    return _jsx(BaseProgress.Label, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const ProgressValue = React.forwardRef(function ProgressValue(otherProps, ref) {
    const defaultProps = { className: styles.Value, "data-slot": "progress-value" };
    return _jsx(BaseProgress.Value, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
export const Progress = {
    Root: ProgressRoot,
    Track: ProgressTrack,
    Indicator: ProgressIndicator,
    Label: ProgressLabel,
    Value: ProgressValue,
};
