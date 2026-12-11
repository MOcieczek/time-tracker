import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type NoticeVariant = "info" | "success" | "attention" | "danger";
export interface NoticeProps extends Omit<useRender.ComponentProps<"div">, "title"> {
    /** @default "info" */
    variant?: NoticeVariant;
    title?: React.ReactNode;
    /** The message. */
    children?: React.ReactNode;
    /** Shows a close button that calls this. */
    onDismiss?: () => void;
    /** Accessible name of the close button. @default "Dismiss" */
    dismissLabel?: string;
}
/**
 * A message that stays in the page, next to what it's about. When it appears
 * in response to something, pass `role="alert"` for an error or `role="status"`
 * for the rest, so that screen readers announce it.
 */
export declare const Notice: React.ForwardRefExoticComponent<Omit<NoticeProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Notice.d.ts.map