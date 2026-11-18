import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
export type TabsRootProps = React.ComponentProps<typeof BaseTabs.Root>;
export type TabsListProps = React.ComponentProps<typeof BaseTabs.List>;
export type TabsTabProps = React.ComponentProps<typeof BaseTabs.Tab>;
export type TabsPanelProps = React.ComponentProps<typeof BaseTabs.Panel>;
declare function TabsRoot(props: TabsRootProps): React.JSX.Element;
export declare const Tabs: {
    Root: typeof TabsRoot;
    List: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TabsListProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Tab: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TabsTabProps, "ref"> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
    Panel: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").TabsPanelProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
};
export {};
//# sourceMappingURL=Tabs.d.ts.map