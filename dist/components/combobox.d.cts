import * as React from "react";
export interface ComboboxOption {
    value: string;
    label: string;
    description?: string;
    group?: string;
    disabled?: boolean;
}
export interface ComboboxProps {
    options: ComboboxOption[] | ((query: string) => ComboboxOption[] | Promise<ComboboxOption[]>);
    value: ComboboxOption[];
    onChange: (value: ComboboxOption[]) => void;
    multiple?: boolean;
    label: string;
    placeholder?: string;
    emptyText?: string;
    loadingText?: string;
    disabled?: boolean;
    /** Offer a "Create “query”" row; receives the typed text. */
    onCreate?: (query: string) => void;
    createLabel?: (query: string) => string;
    clearable?: boolean;
    clearLabel?: string;
    renderOption?: (option: ComboboxOption, state: {
        selected: boolean;
    }) => React.ReactNode;
    /** Controlled open state; omit for uncontrolled. */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    className?: string;
}
export declare function Combobox({ options, value, onChange, multiple, label, placeholder, emptyText: emptyTextProp, loadingText: loadingTextProp, disabled, onCreate, createLabel: createLabelProp, clearable, clearLabel: clearLabelProp, renderOption, open: openProp, onOpenChange, className, }: ComboboxProps): React.JSX.Element;
