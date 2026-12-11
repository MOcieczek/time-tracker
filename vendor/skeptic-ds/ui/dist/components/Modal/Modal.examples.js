import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Xmark } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { TextField } from "../TextField/TextField.js";
import { Stack } from "../Stack/Stack.js";
import { Modal } from "./Modal.js";
export function Standalone() {
    return (_jsxs(Modal.Root, { defaultOpen: true, children: [_jsx(Modal.Trigger, { render: _jsx(Button, { children: "Open modal" }) }), _jsxs(Modal.Portal, { children: [_jsx(Modal.Backdrop, {}), _jsxs(Modal.Popup, { "aria-labelledby": "share-modal-title", children: [_jsxs(Stack, { direction: "row", justify: "between", align: "center", children: [_jsx(Modal.Title, { id: "share-modal-title", children: "Modal title" }), _jsx(Modal.Close, { render: _jsx(Button, { icon: true, label: "Close", variant: "ghost", size: "sm", children: _jsx(Xmark, {}) }) })] }), _jsx(TextField, { label: "Label", placeholder: "Placeholder" }), _jsxs(Stack, { direction: "row", justify: "end", gap: "3", wrap: true, children: [_jsx(Modal.Close, { render: _jsx(Button, { variant: "secondary", children: "Cancel" }) }), _jsx(Button, { children: "Button" })] })] })] })] }));
}
