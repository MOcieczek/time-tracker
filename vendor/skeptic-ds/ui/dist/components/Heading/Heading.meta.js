export const meta = {
    name: "Heading",
    description: "A document heading. `level` picks the semantic tag (h1…h6); `size` picks the visual scale, so hierarchy and type scale can differ without skipping heading levels for appearance.",
    wraps: null,
    parts: ["Heading"],
    props: {
        level: ["1", "2", "3", "4", "5", "6"],
        size: ["1", "2", "3", "4", "5", "6"],
    },
    dataAttributes: ["data-slot=heading", "data-size"],
    componentTokens: [],
    examplesFile: "Heading.examples.tsx",
    usage: {
        do: [
            "Pick `level` for document structure (don't skip levels); pick `size` for how it should look.",
            "Nest headings under the page's real outline — a Heading inside a card still needs a sensible level.",
        ],
        dont: [
            "Don't pick a heading level just to get a certain visual size — use `size` for that.",
            "Don't use Heading for non-heading emphasis — use Text with `weight`.",
        ],
    },
};
