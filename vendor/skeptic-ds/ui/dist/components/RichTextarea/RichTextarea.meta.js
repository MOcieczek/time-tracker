export const meta = {
    name: "RichTextarea",
    description: "A text area with a formatting toolbar. The toolbar only reports which button was pressed, through `onToolbarAction`; the formatting itself is up to your editor. Without a toolbar, use Textarea.",
    wraps: null,
    category: "input",
    parts: ["RichTextarea"],
    props: {
        label: "ReactNode",
        optional: "boolean or ReactNode — your own text in place of \"Optional\"",
        helperText: "ReactNode",
        error: "boolean",
        errorMessage: "ReactNode",
        onToolbarAction: "(action: RichTextareaAction) => void",
        toolbarLabel: "string (default \"Formatting\")",
        actionLabels: "Partial<Record<RichTextareaAction, string>> — translated button names",
        name: "string — matches the field to a Form's errors",
    },
    dataAttributes: ["data-slot=rich-textarea", "data-invalid", "data-disabled"],
    componentTokens: [],
    examplesFile: "RichTextarea.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "RichTextarea" },
    usage: {
        do: [
            "Treat the toolbar buttons as presentational hooks — apply the actual formatting to the underlying value yourself in `onToolbarAction`.",
            "Use plain `Textarea` + `Field.*` when the field doesn't need a formatting toolbar.",
        ],
        dont: [
            "Don't expect bold/italic/etc. to visually format the typed text — that logic isn't implemented here.",
        ],
    },
};
