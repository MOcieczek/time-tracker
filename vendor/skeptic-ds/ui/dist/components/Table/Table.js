"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { ArrowDown, ArrowUp } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import styles from "./Table.module.css";
/**
 * A table that scrolls sideways inside its own container when it doesn't fit.
 * `className` and `style` apply to that container, every other prop to the `<table>`.
 */
const TableRoot = React.forwardRef(function TableRoot({ className, style, "aria-label": label, "aria-labelledby": labelledBy, ...otherProps }, ref) {
    const containerRef = React.useRef(null);
    const [scrolls, setScrolls] = React.useState(false);
    // Only a container that scrolls should be a tab stop.
    React.useEffect(() => {
        const container = containerRef.current;
        if (!container || typeof ResizeObserver === "undefined")
            return;
        const observer = new ResizeObserver(() => {
            setScrolls(container.scrollWidth > container.clientWidth);
        });
        observer.observe(container);
        observer.observe(container.firstElementChild);
        return () => observer.disconnect();
    }, []);
    return (_jsx("div", { ref: containerRef, className: [styles.Container, className].filter(Boolean).join(" "), style: style, "data-slot": "table-container", ...(scrolls
            ? { tabIndex: 0, role: "region", "aria-label": label, "aria-labelledby": labelledBy }
            : undefined), children: _jsx("table", { ref: ref, className: styles.Table, "data-slot": "table", "aria-label": label, "aria-labelledby": labelledBy, ...otherProps }) }));
});
const TableHeader = React.forwardRef(function TableHeader({ render, ...otherProps }, ref) {
    return useRender({
        defaultTagName: "thead",
        render,
        ref,
        props: mergeProps({ className: styles.Header, "data-slot": "table-header" }, otherProps),
    });
});
const TableBody = React.forwardRef(function TableBody({ render, ...otherProps }, ref) {
    return useRender({
        defaultTagName: "tbody",
        render,
        ref,
        props: mergeProps({ className: styles.Body, "data-slot": "table-body" }, otherProps),
    });
});
const TableRow = React.forwardRef(function TableRow({ render, selected = false, ...otherProps }, ref) {
    const defaultProps = {
        className: styles.Row,
        "data-slot": "table-row",
        "data-selected": selected ? "" : undefined,
    };
    return useRender({
        defaultTagName: "tr",
        render,
        ref,
        props: mergeProps(defaultProps, otherProps),
    });
});
const TableHeaderCell = React.forwardRef(function TableHeaderCell({ render, align = "start", sort, onSort, children, ...otherProps }, ref) {
    const defaultProps = {
        scope: "col",
        className: styles.HeaderCell,
        "data-slot": "table-header-cell",
        "data-align": align,
        "data-sort": sort,
        "aria-sort": sort,
        children: onSort ? (_jsxs("button", { type: "button", className: styles.Sort, "data-slot": "table-sort", onClick: onSort, children: [children, _jsx(Icon, { size: "sm", className: styles.SortIcon, children: sort === "descending" ? _jsx(ArrowDown, {}) : _jsx(ArrowUp, {}) })] })) : (children),
    };
    return useRender({
        defaultTagName: "th",
        render,
        ref,
        props: mergeProps(defaultProps, otherProps),
    });
});
const TableCell = React.forwardRef(function TableCell({ render, align = "start", ...otherProps }, ref) {
    const defaultProps = {
        className: styles.Cell,
        "data-slot": "table-cell",
        "data-align": align,
    };
    return useRender({
        defaultTagName: "td",
        render,
        ref,
        props: mergeProps(defaultProps, otherProps),
    });
});
/** Rows and columns to compare. For rows that are only a title and a few details, use `ListItem`. */
export const Table = {
    Root: TableRoot,
    Header: TableHeader,
    Body: TableBody,
    Row: TableRow,
    HeaderCell: TableHeaderCell,
    Cell: TableCell,
};
