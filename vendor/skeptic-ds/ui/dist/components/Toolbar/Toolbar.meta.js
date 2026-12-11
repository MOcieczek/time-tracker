export const meta = {
    name: "Toolbar",
    description: "A floating pill of icon buttons, in groups. It has no position of its own.",
    wraps: "@base-ui/react/toolbar",
    category: "layout",
    parts: ["Toolbar", "Toolbar.Button"],
    props: {
        orientation: ["horizontal", "vertical"],
        disabled: ["false", "true"],
        "Toolbar.Button variant": ["default", "secondary", "outline", "ghost", "destructive"],
        "Toolbar.Button size": ["sm", "md"],
        "Toolbar.Button icon": "boolean — square, icon-only; needs `label`",
    },
    dataAttributes: ["data-slot=toolbar"],
    componentTokens: [],
    examplesFile: "Toolbar.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Toolbar", children: [{ part: "Toolbar.Button", count: 3 }] },
    usage: {
        do: [
            "Name it with `aria-label` — a page can have several toolbars.",
            "Use Toolbar.Button for every button, so the arrow keys reach it. Separate unrelated groups with Separator orientation=\"vertical\" — the existing Separator already renders correctly as a toolbar divider (align-self: stretch fills the row).",
            "Position Toolbar through a wrapping element the consumer controls (commonly fixed/absolute, bottom-centered over a canvas) — Toolbar itself has no opinion on placement, same as Panel and Card.",
            "Reach for Toolbar for a compact, persistent cluster of actions floating over content — a canvas's tool palette, a selection's quick actions.",
        ],
        dont: [
            "Don't put text-heavy or full-width controls in a Toolbar — it's sized to its content and meant to stay compact; use a Panel or page chrome for anything larger.",
            "Don't use a plain line or a styled div for the divider between groups — reuse Separator orientation=\"vertical\" so the toolbar stays made of real components.",
        ],
    },
};
