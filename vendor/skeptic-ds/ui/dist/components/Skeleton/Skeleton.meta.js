export const meta = {
    name: "Skeleton",
    description: "A grey stand-in for content that is loading, in the shape of what will replace it.",
    wraps: null,
    category: "display",
    parts: [
        "Skeleton",
    ],
    props: {
        shape: ["text", "box", "circle"],
    },
    dataAttributes: [
        "data-slot=skeleton",
        "data-shape",
    ],
    componentTokens: [],
    examplesFile: "Skeleton.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Skeleton" },
    usage: {
        do: [
            "Put a text skeleton inside the same Text or Heading as the real content, so it takes that line height and nothing moves when it loads.",
            "Set `aria-busy` on the region and announce loading once, with a visually hidden `role=\"status\"`.",
        ],
        dont: [
            "Don't show one for a wait under about a second, or for an action the person just started — use Progress or a disabled Button.",
        ],
    },
};
