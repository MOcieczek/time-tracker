export const meta = {
    name: "Checkbox",
    description: "A box to tick, for choices that don't depend on each other. Can also show a mixed state.",
    wraps: "@base-ui/react/checkbox",
    category: "input",
    parts: ["Checkbox"],
    props: {},
    dataAttributes: [
        "data-slot=checkbox",
        "data-checked",
        "data-unchecked",
        "data-indeterminate",
        "data-disabled",
        "data-readonly",
        "data-required",
        "data-valid",
        "data-invalid",
    ],
    componentTokens: [],
    examplesFile: "Checkbox.examples.tsx",
    thumbnailExample: "Standalone",
    defaultSpec: { part: "Checkbox" },
    usage: {
        do: [
            "Wrap it in a <label> or Field.Label for an accessible name.",
        ],
        dont: ["Don't use a raw Base UI Checkbox.Root in product code — this already provides the indicator."],
    },
};
