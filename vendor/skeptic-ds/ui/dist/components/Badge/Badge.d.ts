import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type BadgeVariant = "default" | "secondary" | "outline" | "destructive" | "tag" | "dot" | "code" | "code-outline";
export type BadgeColor = "gray" | "red" | "green" | "yellow" | "blue" | "purple" | "pink" | "teal" | "orange";
export interface BadgeProps extends useRender.ComponentProps<"span"> {
    variant?: BadgeVariant;
    /** The tint of a `tag`, or the colour of a `dot`. Use it to code anything by colour: a category, a project, a state. @default "gray" */
    color?: BadgeColor;
    /** A small icon before the label. */
    icon?: React.ReactNode;
}
export declare const Badge: React.ForwardRefExoticComponent<Omit<BadgeProps, "ref"> & React.RefAttributes<HTMLElement>>;
//# sourceMappingURL=Badge.d.ts.map