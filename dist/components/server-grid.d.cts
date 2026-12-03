import * as React from "react";
import { type DataGridProps, type GridFilter, type GridSort } from "./datagrid.cjs";
import { type FilterBarProps, type FilterField } from "./filterbar.cjs";
export interface ServerGridQuery {
    sort: GridSort[];
    /** 1-based. */
    page: number;
    pageSize: number;
    filters: GridFilter[];
    /** Debounced search text. */
    search: string;
}
export interface ServerGridRequest extends ServerGridQuery {
    /** Cursor returned with the previous page (`nextCursor`); undefined for the first page or offset APIs. */
    cursor?: string;
    /** Aborted as soon as a newer request supersedes this one or the grid unmounts. */
    signal: AbortSignal;
}
export interface ServerGridResult<T> {
    rows: T[];
    /** Total rows matching the query; leave out for cursor APIs that cannot count. */
    total?: number;
    /** Cursor of the next page; `null` marks the last page. */
    nextCursor?: string | null;
}
export type ServerGridFetcher<T> = (request: ServerGridRequest) => Promise<ServerGridResult<T>>;
/** Where the grid state is mirrored: the browser URL by default, or a router's search params. */
export interface ServerGridUrlAdapter {
    /** Current search string (with or without the leading `?`). */
    read: () => string;
    write: (search: string, mode: "push" | "replace") => void;
    /** Notify on external changes (back/forward); returns the unsubscribe function. */
    subscribe?: (onChange: () => void) => () => void;
}
export interface ServerGridUrlOptions {
    adapter?: ServerGridUrlAdapter;
    /** Namespaces the parameters (`<prefix>sort`, `<prefix>page` …) when several grids share a URL. */
    prefix?: string;
    /** `replace` (default) keeps the back button usable; `push` adds a history entry per change. */
    history?: "push" | "replace";
}
export interface UseServerGridOptions<T> {
    fetcher: ServerGridFetcher<T>;
    initialSort?: GridSort[];
    initialFilters?: GridFilter[];
    initialSearch?: string;
    initialPage?: number;
    /** Default 25. */
    pageSize?: number;
    /** Delay before typing in the search box triggers a request. Default 300; 0 disables. */
    debounceMs?: number;
    /** `true` uses the browser URL (`history.replaceState`). */
    urlSync?: boolean | ServerGridUrlOptions;
    /** Hold off fetching (e.g. until a tenant is known). Default true. */
    enabled?: boolean;
    /** Keep showing the previous rows while a new query loads (stale-while-revalidate). Default true. */
    keepPreviousData?: boolean;
    onError?: (error: unknown) => void;
}
export interface ServerGridController<T> {
    rows: T[];
    total: number | undefined;
    pageCount: number | undefined;
    hasNext: boolean;
    sort: GridSort[];
    page: number;
    pageSize: number;
    filters: GridFilter[];
    /** Live value of the search box; the request uses the debounced `query.search`. */
    search: string;
    /** What the latest request was (or is being) made with. */
    query: ServerGridQuery;
    /** A request is in flight. */
    loading: boolean;
    /** In flight with nothing to show yet. */
    initialLoading: boolean;
    /** `rows` belong to an earlier query while the current one loads. */
    stale: boolean;
    error: unknown;
    setSort: (sort: GridSort[]) => void;
    setFilters: (filters: GridFilter[]) => void;
    setSearch: (search: string) => void;
    /** Applies the pending search text without waiting for the debounce. */
    flushSearch: () => void;
    setPage: (page: number) => void;
    setPageSize: (pageSize: number) => void;
    /** Back to the initial sort, filters, search and page. */
    reset: () => void;
    /** Refetches the current query (keeps the rows visible). */
    refresh: () => void;
    /** Spread onto `<DataGrid>`; it already sets `manual`. */
    gridProps: Pick<DataGridProps<T>, "rows" | "manual" | "sort" | "onSortChange" | "filters" | "onFiltersChange" | "search" | "onSearchChange" | "loading" | "error" | "onRetry" | "rowCount" | "pagination">;
}
export declare const browserSearchParams: ServerGridUrlAdapter;
/** Reads `q`, `sort` (`name:asc,age:desc`), `page`, `size` and `f.<id>` / `fj.<id>` (JSON) back into grid state. */
export declare function serverGridFromSearchParams(search: string | URLSearchParams, defaults?: Partial<ServerGridQuery>, prefix?: string): ServerGridQuery;
/** Inverse of {@link serverGridFromSearchParams}: writes the non-default parts of `state` into `params` (other parameters stay). */
export declare function serverGridToSearchParams(state: ServerGridQuery, params?: URLSearchParams, defaults?: Partial<ServerGridQuery>, prefix?: string): URLSearchParams;
/**
 * State and data loading for a server-driven table: sort, page/cursor, page size, filters and debounced search.
 * Every change refetches; the previous request is aborted, stale responses are dropped, and the previous rows
 * stay on screen (`stale`) until the new ones arrive. Changing sort, filters, search or page size returns to page 1.
 */
export declare function useServerGrid<T>(options: UseServerGridOptions<T>): ServerGridController<T>;
type Owned = "rows" | "manual" | "sort" | "onSortChange" | "filters" | "onFiltersChange" | "search" | "onSearchChange" | "loading" | "error" | "onRetry" | "rowCount" | "pagination" | "toolbar";
export interface ServerDataGridProps<T> extends Omit<DataGridProps<T>, Owned>, UseServerGridOptions<T> {
    /** Page sizes offered in the footer. Default 10/25/50/100. */
    pageSizes?: number[];
    /** Search box above the grid (debounced). Default true. */
    searchable?: boolean;
    searchPlaceholder?: string;
    /** Adds a `FilterBar` whose parsed filters become `filters` in the request. */
    filterFields?: FilterField[];
    filterBar?: Partial<Omit<FilterBarProps, "fields" | "value" | "onChange">>;
    /** Extra toolbar content before / after the built-in controls; inside the grid, so `GridColumnsMenu` & co. work. */
    toolbarStart?: React.ReactNode;
    toolbarEnd?: React.ReactNode;
    /** Show the refresh button. Default true. */
    refreshable?: boolean;
    /** Imperative access to the grid state (e.g. to refresh after a mutation). */
    controllerRef?: React.Ref<ServerGridController<T>>;
}
/** `DataGrid` + `useServerGrid` + `Toolbar`/`SearchInput`/`FilterBar`: a sortable, paginated, searchable server table in one element. */
export declare function ServerDataGrid<T>({ fetcher, initialSort, initialFilters, initialSearch, initialPage, pageSize, debounceMs, urlSync, enabled, keepPreviousData, onError, pageSizes, searchable, searchPlaceholder, filterFields, filterBar, toolbarStart, toolbarEnd, refreshable, controllerRef, ...grid }: ServerDataGridProps<T>): React.JSX.Element;
export {};
