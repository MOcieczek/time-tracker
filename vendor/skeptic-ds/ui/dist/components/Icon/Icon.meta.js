export const meta = {
    name: "Icon",
    description: "Sizes an arbitrary SVG to the Skeptic DS icon scale and handles its accessibility: decorative (aria-hidden) by default, or `role=\"img\"` + `aria-label` when given a `label`.",
    wraps: null,
    parts: ["Icon"],
    props: {
        size: ["sm", "md", "lg"],
        label: "string",
    },
    dataAttributes: ["data-slot=icon", "data-size"],
    componentTokens: [],
    examplesFile: "Icon.examples.tsx",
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
