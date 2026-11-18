export const meta = {
    name: "RichTextarea",
    description: "A labelled, multi-line text field with a formatting toolbar above the text area — matches Figma's TextArea \"Rich text\" column. The toolbar is presentational only: it renders real, accessible buttons (Bold, Italic, Underline, Strikethrough, Link, lists, Quote, Code) and reports which one was activated via `onToolbarAction`, but does not implement rich-text editing itself — wire that up to your own markdown/rich-text logic. Use the plain `Textarea` + `Field.*` for an ordinary multi-line field with no toolbar.",
    wraps: null,
    parts: ["RichTextarea"],
    props: {
        label: "ReactNode",
        optional: "boolean",
        helperText: "ReactNode",
        error: "boolean",
        errorMessage: "ReactNode",
        onToolbarAction: "(action: string) => void",
    },
    dataAttributes: ["data-slot=rich-textarea", "data-error", "data-disabled"],
    componentTokens: [],
    examplesFile: "RichTextarea.examples.tsx",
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
