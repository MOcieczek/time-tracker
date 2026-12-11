export const meta = {
    name: "Chip",
    description: "A small pill for a filter or a chosen item. Takes an icon or a coloured dot before the label, and a remove button or an arrow after it. `selected` fills it.",
    wraps: null,
    category: "display",
    parts: ["Chip"],
    props: {
        leadingIcon: "ReactNode",
        color: ["gray", "red", "green", "yellow", "blue", "purple", "pink", "teal", "orange"],
        trailingIcon: "ReactNode",
        selected: "boolean",
        onClick: "(event) => void — makes the chip a button",
        onRemove: "() => void",
        removeLabel: "string",
    },
    dataAttributes: ["data-slot=chip", "data-selected", "data-slot=chip-dot", "data-color"],
    componentTokens: [],
    examplesFile: "Chip.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Chip" },
    usage: {
        do: [
            "Pass `onClick` to make the chip a real button, e.g. to toggle `selected` (announced as pressed). A chip without it is plain text.",
            "Use `onRemove` for a removable filter/tag chip; use `trailingIcon` for a chip that opens a dropdown instead.",
            "Use `color` to code anything by colour: a category, a project, a state. The same thing keeps the same colour everywhere (COMPOSITION.md §13).",
        ],
        dont: [
            "Don't put both `onRemove` and `trailingIcon` — `onRemove` takes precedence and `trailingIcon` is ignored.",
            "Don't put both `leadingIcon` and `color` — `color` takes precedence and `leadingIcon` is ignored.",
            "Don't give a dot two meanings in one group of chips: all categories or all states, never both.",
            "Don't rely on the dot alone — it's decorative and has no accessible name, so the label must say what it stands for.",
        ],
    },
};
