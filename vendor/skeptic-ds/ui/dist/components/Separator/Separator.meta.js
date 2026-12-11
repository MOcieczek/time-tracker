export const meta = {
    name: "Separator",
    description: "A thin line between two groups of content.",
    wraps: "@base-ui/react/separator",
    category: "layout",
    parts: ["Separator"],
    props: { orientation: ["horizontal", "vertical"] },
    dataAttributes: ["data-slot=separator", "data-orientation"],
    componentTokens: [],
    examplesFile: "Separator.examples.tsx",
    thumbnailExample: "Horizontal",
    defaultSpec: { part: "Separator" },
    usage: {
        do: [
            "Use `orientation=\"vertical\"` between groups in a row, such as the buttons in a Toolbar.",
        ],
        dont: [
            "Don't use it inside a Menu — `Menu.Separator` is already inset to match the items.",
        ],
    },
};
