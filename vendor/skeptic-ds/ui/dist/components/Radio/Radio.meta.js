export const meta = {
    name: "Radio",
    description: "A single radio button, built on Base UI's Radio primitive. Always used inside a RadioGroup.",
    wraps: "@base-ui/react/radio",
    parts: ["Radio"],
    props: {},
    dataAttributes: [
        "data-slot=radio",
        "data-checked",
        "data-unchecked",
        "data-disabled",
        "data-readonly",
        "data-required",
        "data-valid",
        "data-invalid",
    ],
    componentTokens: [],
    examplesFile: "Radio.examples.tsx",
    usage: {
        do: ["Always place Radio inside a RadioGroup.", "Wrap it in a <label> or Field.Label for an accessible name."],
        dont: ["Don't use Radio standalone outside a RadioGroup."],
    },
};
