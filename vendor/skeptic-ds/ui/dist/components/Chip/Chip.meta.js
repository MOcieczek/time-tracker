export const meta = {
    name: "Chip",
    description: "A small pill — matches Figma's Chips atom. Composes a leading icon, a label, and either a trailing remove button (`onRemove`) or a trailing glyph (`trailingIcon`, e.g. a chevron for a dropdown-opening chip). `selected` gives the darker, filled look used once a filter chip is applied.",
    wraps: null,
    parts: ["Chip"],
    props: {
        leadingIcon: "ReactNode",
        trailingIcon: "ReactNode",
        selected: "boolean",
        onRemove: "() => void",
        removeLabel: "string",
    },
    dataAttributes: ["data-slot=chip", "data-selected"],
    componentTokens: [],
    examplesFile: "Chip.examples.tsx",
    usage: {
        do: [
            "Use `render={<button />}` (the `useRender` pattern) to make the whole chip clickable, e.g. to toggle `selected`.",
            "Use `onRemove` for a removable filter/tag chip; use `trailingIcon` for a chip that opens a dropdown instead.",
        ],
        dont: [
            "Don't put both `onRemove` and `trailingIcon` — `onRemove` takes precedence and `trailingIcon` is ignored.",
        ],
    },
};
