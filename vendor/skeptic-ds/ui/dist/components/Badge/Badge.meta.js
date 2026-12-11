export const meta = {
    name: "Badge",
    description: "A small label that can't be clicked. `tag` tints the whole label and `dot` puts a coloured dot before it. Either can code anything by colour: a category, a project, a state. `code` and `code-outline` set a name or a value as in code. For something to click, use Chip.",
    wraps: null,
    category: "display",
    parts: ["Badge"],
    props: {
        variant: ["default", "secondary", "outline", "destructive", "tag", "dot", "code", "code-outline"],
        color: ["gray", "red", "green", "yellow", "blue", "purple", "pink", "teal", "orange"],
        icon: "ReactNode",
    },
    dataAttributes: ["data-slot=badge", "data-variant", "data-color", "data-slot=badge-dot"],
    componentTokens: [],
    examplesFile: "Badge.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Badge" },
    usage: {
        do: [
            "Use `color` to tell any kind of thing apart: categories, projects, owners, states. The same thing keeps the same colour everywhere.",
            "Pick the look by weight, not by meaning: variant=\"tag\" is a tinted pill that stands out, variant=\"dot\" a dot and plain text that sits quietly in a row or table.",
            "Use default/secondary/destructive/outline for a plain count or label pill with no colour-coding (e.g. a notification count, a generic \"New\" marker).",
            "Show the same kind of code the same way everywhere, e.g. names as `code` and their values as `code-outline`. Inside a sentence, use `Text` with `font=\"mono\"`.",
        ],
        dont: [
            "Don't use Badge for anything clickable or removable — reach for Chip instead (onClick, onRemove, selected).",
            "Don't use one colour for two meanings on the same screen, such as green for both a category and a finished state.",
        ],
    },
};
