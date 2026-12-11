export const meta = {
    name: "Search",
    description: "A search input, with its icon. The label is for screen readers only.",
    wraps: null,
    category: "input",
    parts: ["Search"],
    props: {
        label: "string",
    },
    dataAttributes: ["data-slot=search", "data-slot=search-input", "data-disabled (on the input)"],
    componentTokens: [],
    examplesFile: "Search.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Search" },
    usage: {
        do: [
            "Always pass `label` — it sets the accessible name since there's no visible `<label>` element.",
            "Pass `placeholder` for the visible hint text (e.g. \"Search plan, customers, templates\").",
        ],
        dont: [
            "Don't use this for a results-dropdown/command-palette pattern — this component is the input only; compose your own results panel beside it.",
        ],
    },
};
