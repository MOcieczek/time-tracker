import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card } from "../Card/Card.js";
import { Grid } from "./Grid.js";
export function Default() {
    return (_jsx(Grid, { children: ["Card title 1", "Card title 2", "Card title 3", "Card title 4"].map((title) => (_jsx(Card.Root, { children: _jsxs(Card.Content, { children: [_jsx(Card.Title, { children: title }), _jsx(Card.Description, { children: "Card description" })] }) }, title))) }));
}
