export const meta = {
    name: "Theme",
    description: "Sets light or dark mode for one part of a page, including the overlays opened from it.",
    wraps: null,
    category: "utility",
    parts: ["Theme"],
    props: {
        mode: ["light", "dark"],
    },
    dataAttributes: ["data-slot=theme", "data-theme"],
    componentTokens: [],
    examplesFile: "Theme.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: { part: "Theme" },
    usage: {
        do: ["Use it for a section that always has its own mode, such as a dark preview on a light page."],
        dont: ["Don't wrap a whole app in it — put `data-theme` on `<html>`, or nothing to follow the system."],
    },
};
