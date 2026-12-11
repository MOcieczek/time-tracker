export const meta = {
    name: "Sidebar",
    description: "An app's main navigation, down the side of the screen: a switcher at the top, links in a Nav, and the person's account at the bottom.",
    wraps: null,
    category: "navigation",
    parts: ["Sidebar.Root", "Sidebar.Header", "Sidebar.Content", "Sidebar.Footer", "Sidebar.Button"],
    props: {
        "Sidebar.Button media": "ReactNode (optional) — a Thumbnail or an Avatar before the label",
        "Sidebar.Button indicator": "\"chevron\" (default, after the label: switch to something else) | \"dots\" (at the far end: actions)",
    },
    dataAttributes: [
        "data-slot=sidebar",
        "data-slot=sidebar-header",
        "data-slot=sidebar-content",
        "data-slot=sidebar-footer",
        "data-slot=sidebar-button",
        "data-indicator",
    ],
    componentTokens: [],
    examplesFile: "Sidebar.examples.tsx",
    thumbnailExample: "Default",
    usage: {
        do: [
            "Put it in a container with a height, such as the window's. The links scroll when they don't fit; the switcher and the account stay.",
            "Open a Menu from Sidebar.Button: `<Menu.Trigger render={<Sidebar.Button media={…} />}>`. In a switcher, give each Menu.RadioItem `closeOnClick`.",
            "Use a `md` Thumbnail in the header and a `sm` Avatar in the footer.",
            "Put less used links, like help and feedback, in a second Nav.Root in Sidebar.Content. It sits at the bottom. Give each Nav its own `aria-label`.",
            "If people can hide the sidebar, show a button on the page to bring it back.",
            "On a phone, open it from a button in the TopBar, inside a Drawer.",
        ],
        dont: [
            "Don't use it for the sections of one page, such as settings. That's a Nav on its own.",
            "Don't repeat the switcher or the account in a TopBar on the same screen.",
        ],
    },
};
