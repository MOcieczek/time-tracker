export const meta = {
    name: "Textarea",
    description: "A text input with several lines. Put it in a Field to add a label and messages.",
    wraps: null,
    category: "input",
    parts: ["Textarea"],
    props: {
        value: "string (controlled)",
        defaultValue: "string",
        rows: "number",
        placeholder: "string",
        disabled: "boolean",
    },
    dataAttributes: ["data-slot=textarea", "data-disabled", "data-invalid"],
    componentTokens: [],
    examplesFile: "Textarea.examples.tsx",
    thumbnailExample: "Standalone",
    defaultSpec: { part: "Textarea" },
    usage: {
        do: ["Wrap it in Field when it needs a label, description, or validation error."],
        dont: ["Don't use a raw <textarea> in product code."],
    },
};
