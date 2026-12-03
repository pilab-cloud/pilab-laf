import * as React from "react";
import type { ComboboxOption } from "./combobox.cjs";
import { type ObjectKind, type ObjectState } from "./object-icon.cjs";
export type AutocompleteOption = ComboboxOption;
interface AutocompleteBase {
    /** Accessible name of the combobox. */
    label: string;
    /** Static options, filtered locally. Ignored when `loadOptions` is set. */
    options?: AutocompleteOption[];
    /** Async source; the signal aborts when the query changes, the popup closes or the component unmounts. */
    loadOptions?: (query: string, signal: AbortSignal) => Promise<AutocompleteOption[]>;
    /** Debounce before `loadOptions` runs (default 250 ms). */
    debounceMs?: number;
    /** Minimum query length before `loadOptions` runs (default 0). */
    minChars?: number;
    /** Local filter for static options. */
    filter?: (option: AutocompleteOption, query: string) => boolean;
    /** Allow values that are not in the list: Enter commits the typed text and a "Create" row is offered. */
    freeSolo?: boolean;
    /** Builds the option for a typed value; defaults to `{ value: text, label: text }`. Implies the Create row. */
    onCreate?: (text: string) => AutocompleteOption | void;
    clearable?: boolean;
    placeholder?: string;
    disabled?: boolean;
    invalid?: boolean;
    renderOption?: (option: AutocompleteOption, state: {
        selected: boolean;
    }) => React.ReactNode;
    /** Controlled open state; omit for uncontrolled. */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    id?: string;
    className?: string;
}
interface AutocompleteSingle extends AutocompleteBase {
    multiple?: false;
    value?: AutocompleteOption | null;
    defaultValue?: AutocompleteOption | null;
    onChange?: (value: AutocompleteOption | null) => void;
}
interface AutocompleteMulti extends AutocompleteBase {
    multiple: true;
    value?: AutocompleteOption[];
    defaultValue?: AutocompleteOption[];
    onChange?: (value: AutocompleteOption[]) => void;
}
export type AutocompleteProps = AutocompleteSingle | AutocompleteMulti;
export declare function Autocomplete(props: AutocompleteProps): React.JSX.Element;
export interface ChipsInputProps {
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
    /** Accessible name of the text field. */
    label: string;
    placeholder?: string;
    max?: number;
    /** Return an error message to mark a chip invalid. */
    validate?: (chip: string) => string | undefined;
    /** `false` (default, like TagInput): invalid input is rejected and the message shown. `true`: it is added as a chip in the danger tone. */
    keepInvalid?: boolean;
    /** `reject` (default) shows an error, `ignore` skips silently, `allow` keeps repeats. */
    duplicates?: "reject" | "ignore" | "allow";
    /** Keys that commit the typed text (default Enter and comma). */
    delimiters?: string[];
    /** Splits pasted/typed text into several chips (default commas and whitespace). */
    splitPattern?: RegExp;
    /** Commit pending text when the field loses focus (default true). */
    addOnBlur?: boolean;
    /** Leading icon per chip. */
    icon?: (chip: string) => React.ReactNode;
    /** Normalise a chip before validation, e.g. lower-casing. */
    normalize?: (chip: string) => string;
    disabled?: boolean;
    className?: string;
}
export declare function ChipsInput({ value: valueProp, defaultValue, onChange, label, placeholder, max, validate, keepInvalid, duplicates, delimiters, splitPattern, addOnBlur, icon, normalize, disabled, className, }: ChipsInputProps): React.JSX.Element;
export interface QuickSearchResult {
    id: string;
    /** Inventory kind; picks the `ObjectIcon`. */
    kind: ObjectKind | (string & {});
    name: string;
    /** Inventory path, e.g. `dc-1 / cluster-a`. */
    path?: string;
    state?: ObjectState;
    /** Section heading; defaults to the kind. */
    group?: string;
}
export interface QuickSearchProps {
    search: (query: string, signal: AbortSignal) => Promise<QuickSearchResult[]>;
    onSelect: (result: QuickSearchResult) => void;
    /** Recent selections shown while the query is empty. Controlled when set; otherwise kept in memory. */
    recent?: QuickSearchResult[];
    onRecentChange?: (recent: QuickSearchResult[]) => void;
    maxRecent?: number;
    debounceMs?: number;
    /** Ctrl/Cmd+K focuses the box (default true). Turn off where a `CommandPalette` owns the shortcut. */
    hotkey?: boolean;
    label?: string;
    placeholder?: string;
    className?: string;
}
export declare function QuickSearch({ search, onSelect, recent: recentProp, onRecentChange, maxRecent, debounceMs, hotkey, label: labelProp, placeholder, className }: QuickSearchProps): React.JSX.Element;
export {};
