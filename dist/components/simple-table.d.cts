import * as React from "react";
import { type PaginationProps } from "./data.cjs";
export type SortDirection = "asc" | "desc";
export interface SortState {
    id: string;
    direction: SortDirection;
}
export interface SimpleTableColumn<T> {
    id: string;
    header: React.ReactNode;
    /** Plain-text header used in the sort button's accessible name; defaults to `header` when it is a string. */
    headerText?: string;
    /** Cell renderer; defaults to `row[id]`. */
    cell?: (row: T, index: number) => React.ReactNode;
    align?: "start" | "center" | "end";
    /** Any CSS width (e.g. `8rem`, `20%`); keep it below the container on small screens. */
    width?: string | number;
    sortable?: boolean;
    /** Extra classes for the th and td. */
    className?: string;
    /** Renders the cell as the row header (`th scope="row"`). */
    rowHeader?: boolean;
}
export interface SimpleTableProps<T> {
    columns: SimpleTableColumn<T>[];
    rows: T[];
    getRowId: (row: T) => string;
    /** Controlled sort; `null` = unsorted. Sorting is the caller's job: reorder `rows` in `onSortChange`. */
    sort?: SortState | null;
    /** Cycles asc → desc → none on repeated activation. */
    onSortChange?: (sort: SortState | null) => void;
    /** Shows a checkbox column. Pass `selected` + `onSelectedChange` to control it. */
    selectable?: boolean;
    selected?: string[];
    onSelectedChange?: (ids: string[]) => void;
    /** Accessible row name used in "Select …". */
    getRowLabel?: (row: T) => string;
    /** Trailing actions cell for each row (buttons, a menu trigger, …). */
    rowActions?: (row: T) => React.ReactNode;
    density?: "dense" | "comfortable";
    stickyHeader?: boolean;
    /** Max height of the scroll area (CSS length); needed for `stickyHeader` to have effect vertically. */
    maxHeight?: string;
    loading?: boolean;
    /** Skeleton rows while loading. Default 5. */
    loadingRows?: number;
    /** Shown when there are no rows. */
    empty?: React.ReactNode;
    caption?: React.ReactNode;
    /** Keeps the caption for screen readers only. */
    captionHidden?: boolean;
    /** Footer pagination, rendered with the kit's `Pagination`. */
    pagination?: PaginationProps;
    /** Accessible name for the table when there is no caption. */
    "aria-label"?: string;
    className?: string;
}
export declare function SimpleTable<T>({ columns, rows, getRowId, sort, onSortChange, selectable, selected, onSelectedChange, getRowLabel, rowActions, density, stickyHeader, maxHeight, loading, loadingRows, empty, caption, captionHidden, pagination, className, ...rest }: SimpleTableProps<T>): React.JSX.Element;
