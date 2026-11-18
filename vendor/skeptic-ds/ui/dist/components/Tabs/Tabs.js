import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import styles from "./Tabs.module.css";
function TabsRoot(props) {
    return _jsx(BaseTabs.Root, { "data-slot": "tabs", ...props });
}
const TabsList = React.forwardRef(function TabsList({ className, ...otherProps }, ref) {
    return (_jsx(BaseTabs.List, { ref: ref, className: [styles.List, className].filter(Boolean).join(" "), "data-slot": "tabs-list", ...otherProps }));
});
const TabsTab = React.forwardRef(function TabsTab({ className, ...otherProps }, ref) {
    return (_jsx(BaseTabs.Tab, { ref: ref, className: [styles.Tab, className].filter(Boolean).join(" "), "data-slot": "tabs-tab", ...otherProps }));
});
const TabsPanel = React.forwardRef(function TabsPanel({ className, ...otherProps }, ref) {
    return (_jsx(BaseTabs.Panel, { ref: ref, className: [styles.Panel, className].filter(Boolean).join(" "), "data-slot": "tabs-panel", ...otherProps }));
});
export const Tabs = {
    Root: TabsRoot,
    List: TabsList,
    Tab: TabsTab,
    Panel: TabsPanel,
};
