import * as React from "react";
import { type ChartAnimate, type ChartTooltipOption } from "./chart-kit.cjs";
export interface BarSeries {
    id: string;
    name: string;
    data: number[];
}
export interface BarChartProps {
    categories: string[];
    series: BarSeries[];
    /** Stack series on top of each other; default is grouped (side by side). */
    stacked?: boolean;
    orientation?: "vertical" | "horizontal";
    formatValue?: (v: number) => string;
    label: string;
    height?: number;
    /** Fixed width in px; measured from the container when omitted. */
    width?: number;
    /** Show the legend (entries toggle their series); default true. */
    legend?: boolean;
    /** Entry (bars grow from the baseline) and value-change animation; off under `prefers-reduced-motion`. Default on. */
    animate?: ChartAnimate;
    /** Tooltip per category: `false`, a render function or `{formatter, header}`. Default on. */
    tooltip?: ChartTooltipOption;
    loading?: boolean;
    error?: boolean | string;
    onRetry?: () => void;
    className?: string;
}
/** Grouped, stacked, vertical or horizontal bars. Focus the chart and use the arrow keys to walk the categories. */
export declare function BarChart({ categories, series, stacked, orientation, formatValue, label, height, width: widthProp, legend, animate, tooltip, loading, error, onRetry, className }: BarChartProps): React.JSX.Element;
