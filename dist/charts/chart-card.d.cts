import * as React from "react";
import { type CardProps } from "../components/card.cjs";
export interface ChartCardRange {
    value: string;
    label: string;
}
export interface ChartCardContext {
    range: string | undefined;
    legend: boolean;
}
export interface ChartCardProps extends Omit<CardProps, "title" | "children" | "onSelect"> {
    title: string;
    description?: React.ReactNode;
    headingLevel?: 2 | 3 | 4;
    /** Range selector options (rendered as a `SegmentedControl`). */
    ranges?: ChartCardRange[];
    range?: string;
    defaultRange?: string;
    onRangeChange?: (range: string) => void;
    /** Adds a show/hide legend toggle; the chart reads `legend` from the render-prop context. */
    legendToggle?: boolean;
    legend?: boolean;
    onLegendChange?: (legend: boolean) => void;
    onExport?: () => void;
    onRefresh?: () => void;
    /** Spins the refresh icon and disables the button. */
    refreshing?: boolean;
    loading?: boolean;
    error?: boolean | string;
    onRetry?: () => void;
    empty?: boolean;
    /** Extra header actions, before the built-ins. */
    actions?: React.ReactNode;
    footer?: React.ReactNode;
    /** The chart, or a function of the card's range/legend state. */
    children: React.ReactNode | ((ctx: ChartCardContext) => React.ReactNode);
}
/** Card chrome for charts: title, range selector, legend toggle, export/refresh and shared empty/loading/error states. */
export declare function ChartCard({ title, description, headingLevel, ranges, range: rangeProp, defaultRange, onRangeChange, legendToggle, legend: legendProp, onLegendChange, onExport, onRefresh, refreshing, loading, error, onRetry, empty, actions, footer, children, className, ...rest }: ChartCardProps): React.JSX.Element;
