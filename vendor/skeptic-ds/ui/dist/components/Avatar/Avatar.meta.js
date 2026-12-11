export const meta = {
    name: "Avatar",
    description: "A round picture of a person, in four sizes. Shows initials when there is no photo or it fails to load. For anything that isn't a person, use Thumbnail.",
    wraps: "@base-ui/react/avatar",
    category: "display",
    parts: ["Avatar.Root", "Avatar.Image", "Avatar.Fallback"],
    props: {
        size: ["sm", "md", "lg", "xl"],
        color: ["gray", "red", "green", "yellow", "blue", "purple", "pink", "teal", "orange"],
    },
    dataAttributes: [
        "data-slot=avatar",
        "data-slot=avatar-image",
        "data-slot=avatar-fallback",
        "data-size",
        "data-color",
    ],
    componentTokens: [],
    examplesFile: "Avatar.examples.tsx",
    thumbnailExample: "Sizes",
    defaultSpec: {
        part: "Avatar.Root",
        children: [{ part: "Avatar.Image" }, { part: "Avatar.Fallback" }],
    },
    usage: {
        do: [
            "Default size=\"lg\" (40px) matches the List row/Header convention already in use. Reach for size=\"xl\" (56px) for a more prominent, standalone avatar — e.g. a settings or profile page header.",
            "Always include Avatar.Fallback with initials — it only renders once the image fails to load or no src was given, so it's safe to include unconditionally.",
            "Avatar.Root carries role=\"img\" — pass it an aria-label (the person's name) so it has an accessible name whether the real photo or the fallback is showing.",
            "Set color to one of the 8 tag colours (same palette as Badge's tag variant) instead of leaving every fallback tile the same neutral grey — pick pseudo-randomly per person (hashed from their name/id, kept stable), not gray and not reassigned on every render. See COMPOSITION.md's colour rule.",
        ],
        dont: [
            "Don't use a raw Base UI Avatar.Root in product code — this already provides sizing and token-based styling.",
            "Don't reach for Avatar for a client/brand logo, a decorative icon tile, or a status tile — those are never circular in this system; use Thumbnail instead (square, with its own fixed size/color conventions).",
            "Don't set color on an Avatar that's actually showing an uploaded photo — it's purely a fallback-tile fill.",
        ],
    },
};
