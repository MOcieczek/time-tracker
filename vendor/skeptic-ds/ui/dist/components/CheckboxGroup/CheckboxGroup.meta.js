export const meta = {
    name: "CheckboxGroup",
    description: "Several checkboxes that share one value.",
    wraps: "@base-ui/react/checkbox-group",
    category: "input",
    parts: ["CheckboxGroup"],
    props: {
        value: "string[] — ticked names (controlled)",
        defaultValue: "string[]",
        onValueChange: "(value: string[]) => void",
        allValues: "string[] — every name, for a \"select all\" Checkbox with `parent`",
        disabled: "boolean (default false)",
    },
    dataAttributes: ["data-slot=checkbox-group", "data-disabled"],
    componentTokens: [],
    examplesFile: "CheckboxGroup.examples.tsx",
    thumbnailExample: "Standalone",
    defaultSpec: { part: "CheckboxGroup", children: [{ part: "Checkbox", count: 3 }] },
    usage: {
        do: ["Pair each Checkbox with a <label> or Field.Item inside the group for an accessible name."],
        dont: ["Don't manage checked state per-checkbox when they belong to the same logical group — use value/onValueChange here instead."],
    },
};
