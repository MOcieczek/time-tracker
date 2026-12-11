"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { withDefaults } from "../../utils/withDefaults.js";
import { splitButtonProps } from "./buttonProps.js";
/** Does something on this page. To go somewhere else, use `LinkButton`. */
export const Button = React.forwardRef(function Button(props, ref) {
    const [appearance, rest] = splitButtonProps(props);
    return _jsx(BaseButton, { ref: ref, ...withDefaults(appearance, rest) });
});
