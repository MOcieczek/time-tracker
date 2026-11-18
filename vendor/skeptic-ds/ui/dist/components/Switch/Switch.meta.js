export const meta = {
    name: "Switch",
    description: "A control that indicates whether a setting is on or off, built on Base UI's Switch primitive.",
    wraps: "@base-ui/react/switch",
    parts: ["Switch"],
    props: {},
    dataAttributes: [
        "data-slot=switch",
        "data-slot=switch-thumb",
        "data-checked",
        "data-unchecked",
        "data-disabled",
        "data-readonly",
        "data-required",
        "data-valid",
        "data-invalid",
    ],
    componentTokens: [],
    examplesFile: "Switch.examples.tsx",
    usage: {
        do: ["Wrap it in a <label> or Field.Label for an accessible name."],
        dont: ["Don't use Switch for a binary choice that submits a form on its own — prefer Checkbox there."],
    },
};
