import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Check, LogOut, NavArrowDown, Settings, User } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import { Menu } from "./Menu.js";
export function ActionList() {
    return (_jsxs(Menu.Root, { children: [_jsx(Menu.Trigger, { render: _jsxs(Button, { variant: "outline", children: ["Button", _jsx(Icon, { size: "sm", children: _jsx(NavArrowDown, {}) })] }) }), _jsx(Menu.Portal, { children: _jsx(Menu.Positioner, { sideOffset: 4, children: _jsxs(Menu.Popup, { children: [_jsxs(Menu.Item, { children: [_jsx(Icon, { size: "sm", children: _jsx(User, {}) }), "Menu item 1"] }), _jsxs(Menu.Item, { children: [_jsx(Icon, { size: "sm", children: _jsx(Settings, {}) }), "Menu item 2"] }), _jsx(Menu.Separator, {}), _jsxs(Menu.Item, { children: [_jsx(Icon, { size: "sm", children: _jsx(LogOut, {}) }), "Menu item 3"] })] }) }) })] }));
}
// The account/workspace switcher from COMPOSITION.md §2: a single-select list of workspaces with a trailing
// check on the current one, a divider, then a plain action row.
export function WorkspaceSwitcher() {
    const [workspace, setWorkspace] = React.useState("option-1");
    return (_jsxs(Menu.Root, { defaultOpen: true, children: [_jsx(Menu.Trigger, { render: _jsxs(Button, { variant: "ghost", children: ["Option 1", _jsx(Icon, { size: "sm", children: _jsx(NavArrowDown, {}) })] }) }), _jsx(Menu.Portal, { children: _jsx(Menu.Positioner, { sideOffset: 4, align: "start", children: _jsxs(Menu.Popup, { style: { minWidth: 220 }, children: [_jsxs(Menu.RadioGroup, { value: workspace, onValueChange: setWorkspace, children: [_jsxs(Menu.RadioItem, { value: "option-1", children: ["Option 1", _jsx(Menu.RadioItemIndicator, { children: _jsx(Icon, { size: "sm", children: _jsx(Check, {}) }) })] }), _jsxs(Menu.RadioItem, { value: "option-2", children: ["Option 2", _jsx(Menu.RadioItemIndicator, { children: _jsx(Icon, { size: "sm", children: _jsx(Check, {}) }) })] }), _jsxs(Menu.RadioItem, { value: "option-3", children: ["Option 3", _jsx(Menu.RadioItemIndicator, { children: _jsx(Icon, { size: "sm", children: _jsx(Check, {}) }) })] })] }), _jsx(Menu.Separator, {}), _jsx(Menu.Item, { children: "Menu item" })] }) }) })] }));
}
/** A multi-select list: each `CheckboxItem` toggles on its own and the menu
 * stays open, so several options can be ticked in a row. The checkbox
 * leads each row — a single-select `RadioItem` trails a check instead. */
export function CheckboxList() {
    const [selected, setSelected] = React.useState(["option-1", "option-3"]);
    const toggle = (value) => (checked) => setSelected((current) => checked ? [...current, value] : current.filter((item) => item !== value));
    return (_jsxs(Menu.Root, { defaultOpen: true, children: [_jsx(Menu.Trigger, { render: _jsxs(Button, { variant: "outline", children: ["Button", _jsx(Icon, { size: "sm", children: _jsx(NavArrowDown, {}) })] }) }), _jsx(Menu.Portal, { children: _jsx(Menu.Positioner, { sideOffset: 4, align: "start", children: _jsxs(Menu.Popup, { style: { minWidth: 220 }, children: [["option-1", "option-2", "option-3", "option-4"].map((value, index) => (_jsxs(Menu.CheckboxItem, { checked: selected.includes(value), onCheckedChange: toggle(value), disabled: index === 3, children: [_jsx(Menu.CheckboxItemIndicator, {}), "Option ", index + 1] }, value))), _jsx(Menu.Separator, {}), _jsx(Menu.Item, { onClick: () => setSelected([]), children: "Menu item" })] }) }) })] }));
}
