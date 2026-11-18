import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
export type FieldRootProps = React.ComponentProps<typeof BaseField.Root>;
export type FieldLabelProps = React.ComponentProps<typeof BaseField.Label>;
export type FieldControlProps = React.ComponentProps<typeof BaseField.Control>;
export type FieldDescriptionProps = React.ComponentProps<typeof BaseField.Description>;
export type FieldErrorProps = React.ComponentProps<typeof BaseField.Error>;
export type FieldItemProps = React.ComponentProps<typeof BaseField.Item>;
export type FieldOptionalProps = React.ComponentProps<"span">;
export type FieldLabelTextProps = React.ComponentProps<"span">;
export declare const Field: {
    Root: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").FieldRootProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Label: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").FieldLabelProps, "ref"> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
    LabelText: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
    Control: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").FieldControlProps, "ref"> & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
    Description: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").FieldDescriptionProps, "ref"> & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;
    Error: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").FieldErrorProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Item: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").FieldItemProps, "ref"> & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Optional: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
};
//# sourceMappingURL=Field.d.ts.map