export const meta = {
    name: "VisuallyHidden",
    description: "Hides content visually while keeping it in the accessibility tree — for screen-reader-only labels and extra context.",
    wraps: null,
    parts: ["VisuallyHidden"],
    props: {},
    dataAttributes: ["data-slot=visually-hidden"],
    componentTokens: [],
    examplesFile: "VisuallyHidden.examples.tsx",
    usage: {
        do: [
            "Use to give an icon-only control an accessible name, or add context a sighted user already has visually.",
        ],
        dont: [
            "Don't use it to hide content that should also be hidden from screen readers — use `hidden` or conditional rendering for that.",
        ],
    },
};
