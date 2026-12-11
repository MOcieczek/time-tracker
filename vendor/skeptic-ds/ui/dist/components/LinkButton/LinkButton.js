"use client";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { splitButtonProps, } from "../Button/buttonProps.js";
/** A link that looks like a `Button`. Pass `render` to use a router's own link. */
export const LinkButton = React.forwardRef(function LinkButton({ render, ...props }, forwardedRef) {
    const [appearance, rest] = splitButtonProps(props);
    return useRender({
        defaultTagName: "a",
        render,
        ref: forwardedRef,
        props: mergeProps(appearance, rest),
    });
});
