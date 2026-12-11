export const meta = {
    name: "Toggle",
    description: "A button that stays pressed. Always one of a ToggleGroup, never alone.",
    wraps: "@base-ui/react/toggle",
    category: "input",
    parts: ["Toggle"],
    props: {
        value: "string — identifies this item within its ToggleGroup",
        disabled: "boolean (default false)",
    },
    dataAttributes: ["data-slot=toggle", "data-pressed", "data-disabled"],
    componentTokens: [],
    examplesFile: "Toggle.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Toggle" },
    usage: {
        do: [
            "Always render Toggle inside a ToggleGroup, with at least one sibling Toggle — prefer ToggleGroup's own `items` prop over composing Toggle by hand.",
            "Pass `aria-label` on an icon-only Toggle — its content alone isn't an accessible name.",
        ],
        dont: [
            "Don't render a single Toggle by itself as a stand-in for a Switch/Checkbox — those are the components for an independent on/off state.",
            "Don't skip `value` — ToggleGroup needs it to track which item(s) are pressed.",
        ],
    },
};
