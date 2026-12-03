import * as React from "react";
import { type ChartAnimate, type ChartTooltipOption } from "./chart-kit.cjs";
export interface BarSegment {
    id: string;
    name: string;
    value: number;
    /** Tailwind `text-*` class used as the fill colour; default the label palette. */
    tone?: string;
}
export interface SegmentedBarProps {
    segments: BarSegment[];
    /** Accessible name; the summary (total and every segment) is appended automatically. */
    label: string;
    formatValue?: (v: number) => string;
    /** Show the legend list below the bar with the values. */
    legend?: boolean;
    /** Bar thickness in px. */
    height?: number;
    /** Segments grow in and re-size smoothly; off under `prefers-reduced-motion`. Default on. */
    animate?: ChartAnimate;
    /** Tooltip per segment (hover, tap, arrow keys): `false`, a render function or `{formatter, header}`. Default on. */
    tooltip?: ChartTooltipOption;
    className?: string;
}
/** One horizontal stacked bar with proportional segments; colours are backed by the legend names and values. Focus it and use the arrow keys to walk the segments. */
export declare function SegmentedBar({ segments, label, formatValue, legend, height, animate, tooltip, className }: SegmentedBarProps): React.JSX.Element;
