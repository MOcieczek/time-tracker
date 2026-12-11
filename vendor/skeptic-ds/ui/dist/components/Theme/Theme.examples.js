import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from "../Button/Button.js";
import { Menu } from "../Menu/Menu.js";
import { Stack } from "../Stack/Stack.js";
import { Theme } from "./Theme.js";
export function Default() {
    return (_jsx(Stack, { direction: "row", gap: "4", wrap: true, children: ["light", "dark"].map((mode) => (_jsx(Theme, { mode: mode, style: { padding: "var(--sk-space-8)", borderRadius: "var(--sk-radius-xl)" }, children: _jsxs(Menu.Root, { children: [_jsx(Menu.Trigger, { render: _jsx(Button, { variant: "outline", children: "Button" }) }), _jsx(Menu.Portal, { children: _jsx(Menu.Positioner, { sideOffset: 4, children: _jsxs(Menu.Popup, { children: [_jsx(Menu.Item, { children: "Item 1" }), _jsx(Menu.Item, { children: "Item 2" })] }) }) })] }) }, mode))) }));
}
