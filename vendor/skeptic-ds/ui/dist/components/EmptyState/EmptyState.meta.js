export const meta = {
    name: "EmptyState",
    description: "What a list, table or page shows when it has nothing in it: an icon, a title, a description and actions, centred.",
    wraps: null,
    category: "display",
    parts: [
        "EmptyState",
    ],
    props: {
        icon: "ReactNode",
        title: "ReactNode",
        description: "ReactNode",
        actions: "ReactNode",
    },
    dataAttributes: [
        "data-slot=empty-state",
        "data-slot=empty-state-title",
        "data-slot=empty-state-description",
    ],
    componentTokens: [],
    examplesFile: "EmptyState.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "EmptyState" },
    usage: {
        do: [
            "Say what will appear here, and offer the action that adds the first one.",
            "When a search or filter found nothing, say that instead, and offer to clear it.",
        ],
        dont: [
            "Don't use inside a Menu or Combobox popup — one line of muted text is enough there.",
            "Don't use for an error — use Notice.",
        ],
    },
};
