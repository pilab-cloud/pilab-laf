import * as React from "react";
import { type TimeSeries, type TimeSeriesChartProps } from "./time-series.cjs";
export interface PerfMetric extends TimeSeries {
    /** Picker group, e.g. "CPU", "Memory", "Disk", "Network". */
    group: string;
}
export interface PerfPanelLabels {
    metrics: string;
    pickMetrics: string;
    exportCsv: string;
    metric: string;
    latest: string;
    min: string;
    avg: string;
    max: string;
    summary: string;
    noMetrics: string;
}
export declare function presetToMs(preset: string): number | undefined;
/** CSV of the given series (union of timestamps, ISO times, blank for missing). */
export declare function seriesToCsv(series: TimeSeries[], timeLabel?: string): string;
export interface PerfPanelProps {
    metrics: PerfMetric[];
    /** Selected metric ids; uncontrolled starts with the first metric. */
    selected?: string[];
    onSelectedChange?: (ids: string[]) => void;
    /** Preset ("1h") or "custom". */
    timeRange?: string;
    onTimeRangeChange?: (value: string) => void;
    presets?: string[];
    /** Right edge of the window for presets; defaults to the newest sample. */
    now?: number;
    label: string;
    height?: number;
    loading?: boolean;
    type?: TimeSeriesChartProps["type"];
    thresholds?: TimeSeriesChartProps["thresholds"];
    /** Replaces the default file download. */
    onExport?: (csv: string) => void;
    labels?: Partial<PerfPanelLabels>;
    className?: string;
}
export declare function PerfPanel({ metrics, selected: selectedProp, onSelectedChange, timeRange: rangeProp, onTimeRangeChange, presets, now: nowProp, label, height, loading, type, thresholds, onExport, labels: labelsProp, className, }: PerfPanelProps): React.JSX.Element;
