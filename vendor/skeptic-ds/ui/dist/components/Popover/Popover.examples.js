import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from "../Button/Button.js";
import { Stack } from "../Stack/Stack.js";
import { Text } from "../Text/Text.js";
import { Popover } from "./Popover.js";
const people = [
    { name: "Person name", detail: "Person detail" },
    { name: "Person name", detail: "Person detail" },
];
export function Standalone() {
    return (_jsxs(Popover.Root, { defaultOpen: true, children: [_jsx(Popover.Trigger, { render: _jsx(Button, { variant: "outline", children: "Open popover" }) }), _jsx(Popover.Portal, { children: _jsx(Popover.Positioner, { sideOffset: 4, children: _jsx(Popover.Popup, { "aria-label": "Popover", children: _jsx(Stack, { direction: "column", gap: "0", children: people.map((person, index) => (_jsxs(Stack, { direction: "row", gap: "3", align: "center", style: { padding: "var(--sk-space-4) var(--sk-space-5)" }, children: [_jsx(Text, { weight: "medium", children: person.name }), _jsx(Text, { variant: "muted", children: person.detail })] }, index))) }) }) }) })] }));
}
