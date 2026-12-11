import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type TopBarRootProps = useRender.ComponentProps<"header">;
export type TopBarLeadingProps = useRender.ComponentProps<"div">;
export type TopBarCenterProps = useRender.ComponentProps<"div">;
export type TopBarTrailingProps = useRender.ComponentProps<"div">;
export declare const TopBar: {
    Root: React.ForwardRefExoticComponent<Omit<TopBarRootProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Leading: React.ForwardRefExoticComponent<Omit<TopBarLeadingProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Center: React.ForwardRefExoticComponent<Omit<TopBarCenterProps, "ref"> & React.RefAttributes<HTMLElement>>;
    Trailing: React.ForwardRefExoticComponent<Omit<TopBarTrailingProps, "ref"> & React.RefAttributes<HTMLElement>>;
};
//# sourceMappingURL=TopBar.d.ts.map