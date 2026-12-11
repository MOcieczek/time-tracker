export const meta = {
    name: "ToggleGroup",
    description: "Two or more toggle buttons that share one value, such as a choice of view. Pass `items`, or Toggles as children for icons. Only one can be on at a time.",
    wraps: "@base-ui/react/toggle-group",
    category: "input",
    parts: ["ToggleGroup", "Toggle"],
    props: {
        items: "{ value: string; label: ReactNode; \"aria-label\"?: string; disabled?: boolean }[] — one Toggle per entry",
        disabled: "boolean (default false) — disables every item",
        orientation: ["horizontal", "vertical"],
    },
    dataAttributes: [
        "data-slot=toggle-group",
        "data-orientation",
        "data-disabled",
    ],
    componentTokens: [],
    examplesFile: "ToggleGroup.examples.tsx",
    thumbnailExample: "ThreeItems",
    defaultSpec: { part: "ToggleGroup", children: [{ part: "Toggle", count: 2 }] },
    usage: {
        do: [
            "Use `items` for the common case — its length is the number of buttons, so add or remove an entry for as many as the choice needs (2 at minimum).",
            "Pass `aria-label` on ToggleGroup itself (Base UI's own convention) describing the choice, e.g. \"Text alignment\".",
        ],
        dont: [
            "Don't use it when several can be on at once. Use a CheckboxGroup, or checkbox items in a Menu.",
            "Don't render ToggleGroup with a single item — a one-button \"group\" isn't a real choice; use Button or Switch instead.",
            "Don't use ToggleGroup for navigation between pages/routes — that's Tabs; ToggleGroup is for a filter or setting that doesn't navigate.",
        ],
    },
};
