export const meta = {
    name: "Form",
    description: "A form that gathers the errors of its fields. Pass errors from a server through `errors`, keyed by each field's name.",
    wraps: "@base-ui/react/form",
    category: "input",
    parts: ["Form"],
    props: {
        errors: "Record<string, string | string[]> — messages by field name",
        onFormSubmit: "(values) => void",
        onSubmit: "(event) => void",
        validationMode: ["onSubmit", "onBlur", "onChange"],
    },
    dataAttributes: ["data-slot=form"],
    componentTokens: [],
    examplesFile: "Form.examples.tsx",
    thumbnailExample: "Standalone",
    defaultSpec: { part: "Form", children: [{ part: "Field.Root" }, { part: "Button" }] },
    usage: {
        do: ["Wrap Field.Root instances inside Form so field-level errors surface automatically."],
        dont: ["Don't manually wire onSubmit error state per field — use the errors prop on Form instead."],
    },
};
