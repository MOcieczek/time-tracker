import * as React from "react";
export type BadgeVariant = "default" | "secondary" | "outline" | "destructive" | "tag";
export type BadgeColor = "gray" | "red" | "green" | "yellow" | "blue" | "purple";
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    color?: BadgeColor;
}
export declare const Badge: React.ForwardRefExoticComponent<BadgeProps & React.RefAttributes<HTMLSpanElement>>;
//# sourceMappingURL=Badge.d.ts.map