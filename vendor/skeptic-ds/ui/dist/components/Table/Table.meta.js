export const meta = {
    name: "Table",
    description: "Rows and columns to compare, with optional sorting and selection. Scrolls sideways inside its own container when it doesn't fit.",
    wraps: null,
    category: "display",
    parts: ["Table.Root", "Table.Header", "Table.Body", "Table.Row", "Table.HeaderCell", "Table.Cell"],
    props: {
        "Table.Root aria-label": "string — or aria-labelledby, one of the two",
        "Table.Row selected": "boolean (default false)",
        "Table.HeaderCell align": ["start", "end"],
        "Table.HeaderCell sort": ["ascending", "descending", "none"],
        "Table.HeaderCell onSort": "() => void — makes the label a button",
        "Table.Cell align": ["start", "end"],
    },
    dataAttributes: [
        "data-slot=table-container",
        "data-slot=table",
        "data-slot=table-header",
        "data-slot=table-body",
        "data-slot=table-row",
        "data-slot=table-header-cell",
        "data-slot=table-sort",
        "data-slot=table-cell",
        "data-align",
        "data-sort",
        "data-selected",
    ],
    componentTokens: [],
    examplesFile: "Table.examples.tsx",
    thumbnailExample: "Default",
    defaultSpec: {
        part: "Table.Root",
        children: [
            {
                part: "Table.Header",
                children: [{ part: "Table.Row", children: [{ part: "Table.HeaderCell", count: 3 }] }],
            },
            {
                part: "Table.Body",
                children: [{ part: "Table.Row", count: 3, children: [{ part: "Table.Cell", count: 3 }] }],
            },
        ],
    },
    usage: {
        do: [
            'Put it in a Canvas with `width="wide"`.',
            'Set `align="end"` on number columns, on both the header and the cells.',
            "Show EmptyState in one cell that spans every column when there are no rows.",
        ],
        dont: [
            "Don't use for rows that are only a title and a few details — that's ListItem.",
            "Don't make a whole row clickable. Put a link or a Button in it.",
        ],
    },
};
