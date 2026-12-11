import { jsx as _jsx } from "react/jsx-runtime";
import { Archive } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import { EmptyState } from "./EmptyState.js";
export function Default() {
    return (_jsx(EmptyState, { icon: _jsx(Icon, { size: "lg", children: _jsx(Archive, {}) }), title: "Empty state title", description: "Empty state description", actions: _jsx(Button, { children: "Button" }) }));
}
export function TitleOnly() {
    return _jsx(EmptyState, { title: "Empty state title" });
}
