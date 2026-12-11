export const meta = {
    name: "VisuallyHidden",
    description: "Text for screen readers only.",
    wraps: null,
    category: "utility",
    parts: ["VisuallyHidden"],
    props: {
        render: "ReactElement or function — defaults to a <span>",
    },
    dataAttributes: ["data-slot=visually-hidden"],
    componentTokens: [],
    examplesFile: "VisuallyHidden.examples.tsx",
    thumbnailExample: "IconButtonLabel",
    defaultSpec: { part: "VisuallyHidden" },
    usage: {
        do: [
            "Use to give an icon-only control an accessible name, or add context a sighted user already has visually.",
        ],
        dont: [
            "Don't use it to hide content that should also be hidden from screen readers — use `hidden` or conditional rendering for that.",
        ],
    },
};
