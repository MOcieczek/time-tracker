export const meta = {
    name: "RadioGroup",
    description: "Several options of which one can be chosen.",
    wraps: "@base-ui/react/radio-group",
    category: "input",
    parts: ["RadioGroup"],
    props: {
        value: "any (controlled)",
        defaultValue: "any",
        onValueChange: "(value) => void",
        name: "string",
        disabled: "boolean (default false)",
    },
    dataAttributes: ["data-slot=radio-group", "data-disabled"],
    componentTokens: [],
    examplesFile: "RadioGroup.examples.tsx",
    thumbnailExample: "Standalone",
    defaultSpec: { part: "RadioGroup", children: [{ part: "Radio", count: 3 }] },
    usage: {
        do: ["Label the group with aria-labelledby and pair each Radio with a <label> or Field.Item."],
        dont: ["Don't render a Radio outside of a RadioGroup."],
    },
};
