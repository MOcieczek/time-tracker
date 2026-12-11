export const meta = {
    name: "Drawer",
    description: "A panel at the side of the screen. `edge`, the default, is full height with the page dimmed behind it, for a task with several sections. `floating` is inset and rounded, and leaves the page usable, for extra details.",
    wraps: "@base-ui/react/dialog",
    category: "overlay",
    parts: [
        "Drawer.Root",
        "Drawer.Trigger",
        "Drawer.Portal",
        "Drawer.Backdrop",
        "Drawer.Popup",
        "Drawer.Title",
        "Drawer.Description",
        "Drawer.Close",
    ],
    props: { variant: ["edge", "floating"] },
    dataAttributes: [
        "data-slot=drawer-trigger",
        "data-slot=drawer-backdrop",
        "data-slot=drawer-popup",
        "data-slot=drawer-title",
        "data-slot=drawer-description",
        "data-slot=drawer-close",
        "data-variant=edge|floating",
        "data-starting-style",
        "data-ending-style",
    ],
    componentTokens: [
        "--sk-color-backdrop",
        "--sk-color-border-subtle",
        "--sk-radius-xxl",
        "--sk-radius-xl",
        "--sk-shadow-lg",
        "--sk-shadow-md",
        "--sk-z-index-modal",
        "--sk-z-index-floating",
        "--sk-typography-heading-2",
    ],
    examplesFile: "Drawer.examples.tsx",
    thumbnailExample: "Standalone",
    defaultSpec: {
        part: "Drawer.Root",
        children: [
            {
                part: "Drawer.Portal",
                children: [
                    { part: "Drawer.Backdrop" },
                    {
                        part: "Drawer.Popup",
                        children: [{ part: "Drawer.Title" }, { part: "Drawer.Close" }],
                    },
                ],
            },
        ],
    },
    usage: {
        do: [
            "Reach for Drawer when content needs tabs or more than one labelled section — that's what distinguishes it from Modal.",
            "Follow COMPOSITION.md's Header → Tabs → stacked sections layout inside the `edge` variant's Drawer.Popup; each section gets its own label row + divider, matching Figma's Drawer organism.",
            "For the `floating` variant, pass `modal={false}` to Drawer.Root and don't render Drawer.Backdrop — it's a non-blocking panel, the page behind it stays interactive.",
            "Trust Drawer.Popup's built-in viewport clamping (`min(100vw, 480px)` edge, `min(calc(100vw - var(--sk-space-6) * 2), 608px)` floating) — it already stays inside the viewport at any width, no product-level override needed (RESPONSIVE.md §1, Tier A).",
        ],
        dont: [
            "Don't reach for Base UI's own Drawer primitive here — it adds swipe-to-dismiss and snap points neither variant uses; this wraps Dialog instead.",
            "Don't use Drawer for a single short task — that's Modal.",
            "Don't render Drawer.Backdrop with the `floating` variant — it has no backdrop by design (see COMPOSITION.md's overlay decision table).",
        ],
    },
};
