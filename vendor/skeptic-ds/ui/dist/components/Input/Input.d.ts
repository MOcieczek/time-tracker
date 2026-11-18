import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
export interface InputProps extends Omit<React.ComponentProps<typeof BaseInput>, "render"> {
    render?: React.ComponentProps<typeof BaseInput>["render"];
}
export declare const Input: React.ForwardRefExoticComponent<Omit<InputProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
//# sourceMappingURL=Input.d.ts.map