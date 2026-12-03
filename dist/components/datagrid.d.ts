import * as React from "react";
export interface GridSort {
    id: string;
    dir: "asc" | "desc";
}
export interface GridFilter {
    id: string;
    value: unknown;
}
export type GridFilterRenderer = (props: {
    value: unknown;
    onChange: (value: unknown) => void;
    label: string;
}) => React.ReactNode;
export interface GridColumn<T> {
    id: string;
    header: React.ReactNode;
    cell: (row: T) => React.ReactNode;
    accessor?: (row: T) => unknown;
    sortable?: boolean;
    filter?: "text" | "select" | "range" | GridFilterRenderer;
    /** Options of a `select` filter; needed in `manual` mode, where the loaded page is not the whole data set. */
    filterOptions?: string[];
    numeric?: boolean;
    width?: number;
    minWidth?: number;
    hideable?: boolean;
    pin?: "start";
    /** Let rich cell content (chips, badges) wrap onto several lines; the row grows instead of clipping. */
    wrap?: boolean;
    /** Upper bound for double-click auto-fit. Default 640. */
    maxWidth?: number;
}
/** Same shape idea as the shared menu model (U4); kept local until that lands. */
export interface GridMenuItem {
    id: string;
    label: React.ReactNode;
    icon?: React.ReactNode;
    danger?: boolean;
    disabled?: boolean;
    separatorBefore?: boolean;
    onSelect: () => void;
}
export type GridDensity = "compact" | "default";
export interface GridLabels {
    selectAll?: string;
    selectRow?: string;
    actions?: string;
    expand?: string;
    collapse?: string;
    resize?: string;
    columns?: string;
    density?: string;
    compact?: string;
    comfortable?: string;
    search?: string;
    clearSelection?: string;
    selectedCount?: (n: number) => string;
    empty?: string;
    filter?: string;
    retry?: string;
    rowsPerPage?: string;
    loadingData?: string;
    refreshing?: string;
    loadFailed?: string;
    results?: (from: number, to: number, total: number) => string;
    resultsUnknown?: (from: number, to: number) => string;
    page?: (page: number) => string;
}
/** Page state of a server-driven grid; renders the footer (summary, page size, previous/next). */
export interface GridPagination {
    /** 1-based. */
    page: number;
    pageSize: number;
    /** Total rows on the server; leave out for cursor/unknown-total APIs. */
    total?: number;
    pageSizes?: number[];
    /** With an unknown `total`: whether a next page exists. */
    hasNext?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
}
export interface DataGridProps<T> {
    columns: GridColumn<T>[];
    rows: T[];
    rowId: (row: T) => string;
    label: string;
    sort?: GridSort[];
    onSortChange?: (sort: GridSort[]) => void;
    selected?: string[];
    onSelectedChange?: (ids: string[]) => void;
    /** Show the checkbox column. Implied by `selected`, `onSelectedChange` and `bulkActions`. */
    selectable?: boolean;
    columnVisibility?: Record<string, boolean>;
    onColumnVisibilityChange?: (v: Record<string, boolean>) => void;
    columnOrder?: string[];
    onColumnOrderChange?: (order: string[]) => void;
    columnSizing?: Record<string, number>;
    onColumnSizingChange?: (s: Record<string, number>) => void;
    filters?: GridFilter[];
    onFiltersChange?: (f: GridFilter[]) => void;
    search?: string;
    onSearchChange?: (q: string) => void;
    /**
     * Server-side: the grid only emits sort/filter/search state and renders `rows` as given. Rows stay visible
     * (dimmed, `aria-busy`) while `loading` and after an `error`, so a refetch never blanks the table.
     */
    manual?: boolean;
    /** Total rows on the server (`aria-rowcount`); defaults to `pagination.total`, else unknown (-1). */
    rowCount?: number;
    pagination?: GridPagination;
    /** Shows a retry button in the error row. */
    onRetry?: () => void;
    /** Default: on above 200 rows. */
    virtual?: boolean | {
        rowHeight: number;
        overscan?: number;
    };
    density?: GridDensity;
    onDensityChange?: (d: GridDensity) => void;
    stickyHeader?: boolean;
    stickyFirstColumn?: boolean;
    /** Scroll viewport height (px or CSS length). Default 480 when sticky/virtual. */
    height?: number | string;
    onRowActivate?: (row: T) => void;
    rowActions?: (row: T) => GridMenuItem[];
    renderExpanded?: (row: T) => React.ReactNode;
    bulkActions?: (ids: string[]) => React.ReactNode;
    toolbar?: React.ReactNode;
    loading?: boolean;
    error?: React.ReactNode;
    empty?: React.ReactNode;
    /** Persists visibility/order/sizing/density in localStorage under this key. */
    viewKey?: string;
    labels?: GridLabels;
    className?: string;
    /** @internal used by TreeTable */
    gridRole?: "grid" | "treegrid";
    /** @internal */
    getRowProps?: (row: T) => React.HTMLAttributes<HTMLDivElement>;
    /** @internal called before default key handling; call preventDefault() to take over */
    onRowKeyDown?: (e: React.KeyboardEvent, row: T) => void;
}
export declare function GridSearch({ className, placeholder }: {
    className?: string;
    placeholder?: string;
}): React.JSX.Element;
export declare function GridDensityToggle(): React.JSX.Element;
export declare function GridColumnsMenu(): React.JSX.Element;
export declare function DataGrid<T>(props: DataGridProps<T>): React.JSX.Element;
