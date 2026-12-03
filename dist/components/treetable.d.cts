import * as React from "react";
import { type DataGridProps, type GridColumn, type GridSort } from "./datagrid.cjs";
export interface TreeTableNode<T> {
    id: string;
    data: T;
    children?: TreeTableNode<T>[];
}
export interface TreeTableProps<T> extends Omit<DataGridProps<T>, "rows" | "rowId" | "manual" | "renderExpanded" | "gridRole" | "getRowProps" | "onRowKeyDown" | "onRowActivate" | "rowActions" | "bulkActions" | "columns" | "filters" | "onFiltersChange" | "sort" | "onSortChange"> {
    nodes: TreeTableNode<T>[];
    columns: GridColumn<T>[];
    expanded?: string[];
    defaultExpanded?: string[];
    onExpandedChange?: (ids: string[]) => void;
    /** Column that carries the indent and toggle. Default: first column. */
    treeColumn?: string;
    /** Indent per level in px. */
    indent?: number;
    sort?: GridSort[];
    onSortChange?: (sort: GridSort[]) => void;
    onRowActivate?: (row: T) => void;
    rowActions?: DataGridProps<T>["rowActions"];
    bulkActions?: DataGridProps<T>["bulkActions"];
}
/** Data grid with expandable hierarchy (§4.30): `role="treegrid"`, sorting applies per sibling group. */
export declare function TreeTable<T>({ nodes, columns, expanded, defaultExpanded, onExpandedChange, treeColumn, indent, sort: sortProp, onSortChange, onRowActivate, rowActions, bulkActions, ...rest }: TreeTableProps<T>): React.JSX.Element;
