import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Separator } from "./Separator.js";
import { Stack } from "../Stack/Stack.js";
import { Text } from "../Text/Text.js";
export function Horizontal() {
    return (_jsxs(Stack, { children: [_jsx(Text, { children: "Text" }), _jsx(Separator, {}), _jsx(Text, { children: "Text" })] }));
}
export function Vertical() {
    return (_jsxs(Stack, { direction: "row", children: [_jsx(Text, { children: "Text" }), _jsx(Separator, { orientation: "vertical" }), _jsx(Text, { children: "Text" })] }));
}
