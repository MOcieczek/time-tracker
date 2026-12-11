import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
export type TabsRootProps = React.ComponentProps<typeof BaseTabs.Root>;
export type TabsListProps = React.ComponentProps<typeof BaseTabs.List> & {
    /**
     * Stretches the tab strip — and each tab equally within it — to fill its
     * container's width, for a filter/segmented control that should span a
     * modal/drawer/page's full content width (COMPOSITION.md §14). Omit for
     * the default, which hugs its own tab labels (the right look for tabs
     * that sit inline with other content, e.g. a page/modal heading row).
     * @default false
     */
    fullWidth?: boolean;
};
export type TabsTabProps = React.ComponentProps<typeof BaseTabs.Tab>;
export type TabsPanelProps = React.ComponentProps<typeof BaseTabs.Panel>;
declare function TabsRoot(props: TabsRootProps): React.JSX.Element;
export declare const Tabs: {
    Root: typeof TabsRoot;
    List: React.ForwardRefExoticComponent<Omit<TabsListProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Tab: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TabsTabProps, "ref"> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
    Panel: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TabsPanelProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
};
export {};
//# sourceMappingURL=Tabs.d.ts.map