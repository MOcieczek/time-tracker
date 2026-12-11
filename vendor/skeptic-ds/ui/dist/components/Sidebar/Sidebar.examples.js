import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Check, Folder, HelpCircle, HomeSimpleDoor, Settings, SidebarCollapse, SidebarExpand, User, } from "iconoir-react";
import { Avatar } from "../Avatar/Avatar.js";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import { Menu } from "../Menu/Menu.js";
import { Nav } from "../Nav/Nav.js";
import { Thumbnail } from "../Thumbnail/Thumbnail.js";
import { Sidebar } from "./Sidebar.js";
const OPTIONS = ["Option 1", "Option 2", "Option 3"];
function Switcher() {
    const [value, setValue] = React.useState(OPTIONS[0]);
    return (_jsxs(Menu.Root, { children: [_jsx(Menu.Trigger, { render: _jsx(Sidebar.Button, { media: _jsx(Thumbnail.Root, { size: "md", "aria-hidden": true }) }), children: value }), _jsx(Menu.Portal, { children: _jsx(Menu.Positioner, { sideOffset: 4, align: "start", children: _jsx(Menu.Popup, { style: { minWidth: 200 }, children: _jsx(Menu.RadioGroup, { value: value, onValueChange: setValue, children: OPTIONS.map((option) => (_jsxs(Menu.RadioItem, { value: option, closeOnClick: true, children: [option, _jsx(Menu.RadioItemIndicator, { children: _jsx(Icon, { size: "sm", children: _jsx(Check, {}) }) })] }, option))) }) }) }) })] }));
}
function Account() {
    return (_jsxs(Menu.Root, { children: [_jsx(Menu.Trigger, { render: _jsx(Sidebar.Button, { indicator: "dots", media: _jsx(Avatar.Root, { size: "sm", color: "green", "aria-hidden": true, children: _jsx(Avatar.Fallback, { children: "AB" }) }) }), children: "Account name" }), _jsx(Menu.Portal, { children: _jsx(Menu.Positioner, { side: "top", sideOffset: 4, align: "start", children: _jsxs(Menu.Popup, { style: { minWidth: 200 }, children: [_jsx(Menu.Item, { children: "Menu item" }), _jsx(Menu.Item, { children: "Menu item" })] }) }) })] }));
}
/** A switcher, two groups of links and an account. */
export function Default() {
    return (_jsx("div", { style: { height: 560 }, children: _jsxs(Sidebar.Root, { "aria-label": "Sidebar", children: [_jsx(Sidebar.Header, { children: _jsx(Switcher, {}) }), _jsxs(Sidebar.Content, { children: [_jsxs(Nav.Root, { "aria-label": "Main", children: [_jsx(Nav.Item, { href: "#", icon: _jsx(HomeSimpleDoor, {}), active: true, children: "Page 1" }), _jsx(Nav.Item, { href: "#", icon: _jsx(Folder, {}), children: "Page 2" }), _jsx(Nav.Item, { href: "#", icon: _jsx(User, {}), children: "Page 3" }), _jsx(Nav.Item, { href: "#", icon: _jsx(Settings, {}), children: "Page 4" })] }), _jsx(Nav.Root, { "aria-label": "More", children: _jsx(Nav.Item, { href: "#", icon: _jsx(HelpCircle, {}), children: "Page 5" }) })] }), _jsx(Sidebar.Footer, { children: _jsx(Account, {}) })] }) }));
}
/** A button hides the sidebar, and one on the page brings it back. Focus moves from one to the other. */
export function WithHideButton() {
    const [open, setOpen] = React.useState(true);
    const toggled = React.useRef(false);
    const focusAfterToggle = React.useCallback((button) => {
        if (button && toggled.current)
            button.focus();
    }, []);
    const toggle = (next) => {
        toggled.current = true;
        setOpen(next);
    };
    return (_jsx("div", { style: { height: 320 }, children: open ? (_jsxs(Sidebar.Root, { "aria-label": "Sidebar", children: [_jsxs(Sidebar.Header, { children: [_jsx(Switcher, {}), _jsx(Button, { ref: focusAfterToggle, icon: true, label: "Hide sidebar", variant: "ghost", onClick: () => toggle(false), children: _jsx(SidebarCollapse, {}) })] }), _jsx(Sidebar.Content, { children: _jsxs(Nav.Root, { "aria-label": "Main", children: [_jsx(Nav.Item, { href: "#", icon: _jsx(HomeSimpleDoor, {}), active: true, children: "Page 1" }), _jsx(Nav.Item, { href: "#", icon: _jsx(Folder, {}), children: "Page 2" })] }) }), _jsx(Sidebar.Footer, { children: _jsx(Account, {}) })] })) : (_jsx(Button, { ref: focusAfterToggle, icon: true, label: "Show sidebar", variant: "ghost", onClick: () => toggle(true), children: _jsx(SidebarExpand, {}) })) }));
}
