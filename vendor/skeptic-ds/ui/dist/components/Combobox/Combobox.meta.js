export const meta = {
    name: "Combobox",
    description: "A select people can type in to filter. Picks one value from a list.",
    wraps: "@base-ui/react/combobox",
    category: "input",
    parts: [
        "Combobox.Root",
        "Combobox.Input",
        "Combobox.Portal",
        "Combobox.Positioner",
        "Combobox.Popup",
        "Combobox.Empty",
        "Combobox.List",
        "Combobox.Item",
        "Combobox.Group",
        "Combobox.GroupLabel",
        "Combobox.Collection",
    ],
    props: {
        "Combobox.Root items": "Item[] or { items: Item[] }[]; an item is a string or { label, value }",
        "Combobox.Root value": "Item | null (controlled)",
        "Combobox.Root defaultValue": "Item | null",
        "Combobox.Root onValueChange": "(value: Item | null) => void",
        "Combobox.Root filter": "(item, query) => boolean, or null when a server does the filtering",
        "Combobox.Root disabled": "boolean (default false)",
        "Combobox.Input clearLabel": 'string (default "Clear")',
        "Combobox.Input openLabel": 'string (default "Show options")',
        "Combobox.List children": "(item) => ReactNode",
        "Combobox.Item value": "Item",
    },
    dataAttributes: [
        "data-slot=combobox",
        "data-slot=combobox-input",
        "data-slot=combobox-clear",
        "data-slot=combobox-trigger",
        "data-slot=combobox-positioner",
        "data-slot=combobox-popup",
        "data-slot=combobox-empty",
        "data-slot=combobox-list",
        "data-slot=combobox-item",
        "data-slot=combobox-group",
        "data-slot=combobox-group-label",
        "data-highlighted",
        "data-disabled",
        "data-invalid",
    ],
    componentTokens: ["--sk-shadow-lg", "--sk-z-index-popover"],
    examplesFile: "Combobox.examples.tsx",
    thumbnailExample: "Standalone",
    defaultSpec: {
        part: "Combobox.Root",
        children: [
            { part: "Combobox.Input" },
            {
                part: "Combobox.Portal",
                children: [
                    {
                        part: "Combobox.Positioner",
                        children: [
                            {
                                part: "Combobox.Popup",
                                children: [
                                    { part: "Combobox.Empty" },
                                    { part: "Combobox.List", children: [{ part: "Combobox.Item", count: 2 }] },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],
    },
    usage: {
        do: [
            "Use when there are more options than people can scan, about ten.",
            "Put it in a Field.Root with a Field.Label, or pass `aria-label` to Combobox.Input.",
            "Always include Combobox.Empty.",
        ],
        dont: [
            "Don't use for a short list — that's Select.",
            "Don't use for searching the page or for free text — that's Search or TextField.",
        ],
    },
};
