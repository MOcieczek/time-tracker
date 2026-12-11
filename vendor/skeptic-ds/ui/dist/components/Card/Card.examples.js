import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Heart, ShareAndroid } from "iconoir-react";
import { Card } from "./Card.js";
import { Stack } from "../Stack/Stack.js";
import { Icon } from "../Icon/Icon.js";
import { Image } from "../Image/Image.js";
import { Thumbnail } from "../Thumbnail/Thumbnail.js";
import { Text } from "../Text/Text.js";
import { Button } from "../Button/Button.js";
import { Badge } from "../Badge/Badge.js";
export function Default() {
    return (_jsxs(Card.Root, { style: { width: 280 }, children: [_jsx(Thumbnail.Root, { "aria-label": "Thumbnail" }), _jsxs(Card.Content, { children: [_jsx(Card.Title, { children: "Card title" }), _jsx(Card.Description, { children: "Card description" })] })] }));
}
export function Radii() {
    return (_jsxs(Stack, { direction: "row", gap: "6", wrap: true, children: [_jsxs(Card.Root, { radius: "xxl", style: { width: 160 }, children: [_jsx(Text, { weight: "medium", children: "radius=\"xxl\"" }), _jsx(Text, { variant: "muted", children: "Card title" })] }), _jsxs(Card.Root, { radius: "xl", style: { width: 160 }, children: [_jsx(Text, { weight: "medium", children: "radius=\"xl\"" }), _jsx(Text, { variant: "muted", children: "Card title" })] })] }));
}
/** A large lead image, title, description, meta, then a footer action row
 * — an article/feed card, distinct from the small-icon-tile `Default` card
 * above. `Card.Media` bleeds the image to the card's own edges and rounds
 * only its top corners; everything else is the same `Card.Root` children
 * recipe as `Default`. */
export function Media() {
    return (_jsxs(Card.Root, { style: { width: 280 }, children: [_jsx(Card.Media, { style: { height: 160 }, children: _jsx(Image, { radius: "none" }) }), _jsxs(Card.Content, { children: [_jsx(Card.Title, { children: "Card title" }), _jsx(Card.Description, { children: "Card description" }), _jsx(Card.Meta, { children: "Card meta" })] }), _jsxs(Stack, { direction: "row", align: "center", justify: "between", wrap: true, children: [_jsxs(Stack, { direction: "row", gap: "1", wrap: true, children: [_jsx(Button, { variant: "ghost", size: "sm", children: "Button" }), _jsx(Button, { variant: "ghost", size: "sm", children: "Button" })] }), _jsxs(Stack, { direction: "row", gap: "1", wrap: true, children: [_jsx(Button, { icon: true, label: "Action 1", variant: "ghost", size: "sm", children: _jsx(Icon, { size: "sm", children: _jsx(Heart, {}) }) }), _jsx(Button, { icon: true, label: "Action 2", variant: "ghost", size: "sm", children: _jsx(Icon, { size: "sm", children: _jsx(ShareAndroid, {}) }) })] })] })] }));
}
/** The same media card with a row of tags under the description — the
 * "additional items" slot is just more `Card.Root` children, same as the
 * footer actions above. */
export function MediaWithTags() {
    return (_jsxs(Card.Root, { style: { width: 280 }, children: [_jsx(Card.Media, { style: { height: 160 }, children: _jsx(Image, { radius: "none" }) }), _jsxs(Card.Content, { children: [_jsx(Card.Title, { children: "Card title" }), _jsx(Card.Description, { children: "Card description" }), _jsx(Card.Meta, { children: "Card meta" })] }), _jsxs(Stack, { direction: "row", gap: "2", wrap: true, children: [_jsx(Badge, { variant: "tag", color: "blue", children: "Tag" }), _jsx(Badge, { variant: "tag", color: "green", children: "Tag" }), _jsx(Badge, { variant: "tag", color: "gray", children: "Tag" })] })] }));
}
/** `orientation="horizontal"`: the image runs down the card's left edge
 * (a `width` on `Card.Media`), with the text beside it — a link
 * preview or a compact list-style card. */
export function Horizontal() {
    return (_jsxs(Card.Root, { orientation: "horizontal", radius: "xl", style: { maxWidth: 560 }, children: [_jsx(Card.Media, { style: { width: "30%" }, children: _jsx(Image, { radius: "none" }) }), _jsxs(Card.Content, { children: [_jsx(Card.Title, { children: "Card title" }), _jsx(Card.Description, { children: "Card description" }), _jsx(Card.Meta, { children: "Card meta" })] })] }));
}
/** The same with a `Thumbnail` in place of the image. */
export function HorizontalWithThumbnail() {
    return (_jsxs(Card.Root, { orientation: "horizontal", style: { maxWidth: 560 }, children: [_jsx(Thumbnail.Root, { "aria-label": "Thumbnail" }), _jsxs(Card.Content, { children: [_jsx(Card.Title, { children: "Card title" }), _jsx(Card.Description, { children: "Card description" }), _jsx(Card.Meta, { children: "Card meta" })] })] }));
}
/** Tags and actions go in a `Stack` with the text, so that they stay beside the image. */
export function HorizontalWithActions() {
    return (_jsxs(Card.Root, { orientation: "horizontal", style: { maxWidth: 560 }, children: [_jsx(Card.Media, { style: { width: "30%" }, children: _jsx(Image, { radius: "none" }) }), _jsxs(Stack, { gap: "6", style: { flex: 1, minWidth: 0 }, children: [_jsxs(Card.Content, { children: [_jsx(Card.Title, { children: "Card title" }), _jsx(Card.Description, { children: "Card description" }), _jsx(Card.Meta, { children: "Card meta" })] }), _jsxs(Stack, { direction: "row", gap: "2", wrap: true, children: [_jsx(Badge, { variant: "tag", color: "blue", children: "Tag" }), _jsx(Badge, { variant: "tag", color: "green", children: "Tag" })] }), _jsx(Stack, { direction: "row", gap: "3", wrap: true, children: _jsx(Button, { variant: "outline", size: "sm", children: "Button" }) })] })] }));
}
