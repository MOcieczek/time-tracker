export const meta = {
    name: "Popover",
    description: "A small panel that opens next to its button, for a few options or details. For a list of actions, use Menu.",
    wraps: "@base-ui/react/popover",
    category: "overlay",
    parts: [
        "Popover.Root",
        "Popover.Trigger",
        "Popover.Portal",
        "Popover.Positioner",
        "Popover.Popup",
        "Popover.Title",
        "Popover.Description",
        "Popover.Close",
    ],
    props: {
        "Popover.Root open": "boolean (controlled)",
        "Popover.Root onOpenChange": "(open: boolean) => void",
        "Popover.Trigger openOnHover": "boolean (default false)",
        "Popover.Trigger render": "ReactElement, e.g. a Button",
        "Popover.Positioner side": ["top", "bottom", "left", "right"],
        "Popover.Positioner align": ["start", "center", "end"],
        "Popover.Positioner sideOffset": "number (default 0)",
    },
    dataAttributes: [
        "data-slot=popover-trigger",
        "data-slot=popover-positioner",
        "data-slot=popover-popup",
        "data-slot=popover-title",
        "data-slot=popover-description",
        "data-slot=popover-close",
        "data-starting-style",
        "data-ending-style",
    ],
    componentTokens: [
        "--sk-color-border-subtle",
        "--sk-radius-xxl",
        "--sk-shadow-lg",
        "--sk-z-index-popover",
    ],
    examplesFile: "Popover.examples.tsx",
    thumbnailExample: "Standalone",
    defaultSpec: {
        part: "Popover.Root",
        children: [
            { part: "Popover.Trigger" },
            {
                part: "Popover.Portal",
                children: [
                    {
                        part: "Popover.Positioner",
                        children: [{ part: "Popover.Popup" }],
                    },
                ],
            },
        ],
    },
    usage: {
        do: [
            "Use Popover for content tied to a trigger (a button, a field) that should close on outside click — assignee pickers, mention lists, inline pickers.",
            "Let Popup size to its content; don't force a fixed width across different popover contents.",
            "Trust Popover.Positioner to auto-flip/shift and stay inside the viewport — don't hardcode a `side`/`align` that assumes there's always room on one side (RESPONSIVE.md §1, Tier A).",
        ],
        dont: [
            "Don't use Popover for a page-blocking task — that needs Modal's backdrop.",
            "Don't reach for Popover for a single-line hint on hover — that's Tooltip.",
        ],
    },
};
