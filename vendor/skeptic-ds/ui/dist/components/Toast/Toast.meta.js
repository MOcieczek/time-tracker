export const meta = {
    name: "Toast",
    description: "A short message that appears over the page and goes away by itself. For one that stays, use Notice.",
    wraps: "@base-ui/react/toast",
    category: "overlay",
    parts: [
        "Toast.Provider",
        "Toast.Portal",
        "Toast.Viewport",
        "Toast.Root",
        "Toast.Content",
        "Toast.Title",
        "Toast.Description",
        "Toast.Action",
        "Toast.Close",
    ],
    props: {
        "Toast.Provider timeout": "number — ms before a toast closes (default 5000)",
        "Toast.Provider limit": "number — most toasts shown at once (default 3)",
        "Toast.Provider toastManager": "from createToastManager(), to add toasts outside React",
        "Toast.Root toast": "the toast object from useToastManager().toasts (required)",
    },
    dataAttributes: [
        "data-slot=toast-viewport",
        "data-slot=toast",
        "data-slot=toast-content",
        "data-slot=toast-title",
        "data-slot=toast-description",
        "data-slot=toast-action",
        "data-slot=toast-close",
        "data-starting-style",
        "data-ending-style",
        "data-expanded",
        "data-limited",
        "data-swipe-direction",
    ],
    componentTokens: ["--sk-color-surface-contrast", "--sk-color-fg-on-contrast", "--sk-shadow-lg"],
    examplesFile: "Toast.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: {
        part: "Toast.Provider",
        children: [
            {
                part: "Toast.Portal",
                children: [
                    {
                        part: "Toast.Viewport",
                        children: [
                            {
                                part: "Toast.Root",
                                children: [
                                    { part: "Toast.Content", children: [{ part: "Toast.Description" }] },
                                    { part: "Toast.Close" },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],
    },
    usage: {
        do: [
            "Call `add()` from `useToastManager()` to queue a toast; render the list from `toasts` inside a single `Toast.Viewport` per provider.",
            "Use `Toast.Close` for a dismiss icon, or `Toast.Action` for a short text action (e.g. \"Got it\") — not both.",
        ],
        dont: [
            "Don't nest more than one line of text — the pill is sized for a single short message, not a title+body pair.",
            "Don't use Toast for anything requiring a response — it's a passive notification, not a confirmation dialog.",
        ],
    },
};
