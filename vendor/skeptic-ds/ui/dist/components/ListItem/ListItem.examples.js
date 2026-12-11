import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MoreVert, PlaySolid } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import { Text } from "../Text/Text.js";
import { Thumbnail } from "../Thumbnail/Thumbnail.js";
import { ListItem } from "./ListItem.js";
/** `forceHover` only exists for the `Hover` example below — ListItem has no
 * such prop; the real trigger is `:hover`/`:focus-within` on the row. */
function Row({ forceHover }) {
    return (_jsxs(ListItem.Root, { style: forceHover ? { backgroundColor: "var(--sk-color-bg-subtle)" } : undefined, children: [_jsx(Thumbnail.Root, { "aria-label": "Thumbnail" }), _jsxs(ListItem.Content, { children: [_jsx(ListItem.Title, { children: "List item title" }), _jsxs(ListItem.Subtitle, { children: [_jsx(Icon, { size: "sm", style: { color: "var(--sk-color-fg)" }, children: _jsx(PlaySolid, {}) }), _jsx(Text, { size: "md", variant: "muted", children: "List item detail" })] })] }), _jsxs(ListItem.Actions, { style: forceHover ? { opacity: 1, pointerEvents: "auto" } : undefined, children: [_jsx(Button, { variant: "ghost", size: "sm", children: "Button" }), _jsx(Button, { icon: true, label: "More actions", variant: "ghost", size: "sm", children: _jsx(Icon, { size: "sm", children: _jsx(MoreVert, {}) }) })] })] }));
}
/** At rest the row is text-only — hover it (or tab to an action inside it)
 * to reveal the actions. */
export function Default() {
    return (_jsx("div", { style: { maxWidth: 420 }, children: _jsx(Row, {}) }));
}
/** The same row with its hover state forced on, for a docs screenshot that
 * can't itself hover the mouse. */
export function Hover() {
    return (_jsx("div", { style: { maxWidth: 420 }, children: _jsx(Row, { forceHover: true }) }));
}
/** More than one small grey fact on the same line — ListItem.Details joins
 * them with a muted middle dot automatically. */
export function MultipleDetails() {
    return (_jsx("div", { style: { maxWidth: 420 }, children: _jsxs(ListItem.Root, { children: [_jsx(Thumbnail.Root, { "aria-label": "Thumbnail" }), _jsxs(ListItem.Content, { children: [_jsx(ListItem.Title, { children: "List item title" }), _jsx(ListItem.Subtitle, { children: _jsxs(ListItem.Details, { children: [_jsx(Text, { size: "md", variant: "muted", children: "List item detail 1" }), _jsx(Text, { size: "md", variant: "muted", children: "List item detail 2" })] }) })] })] }) }));
}
/** The same multi-fact details line, rendered above the title instead of
 * below it — just ListItem.Subtitle before ListItem.Title inside
 * ListItem.Content, no other change. */
export function DetailsAboveTitle() {
    return (_jsx("div", { style: { maxWidth: 420 }, children: _jsxs(ListItem.Root, { children: [_jsx(Thumbnail.Root, { "aria-label": "Thumbnail" }), _jsxs(ListItem.Content, { children: [_jsx(ListItem.Subtitle, { children: _jsxs(ListItem.Details, { children: [_jsx(Text, { size: "md", variant: "muted", children: "List item detail 1" }), _jsx(Text, { size: "md", variant: "muted", children: "List item detail 2" })] }) }), _jsx(ListItem.Title, { children: "List item title" })] })] }) }));
}
/** Persistent trailing content — here, two reference thumbnails — that stays
 * visible at rest, unlike the hover-only ListItem.Actions. No leading
 * Thumbnail on this row; that part is always optional. */
export function TrailingContent() {
    return (_jsx("div", { style: { maxWidth: 420 }, children: _jsxs(ListItem.Root, { children: [_jsxs(ListItem.Content, { children: [_jsx(ListItem.Title, { children: "List item title" }), _jsx(ListItem.Subtitle, { children: _jsx(Text, { size: "md", variant: "muted", children: "List item detail" }) })] }), _jsxs(ListItem.Trailing, { children: [_jsx(Thumbnail.Root, { "aria-label": "Thumbnail A" }), _jsx(Thumbnail.Root, { "aria-label": "Thumbnail B" })] })] }) }));
}
/** Rows stack directly against each other with no gap — a row's own block
 * padding is the only vertical rhythm (COMPOSITION.md §6). */
export function StackedRows() {
    return (_jsxs("div", { style: { maxWidth: 420, display: "flex", flexDirection: "column" }, children: [_jsxs(ListItem.Root, { children: [_jsx(Thumbnail.Root, { "aria-label": "Thumbnail" }), _jsxs(ListItem.Content, { children: [_jsx(ListItem.Title, { children: "List item title 1" }), _jsxs(ListItem.Subtitle, { children: [_jsx(Icon, { size: "sm", style: { color: "var(--sk-color-fg)" }, children: _jsx(PlaySolid, {}) }), _jsx(Text, { size: "md", variant: "muted", children: "List item detail" })] })] })] }), _jsxs(ListItem.Root, { children: [_jsx(Thumbnail.Root, { "aria-label": "Thumbnail" }), _jsxs(ListItem.Content, { children: [_jsx(ListItem.Title, { children: "List item title 2" }), _jsx(ListItem.Subtitle, { children: _jsx(Text, { size: "md", variant: "muted", children: "List item detail" }) })] })] })] }));
}
