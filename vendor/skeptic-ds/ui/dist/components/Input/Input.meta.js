export const meta = {
    name: "Input",
    description: "A single-line text input, built on Base UI's Input primitive. Works standalone, or wrapped in Field for a label/description/error.",
    wraps: "@base-ui/react/input",
    parts: ["Input"],
    props: {},
    dataAttributes: [
        "data-slot=input",
        "data-disabled",
        "data-valid",
        "data-invalid",
        "data-dirty",
        "data-touched",
        "data-filled",
        "data-focused",
    ],
    componentTokens: [],
    examplesFile: "Input.examples.tsx",
    usage: {
        do: ["Wrap it in Field when it needs a label, description, or validation error."],
        dont: ["Don't use a raw <input> in product code — this already handles Field integration."],
    },
};
