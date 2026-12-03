import * as React from "react";
import { type ChartAnimate, type ChartTooltipOption } from "./chart-kit.cjs";
export declare function StackedBarChart({ data, series, label, formatValue, width, barHeight, animate, tooltip, className, }: {
    data: {
        name: string;
        values: number[];
    }[];
    series: string[];
    label: string;
    formatValue?: (v: number) => string;
    width?: number;
    barHeight?: number;
    /** Segments grow in (staggered per row) and re-size smoothly; off under `prefers-reduced-motion`. Default on. */
    animate?: ChartAnimate;
    /** Tooltip per segment (hover, tap, arrow keys): `false`, a render function or `{formatter, header}`. Default on. */
    tooltip?: ChartTooltipOption;
    className?: string;
}): React.JSX.Element;
export declare function Heatmap({ rows, columns, values, label, max, formatValue, cell, animate, tooltip, className, }: {
    rows: string[];
    columns: string[];
    values: number[][];
    label: string;
    max?: number;
    formatValue?: (v: number) => string;
    cell?: number;
    /** Cells fade in as a diagonal wave and re-tint smoothly; off under `prefers-reduced-motion`. Default on. */
    animate?: ChartAnimate;
    /** Tooltip per cell (hover, tap, focus): `false`, a render function or `{formatter, header}`. Default on. */
    tooltip?: ChartTooltipOption;
    className?: string;
}): React.JSX.Element;
