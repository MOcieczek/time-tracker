import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Badge } from "../Badge/Badge.js";
import { Checkbox } from "../Checkbox/Checkbox.js";
import { EmptyState } from "../EmptyState/EmptyState.js";
import { Table } from "./Table.js";
const rows = [
    { name: "Row title 1", detail: "Detail 1", value: 10 },
    { name: "Row title 2", detail: "Detail 2", value: 250 },
    { name: "Row title 3", detail: "Detail 3", value: 75 },
];
export function Default() {
    return (_jsxs(Table.Root, { "aria-label": "Table title", children: [_jsx(Table.Header, { children: _jsxs(Table.Row, { children: [_jsx(Table.HeaderCell, { children: "Title" }), _jsx(Table.HeaderCell, { children: "Detail" }), _jsx(Table.HeaderCell, { children: "Status" }), _jsx(Table.HeaderCell, { align: "end", children: "Value" })] }) }), _jsx(Table.Body, { children: rows.map(({ name, detail, value }) => (_jsxs(Table.Row, { children: [_jsx(Table.Cell, { children: name }), _jsx(Table.Cell, { children: detail }), _jsx(Table.Cell, { children: _jsx(Badge, { variant: "dot", color: "green", children: "Status" }) }), _jsx(Table.Cell, { align: "end", children: value })] }, name))) })] }));
}
export function Sortable() {
    const [sort, setSort] = React.useState("ascending");
    const sorted = [...rows].sort((a, b) => (sort === "descending" ? b.value - a.value : a.value - b.value));
    return (_jsxs(Table.Root, { "aria-label": "Table title", children: [_jsx(Table.Header, { children: _jsxs(Table.Row, { children: [_jsx(Table.HeaderCell, { children: "Title" }), _jsx(Table.HeaderCell, { align: "end", sort: sort, onSort: () => setSort(sort === "ascending" ? "descending" : "ascending"), children: "Value" })] }) }), _jsx(Table.Body, { children: sorted.map(({ name, value }) => (_jsxs(Table.Row, { children: [_jsx(Table.Cell, { children: name }), _jsx(Table.Cell, { align: "end", children: value })] }, name))) })] }));
}
export function Selectable() {
    const [selected, setSelected] = React.useState([rows[0].name]);
    return (_jsxs(Table.Root, { "aria-label": "Table title", children: [_jsx(Table.Header, { children: _jsxs(Table.Row, { children: [_jsx(Table.HeaderCell, { style: { width: 0 }, children: _jsx(Checkbox, { "aria-label": "Select all", checked: selected.length === rows.length, indeterminate: selected.length > 0 && selected.length < rows.length, onCheckedChange: (checked) => setSelected(checked ? rows.map(({ name }) => name) : []) }) }), _jsx(Table.HeaderCell, { children: "Title" }), _jsx(Table.HeaderCell, { children: "Detail" })] }) }), _jsx(Table.Body, { children: rows.map(({ name, detail }) => (_jsxs(Table.Row, { selected: selected.includes(name), children: [_jsx(Table.Cell, { children: _jsx(Checkbox, { "aria-label": `Select ${name}`, checked: selected.includes(name), onCheckedChange: (checked) => setSelected((names) => (checked ? [...names, name] : names.filter((n) => n !== name))) }) }), _jsx(Table.Cell, { children: name }), _jsx(Table.Cell, { children: detail })] }, name))) })] }));
}
export function Empty() {
    return (_jsxs(Table.Root, { "aria-label": "Table title", children: [_jsx(Table.Header, { children: _jsxs(Table.Row, { children: [_jsx(Table.HeaderCell, { children: "Title" }), _jsx(Table.HeaderCell, { children: "Detail" })] }) }), _jsx(Table.Body, { children: _jsx(Table.Row, { children: _jsx(Table.Cell, { colSpan: 2, children: _jsx(EmptyState, { title: "Empty state title", description: "Empty state description" }) }) }) })] }));
}
