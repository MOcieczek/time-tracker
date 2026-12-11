export const meta = {
    name: "AlertDialog",
    description: "Asks for a decision before something that is hard to undo. Looks like Modal, but clicking outside does not close it, and screen readers announce it as an alert.",
    wraps: "@base-ui/react/alert-dialog",
    category: "overlay",
    parts: [
        "AlertDialog.Root",
        "AlertDialog.Trigger",
        "AlertDialog.Portal",
        "AlertDialog.Backdrop",
        "AlertDialog.Popup",
        "AlertDialog.Title",
        "AlertDialog.Description",
        "AlertDialog.Close",
    ],
    props: {
        "AlertDialog.Root open": "boolean (controlled)",
        "AlertDialog.Root defaultOpen": "boolean (default false)",
        "AlertDialog.Root onOpenChange": "(open: boolean) => void",
        "AlertDialog.Popup initialFocus": "ref — what gets focus on opening",
        "AlertDialog.Close render": "ReactElement, e.g. a Button",
    },
    dataAttributes: [
        "data-slot=alert-dialog-trigger",
        "data-slot=alert-dialog-backdrop",
        "data-slot=alert-dialog-popup",
        "data-slot=alert-dialog-title",
        "data-slot=alert-dialog-description",
        "data-slot=alert-dialog-close",
        "data-starting-style",
        "data-ending-style",
    ],
    componentTokens: [
        "--sk-color-backdrop",
        "--sk-shadow-lg",
        "--sk-z-index-modal",
    ],
    examplesFile: "AlertDialog.examples.tsx",
    thumbnailExample: "Standalone",
    defaultSpec: {
        part: "AlertDialog.Root",
        children: [
            { part: "AlertDialog.Trigger" },
            {
                part: "AlertDialog.Portal",
                children: [
                    { part: "AlertDialog.Backdrop" },
                    {
                        part: "AlertDialog.Popup",
                        children: [
                            { part: "AlertDialog.Title" },
                            { part: "AlertDialog.Description" },
                            { part: "AlertDialog.Close", count: 2 },
                        ],
                    },
                ],
            },
        ],
    },
    usage: {
        do: [
            "Put the question in the title and the consequence in the description.",
            "Name the action on its button (\"Delete\"), never \"Yes\" or \"OK\".",
            "Give the safe choice the focus, through `initialFocus`.",
        ],
        dont: [
            "Don't ask about something people can undo — do it, and offer Undo in a Toast.",
            "Don't put a form in it — use Modal.",
        ],
    },
};
