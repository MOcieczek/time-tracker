import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Heading } from "./Heading.js";
export function Levels() {
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { level: 1, children: "Heading level 1" }), _jsx(Heading, { level: 2, children: "Heading level 2" }), _jsx(Heading, { level: 3, children: "Heading level 3" }), _jsx(Heading, { level: 4, children: "Heading level 4" }), _jsx(Heading, { level: 5, children: "Heading level 5" }), _jsx(Heading, { level: 6, children: "Heading level 6" })] }));
}
export function DecoupledSize() {
    return (_jsx(Heading, { level: 3, size: 1, children: "h3 in the document outline, sized like a level-1 heading" }));
}
