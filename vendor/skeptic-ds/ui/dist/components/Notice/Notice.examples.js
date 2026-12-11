import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Stack } from "../Stack/Stack.js";
import { Notice } from "./Notice.js";
export function Default() {
    return _jsx(Notice, { title: "Notice title", children: "Notice message" });
}
export function Variants() {
    return (_jsxs(Stack, { gap: "4", children: [_jsx(Notice, { variant: "info", title: "Notice title", children: "Notice message" }), _jsx(Notice, { variant: "success", title: "Notice title", children: "Notice message" }), _jsx(Notice, { variant: "attention", title: "Notice title", children: "Notice message" }), _jsx(Notice, { variant: "danger", title: "Notice title", children: "Notice message" })] }));
}
export function Dismissible() {
    return (_jsx(Notice, { title: "Notice title", onDismiss: () => { }, children: "Notice message" }));
}
export function MessageOnly() {
    return _jsx(Notice, { onDismiss: () => { }, children: "Notice message" });
}
