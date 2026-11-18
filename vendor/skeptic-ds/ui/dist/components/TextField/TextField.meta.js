export const meta = {
    name: "TextField",
    description: "A labelled, single-line text input with an optional leading icon and trailing clear button — a filled-background field (surface-subtle at rest, surface on focus/error) distinct from the plainer Input/Field.Control pair.",
    wraps: null,
    parts: ["TextField"],
    props: {
        label: "ReactNode",
        optional: "boolean",
        infoText: "ReactNode",
        helperText: "ReactNode",
        error: "boolean",
        errorMessage: "ReactNode",
        icon: "ReactNode",
        onClear: "() => void",
    },
    dataAttributes: ["data-slot=text-field", "data-slot=text-field-input", "data-error", "data-disabled"],
    componentTokens: [],
    examplesFile: "TextField.examples.tsx",
    usage: {
        do: [
            "Reach for TextField when the field needs a leading icon, a clear button, an info tooltip, or an \"Optional\" marker — e.g. a date or search field.",
            "Use plain Input + Field.* for a simple labelled field with none of the above.",
            "Pass `infoText` only when the icon should open a tooltip — omit it (and the icon disappears) for a plain label.",
        ],
        dont: [
            "Don't pass both `helperText` and `errorMessage` expecting them to stack — `errorMessage` replaces `helperText` while `error` is true.",
        ],
    },
};
