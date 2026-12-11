export const meta = {
    name: "Grid",
    description: "Equal columns that reflow on their own: as many as fit at `minColumnWidth`, down to one on a phone.",
    wraps: null,
    category: "utility",
    parts: [
        "Grid",
    ],
    props: {
        minColumnWidth: "CSS length (default \"240px\")",
        gap: ["4", "5", "6", "7", "8"],
    },
    dataAttributes: [
        "data-slot=grid",
        "data-gap",
    ],
    componentTokens: [],
    examplesFile: "Grid.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Grid" },
    usage: {
        do: [
            "Use for a set of like items, such as Cards, whose number can change.",
        ],
        dont: [
            "Don't use for a single row or column — that's Stack.",
            "Don't write breakpoints for it; change `minColumnWidth` instead.",
        ],
    },
};
