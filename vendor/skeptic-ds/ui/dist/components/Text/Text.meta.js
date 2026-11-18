export const meta = {
    name: "Text",
    description: "Inline or block body copy. Renders a <span> by default; use `render` to change the tag (e.g. <p>, <label>).",
    wraps: null,
    parts: ["Text"],
    props: {
        variant: ["body", "muted", "subtle", "danger"],
        size: ["xs", "sm", "md", "lg", "xl"],
        weight: ["normal", "medium", "semibold"],
    },
    dataAttributes: ["data-slot=text", "data-variant", "data-size", "data-weight"],
    componentTokens: [],
    examplesFile: "Text.examples.tsx",
    usage: {
        do: [
            "Use for any run of body copy, labels, or captions that isn't a Heading.",
            "Pass `render={<p />}` or `render={<label />}` to change the semantic tag.",
        ],
        dont: [
            "Don't use Text for headings — use Heading, which carries real heading levels.",
            "Don't pass raw colors or font sizes via `style` — use `variant`/`size`.",
        ],
    },
};
