export const meta = {
    name: "Tabs",
    description: "A segmented, pill-shaped tab control — matches Figma's \"Fitted tabs\" atom. Built on Base UI's Tabs primitive. The active tab gets its own white, shadowed pill rather than an underline indicator, so `Tabs.Indicator` isn't used.",
    wraps: "@base-ui/react/tabs",
    parts: ["Tabs.Root", "Tabs.List", "Tabs.Tab", "Tabs.Panel"],
    props: {},
    dataAttributes: [
        "data-slot=tabs",
        "data-slot=tabs-list",
        "data-slot=tabs-tab",
        "data-slot=tabs-panel",
        "data-active (Tab)",
        "data-disabled (Tab)",
    ],
    componentTokens: [],
    examplesFile: "Tabs.examples.tsx",
    usage: {
        do: [
            "Give every `Tabs.Tab` a unique `value` and a matching `Tabs.Panel` with the same `value`.",
            "Use `defaultValue`/`value` on `Tabs.Root` to set or control which tab is active.",
        ],
        dont: ["Don't add `Tabs.Indicator` — the active tab's own background already shows selection."],
    },
};
