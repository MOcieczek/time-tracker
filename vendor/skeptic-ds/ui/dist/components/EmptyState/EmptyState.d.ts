import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export interface EmptyStateProps extends Omit<useRender.ComponentProps<"div">, "title"> {
    /** A decorative `Icon` above the title. */
    icon?: React.ReactNode;
    /** What is empty. Pass a `Heading` when it should appear in the page's outline. */
    title: React.ReactNode;
    /** Why, or what to do next. */
    description?: React.ReactNode;
    /** One or two `Button`s. */
    actions?: React.ReactNode;
}
/** What a list, table or page shows when it has nothing in it. */
export declare const EmptyState: React.ForwardRefExoticComponent<Omit<EmptyStateProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=EmptyState.d.ts.map