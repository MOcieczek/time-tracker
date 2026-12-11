export const meta = {
    name: "TopBar",
    description: "The bar across the top of an app, in three parts. The center lines up with the page content below; on a narrow screen it moves to its own row.",
    wraps: null,
    category: "layout",
    parts: ["TopBar.Root", "TopBar.Leading", "TopBar.Center", "TopBar.Trailing"],
    props: {
        "TopBar.Root render": "ReactElement — defaults to a <header>",
    },
    dataAttributes: [
        "data-slot=top-bar",
        "data-slot=top-bar-leading",
        "data-slot=top-bar-center",
        "data-slot=top-bar-trailing",
    ],
    componentTokens: [],
    examplesFile: "TopBar.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: {
        part: "TopBar.Root",
        children: [{ part: "TopBar.Leading" }, { part: "TopBar.Center" }, { part: "TopBar.Trailing" }],
    },
    usage: {
        do: [
            "Put a Thumbnail.Root (brand mark) plus a name/subtitle Stack inside TopBar.Leading, before TopBar.Center — same flat children recipe as everywhere else in this system; TopBar.Leading only supplies the gap and keeps the cluster from stretching.",
            "When people can switch between e.g. workspaces without leaving the page, put a ghost Button that opens a Menu.RadioGroup in place of the name, with no subtitle — see the WithSwitch example.",
            "Put either Search or a Tabs-like control inside TopBar.Center — both are valid center-slot occupants depending on the screen, and TopBar.Center doesn't lock to either, so any other content works too. Give the child style={{ width: \"100%\" }} to fill the slot's full, page-aligned width (COMPOSITION.md §4); a narrower child just centers within it instead.",
            "Put either a single Avatar.Root profile avatar, or secondary outline Buttons + a vertical Separator + one primary Button, inside TopBar.Trailing — the two trailing patterns COMPOSITION.md §4 documents (Dashboard/Settings vs. the generic Header organism).",
            "Render TopBar.Root as-is (a <header> landmark) on every page — it's identical across screens per COMPOSITION.md §4, so don't parametrize its width or padding per page.",
        ],
        dont: [
            "Don't give TopBar.Root its own background color or shadow — it sits directly on the page's own background (--sk-color-bg-subtle), with no surface of its own.",
            "Don't put more than one block of content directly in TopBar.Center expecting them to lay out side by side — it's a single centered slot, not a row; wrap multiple children in a Stack first if a screen genuinely needs that.",
            "Don't reach for TopBar for anything other than the one page-level top bar — it's not a generic three-column layout primitive; use Stack directly for that.",
        ],
    },
};
