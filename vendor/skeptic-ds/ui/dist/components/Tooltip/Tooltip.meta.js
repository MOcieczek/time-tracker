export const meta = {
    name: "Tooltip",
    description: "A short text hint shown when its trigger is hovered or focused. Can have a title, secondary text below it, and a detail beside it.",
    wraps: "@base-ui/react/tooltip",
    category: "overlay",
    parts: ["Tooltip.Root", "Tooltip.Trigger", "Tooltip.Portal", "Tooltip.Positioner", "Tooltip.Popup", "Tooltip.Title", "Tooltip.Description", "Tooltip.Detail"],
    props: {
        "Tooltip.Root open": "boolean (controlled)",
        "Tooltip.Trigger delay": "number — ms before opening (default 600)",
        "Tooltip.Trigger render": "ReactElement, e.g. an icon Button",
        "Tooltip.Positioner side": ["top", "bottom", "left", "right"],
        "Tooltip.Positioner sideOffset": "number (default 0)",
    },
    dataAttributes: ["data-slot=tooltip-trigger", "data-slot=tooltip-positioner", "data-slot=tooltip-popup", "data-slot=tooltip-title", "data-slot=tooltip-description", "data-slot=tooltip-detail"],
    componentTokens: ["--sk-color-surface-contrast", "--sk-color-fg-on-contrast", "--sk-z-index-popover"],
    examplesFile: "Tooltip.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: {
        part: "Tooltip.Root",
        children: [
            { part: "Tooltip.Trigger" },
            {
                part: "Tooltip.Portal",
                children: [{ part: "Tooltip.Positioner", children: [{ part: "Tooltip.Popup" }] }],
            },
        ],
    },
    usage: {
        do: [
            "Put one short line straight in `Tooltip.Popup`. For more, add a `Tooltip.Title` with a `Tooltip.Description` for each line below it.",
            "Make an existing control the trigger: `<Tooltip.Trigger render={<Button />}>`.",
            "Still give an icon-only trigger its own `label` — the tooltip is a visual hint, not its accessible name.",
        ],
        dont: [
            "Don't put information someone needs to finish a task in a tooltip — touch users never see it. Use `Field.Description`.",
            "Don't put links or buttons inside — use Popover.",
        ],
    },
};
