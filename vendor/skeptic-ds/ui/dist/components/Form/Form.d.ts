import * as React from "react";
import { Form as BaseForm } from "@base-ui/react/form";
export type FormProps = React.ComponentProps<typeof BaseForm>;
export declare const Form: React.ForwardRefExoticComponent<Omit<BaseForm.Props<Record<string, any>> & {
    ref?: React.Ref<HTMLFormElement> | undefined;
}, "ref"> & React.RefAttributes<HTMLFormElement>>;
//# sourceMappingURL=Form.d.ts.map