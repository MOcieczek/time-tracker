import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { ScrollArea } from "./ScrollArea.js";
import { Stack } from "../Stack/Stack.js";
import { Text } from "../Text/Text.js";
export function Vertical() {
    return (_jsxs(ScrollArea.Root, { style: { height: 120, width: 240 }, children: [_jsx(ScrollArea.Viewport, { children: _jsx(Stack, { children: Array.from({ length: 12 }, (_, index) => (_jsxs(Text, { children: ["Text ", index + 1] }, index))) }) }), _jsx(ScrollArea.Scrollbar, { orientation: "vertical", children: _jsx(ScrollArea.Thumb, {}) })] }));
}
