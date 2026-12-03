import { createFormatters, type BytesOptions, type DateTimeOptions, type DurationOptions, type Formatters, type RelativeOptions } from "./foundation-format.cjs";
/** Works controlled (value !== undefined) or uncontrolled (defaultValue). */
export declare function useControllableState<T>({ value, defaultValue, onChange, }: {
    value?: T;
    defaultValue: T;
    onChange?: (next: T) => void;
}): [T, (next: T | ((prev: T) => T)) => void];
export { createFormatters };
export type { Formatters, BytesOptions, DurationOptions, DateTimeOptions, RelativeOptions };
/** Default formatters (browser locale/time zone); `useLaf().format` binds the provider's. */
export declare const format: Formatters;
/** Line diff via LCS. */
export type DiffOp = {
    type: "same" | "add" | "del";
    text: string;
};
export declare function diffLines(before: string, after: string): DiffOp[];
/** Whether a file matches an `accept` attribute value (extensions, MIME types, wildcards). */
export declare function matchesAccept(file: {
    name: string;
    type: string;
}, accept?: string): boolean;
