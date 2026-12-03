import * as React from "react";
import { type ChartAnimate, type ChartTooltipOption } from "./chart-kit.cjs";
export interface DonutDatum {
    id: string;
    name: string;
    value: number;
}
export interface DonutChartProps {
    data: DonutDatum[];
    /** Text under the centre value; default the localised "Total". */
    centerLabel?: React.ReactNode;
    /** Centre value; default the sum of the (visible) data. */
    centerValue?: React.ReactNode;
    formatValue?: (v: number) => string;
    label: string;
    /** Diameter in px. */
    size?: number;
    /** Ring thickness in px. */
    thickness?: number;
    legend?: boolean;
    /** Arcs sweep in; value changes tween; off under `prefers-reduced-motion`. Default on. */
    animate?: ChartAnimate;
    /** Tooltip per segment: `false`, a render function or `{formatter, header}`. Default on. */
    tooltip?: ChartTooltipOption;
    loading?: boolean;
    error?: boolean | string;
    onRetry?: () => void;
    className?: string;
}
/** Donut with centre label and legend; arrow keys walk the segments, the legend toggles them. */
export declare function DonutChart({ data, centerLabel, centerValue, formatValue, label, size, thickness, legend, animate, tooltip, loading, error, onRetry, className }: DonutChartProps): React.JSX.Element;
