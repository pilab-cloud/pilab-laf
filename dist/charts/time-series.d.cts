import * as React from "react";
import type { Formatters } from "../foundation-format.cjs";
import type { ChartsInteractiveLabels } from "../messages/charts-interactive.en.cjs";
import { type ChartAnimate } from "./chart-motion.cjs";
import { type ChartTooltipOption } from "./chart-tooltip.cjs";
import { type LiveOptions } from "./live.cjs";
import { type Point } from "./lttb.cjs";
export type ChartUnit = "%" | "bytes" | "bitrate" | "hz" | "ms" | "count";
export interface TimeSeries {
    id: string;
    name: string;
    unit: ChartUnit;
    points: Point[];
}
export interface ChartRange {
    from: number;
    to: number;
}
export interface TimeSeriesChartLabels {
    showData: string;
    hideData: string;
    resetZoom: string;
    noData: string;
    time: string;
    loading: string;
    keyboardHint: string;
    legend: string;
}
export interface TimeSeriesChartProps {
    series: TimeSeries[];
    type?: "line" | "area" | "stacked-area";
    /** Visible time window (epoch ms); omit for uncontrolled (full extent, brush zoom updates it). */
    range?: ChartRange;
    onRangeChange?: (range: ChartRange) => void;
    thresholds?: {
        value: number;
        tone: "warn" | "danger";
    }[];
    hiddenSeries?: string[];
    onHiddenSeriesChange?: (ids: string[]) => void;
    loading?: boolean;
    /** Show the (toggleable) legend; default true. */
    legend?: boolean;
    label: string;
    height?: number;
    /** Fixed width in px; measured from the container when omitted. */
    width?: number;
    /** Line/area draw-in on mount, smooth tween between data updates, series emphasis on hover; off under `prefers-reduced-motion`. Default on. */
    animate?: ChartAnimate;
    /** Shared crosshair tooltip (nearest point by x, all series): `false`, a render function or `{formatter, header}`. Default on. */
    tooltip?: ChartTooltipOption;
    /** Rows shown in the data-table alternative. */
    maxTableRows?: number;
    /** Group id for the crosshair and zoom range shared with other charts under a `ChartSyncProvider` (default `"default"`); `false` opts out. */
    syncGroup?: string | false;
    /** Zoom with the mouse wheel / trackpad pinch and two-finger touch pinch. Default off. */
    wheelZoom?: boolean;
    /** Streaming mode: show only the latest `windowMs` of the data and follow new points. Pauses while hovered, focused or zoomed. */
    live?: boolean | Pick<LiveOptions, "windowMs">;
    labels?: Partial<TimeSeriesChartLabels & ChartsInteractiveLabels>;
    className?: string;
}
export declare const SERIES_TONES: readonly ["text-primary", "text-ok", "text-warn", "text-danger"];
export declare const SERIES_DASH: readonly [undefined, "4 2", "1 3", "6 2 1 2"];
export declare function formatUnit(f: Formatters, unit: ChartUnit, v: number): string;
export declare function TimeSeriesChart({ series: seriesProp, type, range: rangeProp, onRangeChange, thresholds, hiddenSeries: hiddenProp, onHiddenSeriesChange, loading, legend, label, height, width: widthProp, maxTableRows, animate, tooltip, syncGroup, wheelZoom, live, labels: labelsProp, className, }: TimeSeriesChartProps): React.JSX.Element;
