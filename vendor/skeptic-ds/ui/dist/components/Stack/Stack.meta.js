export const meta = {
    name: "Stack",
    description: "A flex layout primitive for spacing a row or column of children using Skeptic DS space tokens — never raw gap/margin values.",
    wraps: null,
    parts: ["Stack"],
    props: {
        direction: ["row", "column"],
        gap: ["0", "1", "2", "3", "4", "5", "6", "7", "8"],
        align: ["start", "center", "end", "stretch", "baseline"],
        justify: ["start", "center", "end", "between", "around", "evenly"],
        wrap: "boolean",
    },
    dataAttributes: ["data-slot=stack", "data-direction", "data-gap", "data-align", "data-justify", "data-wrap"],
    componentTokens: [],
    examplesFile: "Stack.examples.tsx",
    usage: {
        do: ["Use Stack instead of ad-hoc flex CSS for spacing rows/columns of components."],
        dont: ["Don't pass a raw pixel gap via `style` — pick the closest space-scale step."],
    },
};
