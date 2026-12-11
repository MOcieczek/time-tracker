export const meta = {
    name: "Canvas",
    description: "The surface a page's content sits on, inset from the page background. It scrolls its own content, in a column whose width `width` sets. `attach=\"bottom\"` runs it to the bottom edge of the screen; `attach=\"none\"` makes it a floating sheet with four rounded corners.",
    wraps: null,
    category: "layout",
    parts: ["Canvas"],
    props: {
        align: ["start", "center"],
        attach: ["bottom", "none"],
        width: ["default", "wide", "full"],
    },
    dataAttributes: [
        "data-slot=canvas",
        "data-slot=canvas-scroll",
        "data-slot=canvas-content",
        "data-align",
        "data-attach",
        "data-width",
    ],
    componentTokens: [],
    examplesFile: "Canvas.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Canvas" },
    usage: {
        do: [
            "Put Canvas directly under a TopBar as the only two children of the page shell (COMPOSITION.md §1) — TopBar fixed at 64px, Canvas filling the rest (flex: 1).",
            "Let Canvas handle its own content width — pick `width` by what the page shows: default (640px) for reading, forms and lists, wide (1120px) for tables and grids of cards, full for boards and maps. Don't wrap the children in a column of your own.",
            "Use align=\"start\" only when a screen's own content is genuinely left-aligned within the canvas (rare); the default \"center\" matches every reference screen.",
            "Leave attach at its default \"bottom\" for the normal page shell — Canvas reaches the viewport's bottom edge with no gap, so its bottom corners go square while the top stays rounded under the TopBar.",
            "Use attach=\"none\" for a canvas that isn't docked to a TopBar at all — a floating panel inset on every side, all four corners rounded.",
        ],
        dont: [
            "Don't put Canvas's content straight on the page background instead — COMPOSITION.md §1: content always needs a surface, even when the inset is small.",
            "Don't use a wider `width` just to fill a large screen — long lines are hard to read.",
            "Don't nest a second Canvas inside a Modal/Popover/Drawer — it's the page-level shell surface, not a generic padded-scroll-box; those overlays have their own content padding conventions.",
        ],
    },
};
