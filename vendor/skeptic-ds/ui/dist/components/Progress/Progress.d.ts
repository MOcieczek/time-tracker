import * as React from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
export type ProgressVariant = "linear" | "circular";
/** Ring diameter for `variant="circular"`; track thickness for `variant="linear"`. Same four steps as `Thumbnail`'s size scale (24/32/40/56px). */
export type ProgressSize = "sm" | "md" | "lg" | "xl";
export type ProgressRootProps = Omit<React.ComponentProps<typeof BaseProgress.Root>, "children"> & {
    /** @default "linear" */
    variant?: ProgressVariant;
    /** @default "md" */
    size?: ProgressSize;
    /**
     * `variant="linear"`: composed as children, same as Base UI's own anatomy
     * (`Progress.Track` wrapping `Progress.Indicator`, plus an optional
     * `Progress.Label`/`Progress.Value`).
     * `variant="circular"`: the ring's center content — omit for the default, the
     * percentage at `xl` and nothing at the smaller sizes, or pass e.g. an `Icon` for a
     * completed/error state.
     */
    children?: React.ReactNode;
};
export type ProgressTrackProps = React.ComponentProps<typeof BaseProgress.Track>;
export type ProgressIndicatorProps = React.ComponentProps<typeof BaseProgress.Indicator>;
export type ProgressLabelProps = React.ComponentProps<typeof BaseProgress.Label>;
export type ProgressValueProps = React.ComponentProps<typeof BaseProgress.Value>;
export declare const Progress: {
    Root: React.ForwardRefExoticComponent<Omit<ProgressRootProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Track: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ProgressTrackProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Indicator: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ProgressIndicatorProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Label: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ProgressLabelProps, "ref"> & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
    Value: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ProgressValueProps, "ref"> & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
};
//# sourceMappingURL=Progress.d.ts.map