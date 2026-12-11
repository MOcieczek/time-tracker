export const meta = {
    name: "Icon",
    description: "Sizes an SVG icon and takes care of its accessibility: hidden from screen readers unless it has a `label`.",
    wraps: null,
    category: "display",
    parts: ["Icon"],
    props: {
        size: ["sm", "md", "lg"],
        label: "string",
    },
    dataAttributes: ["data-slot=icon", "data-size"],
    componentTokens: [],
    examplesFile: "Icon.examples.tsx",
    thumbnailExample: "Labeled",
    defaultSpec: { part: "Icon" },
    usage: {
        do: [
            "Pass `label` when the icon is the only content conveying meaning (e.g. inside an icon-only `Button`).",
            "Leave `label` unset when the icon is purely decorative next to visible text that already says the same thing.",
            "Use an icon from `iconoir-react` (the DS's icon set — see RULES.md) as the child, not a hand-drawn SVG.",
        ],
        dont: [
            "Don't hardcode width/height on the SVG itself — let Icon's `size` control it.",
            "Don't draw a one-off inline SVG glyph when iconoir-react already has the icon.",
        ],
    },
};
