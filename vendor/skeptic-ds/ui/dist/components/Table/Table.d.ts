import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export type TableAlign = "start" | "end";
export type TableSort = "ascending" | "descending" | "none";
export interface TableRootProps extends React.ComponentProps<"table"> {
    /** Accessible name. Use `aria-labelledby` instead when a heading names the table. */
    "aria-label"?: string;
}
export type TableHeaderProps = useRender.ComponentProps<"thead">;
export type TableBodyProps = useRender.ComponentProps<"tbody">;
export interface TableRowProps extends useRender.ComponentProps<"tr"> {
    /** Fills the row, e.g. when its checkbox is ticked. @default false */
    selected?: boolean;
}
export interface TableHeaderCellProps extends Omit<useRender.ComponentProps<"th">, "align"> {
    /** `end` for numbers. @default "start" */
    align?: TableAlign;
    /** How the rows are sorted by this column. Set it, with `onSort`, on every sortable one. */
    sort?: TableSort;
    /** Makes the label a button that calls this. Sorting the rows is up to you. */
    onSort?: () => void;
}
export interface TableCellProps extends Omit<useRender.ComponentProps<"td">, "align"> {
    /** `end` for numbers, which also makes their digits line up. @default "start" */
    align?: TableAlign;
}
/** Rows and columns to compare. For rows that are only a title and a few details, use `ListItem`. */
export declare const Table: {
    Root: React.ForwardRefExoticComponent<Omit<TableRootProps, "ref"> & React.RefAttributes<HTMLTableElement>>;
    Header: React.ForwardRefExoticComponent<Omit<TableHeaderProps, "ref"> & React.RefAttributes<HTMLTableSectionElement>>;
    Body: React.ForwardRefExoticComponent<Omit<TableBodyProps, "ref"> & React.RefAttributes<HTMLTableSectionElement>>;
    Row: React.ForwardRefExoticComponent<Omit<TableRowProps, "ref"> & React.RefAttributes<HTMLTableRowElement>>;
    HeaderCell: React.ForwardRefExoticComponent<Omit<TableHeaderCellProps, "ref"> & React.RefAttributes<HTMLTableCellElement>>;
    Cell: React.ForwardRefExoticComponent<Omit<TableCellProps, "ref"> & React.RefAttributes<HTMLTableCellElement>>;
};
//# sourceMappingURL=Table.d.ts.map