export const meta = {
    name: "Card",
    description: "A bordered container for one item, without a shadow. Card.Media puts an image against the card's edges, across the top or down one side; Card.Content groups the title, description and meta text.",
    wraps: null,
    category: "layout",
    parts: ["Card.Root", "Card.Media", "Card.Content", "Card.Title", "Card.Description", "Card.Meta"],
    props: {
        radius: ["xl", "xxl"],
        orientation: ["vertical", "horizontal"],
    },
    dataAttributes: [
        "data-slot=card",
        "data-slot=card-media",
        "data-slot=card-content",
        "data-slot=card-title",
        "data-slot=card-description",
        "data-slot=card-meta",
        "data-radius",
        "data-orientation",
    ],
    componentTokens: [],
    // Card.Media's tint uses the semantic --sk-color-media-overlay.
    examplesFile: "Card.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Card.Root" },
    usage: {
        do: [
            "Default radius=\"xxl\" for a card resting directly on the page canvas (a Dashboard flat card grid). Use radius=\"xl\" for a card nested one level inside another surface (a floating Drawer's body) — one radius weight down, same recipe otherwise (COMPOSITION.md §3).",
            "Compose Card.Root's children with Stack/Text/Heading/Icon like any other container — Card only supplies the border/radius/padding/background, not an internal layout contract.",
            "For an article/feed-style card with a large lead image, make Card.Media the first child of Card.Root and put an Image with a src (radius=\"none\") inside it, sized via a fixed height on Card.Media itself — Card.Media handles the edge-to-edge bleed and top-corner rounding so Image doesn't have to.",
            "Put the card's text in Card.Content — Card.Title, then Card.Description, then Card.Meta (a byline, link or date) — so it gets the card's type styles and 8px spacing. Footer content (a row of ghost Buttons, a row of tag Badges) goes after it as further Card.Root children.",
            "Use orientation=\"horizontal\" for a link preview or compact list-style card: Card.Media first, with a fixed width (e.g. 152px), then Card.Content. radius=\"xl\" suits this smaller card.",
            "Change Card.Title's heading level through render (e.g. render={<h2 />}) to fit the page outline.",
        ],
        dont: [
            "Don't add a shadow or elevate a Card with inline styles — a flat card uses a border only, never a shadow; shadow is reserved for surfaces that float above the page's own stacking context (Modal/Popover/Drawer, COMPOSITION.md §3).",
            "Don't reach for Card for an overlay surface (Modal/Popover/Drawer) — those are page-blocking or anchored takeovers with their own components; Card is for content that rests on the page.",
            "Don't put an Image inside Card.Root directly without Card.Media — it'll sit inset by the card's own padding instead of bleeding to the edges.",
            "Don't style card text with Heading/Text inside a Card — use Card.Title/Card.Description/Card.Meta so every card shares the same typography.",
        ],
    },
};
