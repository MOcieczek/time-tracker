import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Button } from "../Button/Button.js";
import { Stack } from "../Stack/Stack.js";
import { AlertDialog } from "./AlertDialog.js";
export function Standalone() {
    const cancelRef = React.useRef(null);
    return (_jsxs(AlertDialog.Root, { defaultOpen: true, children: [_jsx(AlertDialog.Trigger, { render: _jsx(Button, { variant: "destructive", children: "Open alert dialog" }) }), _jsxs(AlertDialog.Portal, { children: [_jsx(AlertDialog.Backdrop, {}), _jsxs(AlertDialog.Popup, { initialFocus: cancelRef, children: [_jsxs(Stack, { gap: "2", children: [_jsx(AlertDialog.Title, { children: "Alert dialog title" }), _jsx(AlertDialog.Description, { children: "Alert dialog description" })] }), _jsxs(Stack, { direction: "row", justify: "end", gap: "3", wrap: true, children: [_jsx(AlertDialog.Close, { ref: cancelRef, render: _jsx(Button, { variant: "secondary", children: "Cancel" }) }), _jsx(AlertDialog.Close, { render: _jsx(Button, { variant: "destructive", children: "Button" }) })] })] })] })] }));
}
