export const meta = {
    name: "LinkButton",
    description: "A link that looks like a Button, for going to another page or place.",
    wraps: null,
    category: "navigation",
    parts: ["LinkButton"],
    props: {
        href: "string",
        render: "ReactElement — a router's own link component",
        variant: ["default", "secondary", "outline", "ghost"],
        size: ["sm", "md"],
        icon: "boolean (default false) — square, icon-only",
        label: "string (required when icon is true)",
    },
    dataAttributes: ["data-slot=button", "data-variant", "data-size", "data-icon"],
    componentTokens: [],
    examplesFile: "LinkButton.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "LinkButton" },
    usage: {
        do: [
            "Use it when activating the control changes the page or the address.",
            "Pass a router's link through `render`, e.g. `render={<Link to=\"/settings\" />}`.",
        ],
        dont: [
            "Don't use it to do something on the current page (save, open, delete) — that's a Button.",
            "Don't use it for something destructive. Following a link never deletes anything; a Button does, after asking.",
            "Don't use it for a link inside a sentence; use a plain link there.",
        ],
    },
};
