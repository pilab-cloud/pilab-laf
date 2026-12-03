import * as React from "react";
export * from "./chart-motion.cjs";
export * from "./chart-tooltip.cjs";
export declare const useChartLaf: () => Omit<import("../index.cjs").LafContextValue, "t"> & {
    t: Omit<import("../index.cjs").LafMessages, "components"> & {
        components: Pick<import("../index.cjs").ComponentMessages, "dashboard">;
    };
};
/** Categorical palette: the label colours (`--label-n`) so charts follow the theme and stay ≥ 3:1 on the background. */
export declare const CHART_TONES: readonly ["text-label-9", "text-label-5", "text-label-3", "text-label-1", "text-label-7", "text-label-11", "text-label-2", "text-label-6"];
export declare const chartTone: (i: number) => "text-label-9" | "text-label-5" | "text-label-3" | "text-label-1" | "text-label-7" | "text-label-11" | "text-label-2" | "text-label-6";
/** Second, non-colour cue for series (SVG dash patterns), reused by the legend swatches. */
export declare const CHART_DASH: readonly [undefined, "6 3", "2 3", "8 3 2 3"];
export declare function useChartWidth(fixed: number | undefined, initial?: number): readonly [React.RefObject<HTMLDivElement | null>, number];
/** Roving "active datum" for charts: arrows/Home/End move it, Escape clears it, hover sets it. */
export declare function useActiveIndex(count: number, containerRef?: React.RefObject<Element | null>): {
    active: number | null;
    setActive: React.Dispatch<React.SetStateAction<number | null>>;
    keyboard: boolean;
    setKeyboard: React.Dispatch<React.SetStateAction<boolean>>;
    onKeyDown: (e: React.KeyboardEvent) => void;
    onBlur: () => void;
};
export interface LegendItem {
    id: string;
    name: string;
    /** Tailwind `text-*` class used as the swatch colour. */
    tone: string;
    dash?: string;
    value?: React.ReactNode;
}
/** Legend; with `onToggle` the entries are toggle buttons (`aria-pressed`) that hide/show a series. */
export declare function ChartLegend({ items, hidden, onToggle, onHover, label, className }: {
    items: LegendItem[];
    hidden?: string[];
    onToggle?: (id: string) => void; /** Called with the entry id on hover/focus and `null` on leave/blur (drives series emphasis). */
    onHover?: (id: string | null) => void;
    label?: string;
    className?: string;
}): React.JSX.Element;
export interface ChartTable {
    head: string[];
    rows: (string | number)[][];
}
/**
 * Shared figure for the plot-based charts: plot slot, legend, "Show data table" fallback, status states and a polite
 * live region that announces the focused datum. The plot is kept left-to-right (axes read like numbers in RTL too).
 */
export declare function ChartFrame({ label, plot, legend, table, announce, loading, empty, error, onRetry, height, plotRef, animate, className, }: {
    label: string;
    plot: React.ReactNode;
    legend?: React.ReactNode;
    table?: ChartTable;
    announce?: string;
    loading?: boolean;
    empty?: boolean;
    error?: boolean | string;
    onRetry?: () => void;
    height: number;
    plotRef?: React.Ref<HTMLDivElement>;
    /** Resolved motion state, exposed as `data-animate` for styling and tests. */
    animate?: boolean;
    className?: string;
}): React.JSX.Element;
