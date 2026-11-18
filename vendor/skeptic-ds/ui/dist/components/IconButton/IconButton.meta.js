export const meta = {
    name: "IconButton",
    description: "A square, icon-only Button. Requires `label` for an accessible name, since the icon alone conveys nothing to assistive tech.",
    wraps: "@base-ui/react/button",
    parts: ["IconButton"],
    props: {
        variant: ["default", "secondary", "outline", "ghost", "destructive"],
        size: ["sm", "md", "lg"],
        label: "string (required)",
    },
    dataAttributes: ["data-slot=icon-button", "data-variant", "data-size", "data-disabled"],
    componentTokens: [],
    examplesFile: "IconButton.examples.tsx",
    usage: {
        do: ["Always pass `label` — it becomes the button's aria-label."],
        dont: [
            "Don't put visible text inside an IconButton — if the action needs a label, use Button instead.",
        ],
    },
};
