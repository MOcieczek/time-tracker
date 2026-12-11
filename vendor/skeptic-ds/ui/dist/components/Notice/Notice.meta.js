export const meta = {
    name: "Notice",
    description: "A message that stays in the page, next to what it is about, in the colour of its kind.",
    wraps: null,
    category: "display",
    parts: [
        "Notice",
    ],
    props: {
        variant: ["info", "success", "attention", "danger"],
        title: "ReactNode",
        children: "ReactNode — the message",
        onDismiss: "() => void — shows a close button",
        dismissLabel: "string (default \"Dismiss\")",
    },
    dataAttributes: [
        "data-slot=notice",
        "data-slot=notice-title",
        "data-slot=notice-message",
        "data-variant",
    ],
    componentTokens: [
        "--sk-color-surface-info",
        "--sk-color-surface-success",
        "--sk-color-surface-attention",
        "--sk-color-surface-danger",
    ],
    examplesFile: "Notice.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Notice" },
    usage: {
        do: [
            "Put it directly above what it is about: the form, the table, the section.",
            "Say what kind of message it is in the words too. The icon is the same for every kind, and colour alone is not enough.",
            "Pass `role=\"alert\"` (an error) or `role=\"status\"` (anything else) when it appears after the page has loaded.",
        ],
        dont: [
            "Don't put buttons in it. An action belongs next to what the message is about.",
            "Don't use for one field's error — that's Field.Error.",
            "Don't use to confirm an action that went fine — that's Toast.",
            "Don't stack several; combine them into one.",
        ],
    },
};
