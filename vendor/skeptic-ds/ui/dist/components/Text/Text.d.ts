import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type TextVariant = "body" | "muted" | "subtle" | "danger";
export type TextSize = "xs" | "sm" | "md" | "lg" | "xl";
export type TextWeight = "normal" | "medium" | "semibold";
export interface TextProps extends useRender.ComponentProps<"span"> {
    variant?: TextVariant;
    size?: TextSize;
    weight?: TextWeight;
}
export declare const Text: React.ForwardRefExoticComponent<Omit<TextProps, "ref"> & React.RefAttributes<HTMLElement>>;
//# sourceMappingURL=Text.d.ts.map