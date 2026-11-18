export const meta = {
    name: "Search",
    description: "A search input with a leading magnifying-glass icon — matches Figma's Search atom. Adapted to this system's filled-input language (`Input`/`TextField`'s rest/hover/focus box styling) instead of Figma's header-specific borderless-until-focused treatment, so it looks consistent with every other field in the system.",
    wraps: null,
    parts: ["Search"],
    props: {
        label: "string",
    },
    dataAttributes: ["data-slot=search", "data-slot=search-input", "data-disabled"],
    componentTokens: [],
    examplesFile: "Search.examples.tsx",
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
