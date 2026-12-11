"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { withDefaults } from "../../utils/withDefaults.js";
import styles from "./Tabs.module.css";
function TabsRoot(props) {
    return _jsx(BaseTabs.Root, { "data-slot": "tabs", ...props });
}
const TabsList = React.forwardRef(function TabsList({ fullWidth, ...otherProps }, ref) {
    const defaultProps = {
        className: styles.List,
        "data-slot": "tabs-list",
        "data-full-width": fullWidth ? "" : undefined,
    };
    return _jsx(BaseTabs.List, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const TabsTab = React.forwardRef(function TabsTab(otherProps, ref) {
    const defaultProps = { className: styles.Tab, "data-slot": "tabs-tab" };
    return _jsx(BaseTabs.Tab, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
const TabsPanel = React.forwardRef(function TabsPanel(otherProps, ref) {
    const defaultProps = { className: styles.Panel, "data-slot": "tabs-panel" };
    return _jsx(BaseTabs.Panel, { ref: ref, ...withDefaults(defaultProps, otherProps) });
});
export const Tabs = {
    Root: TabsRoot,
    List: TabsList,
    Tab: TabsTab,
    Panel: TabsPanel,
};
