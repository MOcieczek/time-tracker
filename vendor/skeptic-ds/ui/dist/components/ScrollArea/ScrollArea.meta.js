export const meta = {
    name: "ScrollArea",
    description: "A scroll container with a slim, styled scrollbar.",
    wraps: "@base-ui/react/scroll-area",
    category: "utility",
    parts: ["ScrollArea.Root", "ScrollArea.Viewport", "ScrollArea.Scrollbar", "ScrollArea.Thumb"],
    props: { orientation: ["vertical", "horizontal"] },
    dataAttributes: ["data-slot=scroll-area", "data-slot=scroll-area-viewport", "data-slot=scroll-area-scrollbar", "data-slot=scroll-area-thumb", "data-orientation"],
    componentTokens: [],
    examplesFile: "ScrollArea.examples.tsx",
    thumbnailExample: "Vertical",
    defaultSpec: {
        part: "ScrollArea.Root",
        children: [
            { part: "ScrollArea.Viewport" },
            { part: "ScrollArea.Scrollbar", children: [{ part: "ScrollArea.Thumb" }] },
        ],
    },
    usage: {
        do: [
            "Give `ScrollArea.Root` a height (or a width, to scroll sideways) — it has none of its own.",
        ],
        dont: [
            "Don't wrap Modal, Drawer, Panel or Canvas content in one — those already scroll.",
        ],
    },
};
