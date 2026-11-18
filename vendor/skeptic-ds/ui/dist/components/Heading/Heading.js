import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Heading.module.css";
const TAG_BY_LEVEL = {
    1: "h1",
    2: "h2",
    3: "h3",
    4: "h4",
    5: "h5",
    6: "h6",
};
export const Heading = React.forwardRef(function Heading({ render, level = 2, size, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef(null);
    const visualSize = size ?? level;
    const defaultProps = {
        className: styles.Heading,
        "data-slot": "heading",
        "data-size": visualSize,
    };
    return useRender({
        defaultTagName: TAG_BY_LEVEL[level],
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps(defaultProps, otherProps),
    });
});
