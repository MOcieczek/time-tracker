import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type TextVariant = "body" | "muted" | "subtle" | "danger";
export type TextSize = "sm" | "md" | "lg";
export type TextWeight = "normal" | "medium";
export type TextFont = "sans" | "mono";
export interface TextProps extends useRender.ComponentProps<"span"> {
    variant?: TextVariant;
    /** 12, 14 or 16px. @default "md" */
    size?: TextSize;
    /** For anything bolder, use `Heading`. @default "normal" */
    weight?: TextWeight;
    /** `mono` sets code inside a sentence, as a `<code>`. It has one size and weight. @default "sans" */
    font?: TextFont;
}
export declare const Text: React.ForwardRefExoticComponent<Omit<TextProps, "ref"> & React.RefAttributes<HTMLElement>>;
//# sourceMappingURL=Text.d.ts.map