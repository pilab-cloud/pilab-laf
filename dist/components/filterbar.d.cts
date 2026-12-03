import * as React from "react";
export type FilterOp = ":" | ">" | ">=" | "<" | "<=";
export interface Filter {
    key: string;
    op: FilterOp;
    /** Comma-separated alternatives (OR). */
    values: string[];
    negated: boolean;
}
export interface TextTerm {
    value: string;
    negated: boolean;
}
export type FilterToken = ({
    type: "field";
} & Filter) | ({
    type: "text";
} & TextTerm);
export interface ParsedFilter {
    tokens: FilterToken[];
    filters: Filter[];
    text: TextTerm[];
}
export declare function parseFilter(input: string): ParsedFilter;
export declare function serializeToken(t: FilterToken | Filter | TextTerm): string;
/** Accepts `parseFilter()` output, a token list, or `Filter[]` (+ optional free text terms). */
export declare function serializeFilter(input: ParsedFilter | Array<FilterToken | Filter | TextTerm>, text?: TextTerm[]): string;
export interface FilterOption {
    value: string;
    label?: string;
    description?: string;
}
export interface FilterField {
    key: string;
    label?: string;
    type?: "text" | "enum" | "boolean" | "number" | "date";
    /** Static list or (async) lookup used for value autocomplete. */
    options?: FilterOption[] | ((query: string) => FilterOption[] | Promise<FilterOption[]>);
    /** Allow `key:a,b`. Default true. */
    multiple?: boolean;
    /** Allow `>` `>=` `<` `<=` (default for number/date). */
    comparable?: boolean;
    description?: string;
}
export interface SavedView {
    id: string;
    name: string;
    query: string;
}
export interface SavedViewsStorage {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
}
export interface SavedViewsLabels {
    views: string;
    saveCurrent: string;
    name: string;
    save: string;
    rename: string;
    remove: (name: string) => string;
    renameView: (name: string) => string;
    setDefault: (name: string) => string;
    unsetDefault: (name: string) => string;
    empty: string;
    confirm: string;
}
export interface UseSavedViewsOptions {
    views?: SavedView[];
    defaultViews?: SavedView[];
    onViewsChange?: (views: SavedView[]) => void;
    defaultViewId?: string | null;
    onDefaultViewChange?: (id: string | null) => void;
    /** Persistence adapter; defaults to `localStorage`. Pass `null` to disable. Ignored when `views` is controlled. */
    storage?: SavedViewsStorage | null;
    storageKey?: string;
}
export declare function useSavedViews(opts?: UseSavedViewsOptions): {
    views: SavedView[];
    defaultId: string | null;
    defaultView: SavedView | undefined;
    save: (name: string, query: string) => {
        id: string;
        name: string;
        query: string;
    };
    rename: (id: string, name: string) => void;
    update: (id: string, query: string) => void;
    remove: (id: string) => void;
    setDefault: (id: string | null) => void;
};
export interface SavedViewsProps extends UseSavedViewsOptions {
    /** Current raw query (used by "save current"). */
    query: string;
    onApply: (query: string, view: SavedView) => void;
    labels?: Partial<SavedViewsLabels>;
    className?: string;
}
export declare function SavedViews({ query, onApply, labels: labelsProp, className, ...opts }: SavedViewsProps): React.JSX.Element;
export interface FilterBarLabels {
    label: string;
    placeholder: string;
    clear: string;
    removeFilter: (text: string) => string;
    editFilter: (text: string) => string;
    invalid: string;
    noSuggestions: string;
    negate: string;
}
export interface FilterBarProps {
    fields: FilterField[];
    /** Raw query string (controlled). */
    value?: string;
    defaultValue?: string;
    onChange?: (query: string, parsed: ParsedFilter) => void;
    /** Saved views: false hides the menu; an object configures persistence. */
    savedViews?: false | UseSavedViewsOptions;
    /** Apply the default saved view on mount when the query is empty. Default true. */
    applyDefaultView?: boolean;
    labels?: Partial<FilterBarLabels> & {
        views?: Partial<SavedViewsLabels>;
    };
    disabled?: boolean;
    className?: string;
}
export declare function FilterBar({ fields, value, defaultValue, onChange, savedViews, applyDefaultView, labels: labelsProp, disabled, className, }: FilterBarProps): React.JSX.Element;
