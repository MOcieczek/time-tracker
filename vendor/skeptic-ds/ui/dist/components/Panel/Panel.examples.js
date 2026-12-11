import { jsx as _jsx } from "react/jsx-runtime";
import { Panel } from "./Panel.js";
// The blank default instance — this is also what a canvas tool drops when
// Panel is dragged onto a sketch (registry.ts converts a component's
// "Default" example straight into a spec), so it stays empty, with just the
// size a freshly-placed panel should start at.
export function Default() {
    return _jsx(Panel, { style: { width: 240, height: 760 } });
}
