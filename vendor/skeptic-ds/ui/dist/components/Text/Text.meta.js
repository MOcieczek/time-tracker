export const meta = {
    name: "Text",
    description: "Body text. Renders a `<span>`; use `render` for another tag, such as `<p>`.",
    wraps: null,
    category: "display",
    parts: ["Text"],
    props: {
        variant: ["body", "muted", "subtle", "danger"],
        size: ["sm", "md", "lg"],
        weight: ["normal", "medium"],
        font: ["sans", "mono"],
    },
    dataAttributes: ["data-slot=text", "data-variant", "data-size", "data-weight", "data-font"],
    componentTokens: [],
    examplesFile: "Text.examples.tsx",
    thumbnailExample: "Variants",
    defaultSpec: { part: "Text" },
    usage: {
        do: [
            "Use for any run of body copy, labels, or captions that isn't a Heading.",
            "Pass `render={<p />}` or `render={<label />}` to change the semantic tag.",
            "Pass `font=\"mono\"` for code inside a sentence. Code that stands on its own is a `Badge` with `variant=\"code\"`.",
        ],
        dont: [
            "Don't use Text for headings — use Heading, which carries real heading levels.",
            "Don't pass raw colors or font sizes via `style` — use `variant`/`size`.",
        ],
    },
};
