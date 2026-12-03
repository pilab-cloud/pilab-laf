import * as React from "react";
export interface DateRangeValue {
    from?: string;
    to?: string;
}
interface DatePickerCommon {
    label?: string;
    placeholder?: string;
    min?: string;
    max?: string;
    /** Extra disabled days, given as `yyyy-mm-dd`. */
    disabledDates?: (date: string) => boolean;
    /** Show the active time-zone label (default: on for datetime/range). */
    showTimeZone?: boolean;
}
export type DatePickerProps = DatePickerCommon & ({
    mode?: "date";
    value?: string;
    onChange: (value: string) => void;
} | {
    mode: "datetime"; /** `yyyy-mm-ddThh:mm` */
    value?: string;
    onChange: (value: string) => void;
} | {
    mode: "range";
    value?: DateRangeValue;
    onChange: (value: DateRangeValue) => void;
});
export declare function DatePicker(props: DatePickerProps): React.JSX.Element;
export declare function StackedBarChart({ data, series, label, }: {
    data: {
        name: string;
        values: number[];
    }[];
    series: string[];
    label: string;
}): React.JSX.Element;
export declare function Heatmap({ rows, columns, values, label, max, }: {
    rows: string[];
    columns: string[];
    values: number[][];
    label: string;
    max?: number;
}): React.JSX.Element;
export {};
