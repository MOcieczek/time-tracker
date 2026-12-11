export const meta = {
    name: "Panel",
    description: "A floating surface that is always open, such as an inspector beside a canvas. For one that opens and closes, use a floating Drawer.",
    wraps: null,
    category: "layout",
    parts: ["Panel"],
    props: {
        "aria-label": "string — a named Panel is announced as a region",
        render: "ReactElement or function",
    },
    dataAttributes: ["data-slot=panel"],
    componentTokens: [],
    examplesFile: "Panel.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Panel" },
    usage: {
        do: [
            "Position Panel through a wrapping element the consumer controls (absolute/fixed + inset, matching Drawer's floating variant's 16px viewport inset, or relative to a canvas's own coordinate space) — Panel itself has no opinion on placement, same as Card.",
            "Compose a header/title, body padding, and a close affordance (if the product wants one) as children via Stack/Heading/Button, same composition-over-configuration approach as Card and Drawer's floating body.",
            "Reach for Panel over Drawer variant=\"floating\" when the surface should persist regardless of outside clicks or Escape — a tool palette, not a transient overlay.",
        ],
        dont: [
            "Don't reach for Panel for anything dismissible by outside click/Escape or that needs a trigger to open — that's Drawer variant=\"floating\" (Dialog-backed, with real open/close state).",
            "Don't add a backdrop behind Panel — it's non-blocking chrome meant to sit alongside interactive content, not above it.",
        ],
    },
};
