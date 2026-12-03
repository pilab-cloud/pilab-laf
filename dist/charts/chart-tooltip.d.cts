import * as React from "react";
export interface TooltipRow {
    name: string;
    value: React.ReactNode;
    tone?: string;
}
export interface ChartTooltipPoint {
    /** Header text: the category, the formatted time, the cell name … */
    label: string;
    /** Raw x (time, category name, column) when it has one. */
    x?: number | string;
    /** Value of the hovered/focused datum for single-valued charts (donut, segmented bar, heatmap). */
    value?: number | null;
    formatted?: string;
}
export interface ChartTooltipSeries {
    id: string;
    name: string;
    value: number | null;
    /** Locale-formatted value (the chart's `formatValue` / `useLaf` formatters). */
    formatted: string;
    /** Tailwind `text-*` class of the swatch. */
    tone?: string;
}
export interface ChartTooltipContext {
    point: ChartTooltipPoint;
    /** One entry per series at the point (a single entry for donut / segmented bar / heatmap). */
    series: ChartTooltipSeries[];
    /** Index of the point (category, stamp, segment, cell). */
    index: number;
}
/** `tooltip` prop of every chart: off, default content, a render function, or tweaks for the default content. */
export type ChartTooltipOption = boolean | ((ctx: ChartTooltipContext) => React.ReactNode) | {
    /** Renders the value of one row. */
    formatter?: (series: ChartTooltipSeries, ctx: ChartTooltipContext) => React.ReactNode;
    /** Replaces the header (default `point.label`). */
    header?: React.ReactNode | ((ctx: ChartTooltipContext) => React.ReactNode);
};
export declare const tooltipEnabled: (o: ChartTooltipOption | undefined) => o is true | {
    /** Renders the value of one row. */
    formatter?: (series: ChartTooltipSeries, ctx: ChartTooltipContext) => React.ReactNode;
    /** Replaces the header (default `point.label`). */
    header?: React.ReactNode | ((ctx: ChartTooltipContext) => React.ReactNode);
} | ((ctx: ChartTooltipContext) => React.ReactNode) | undefined;
/**
 * Visual tooltip. With `container` (the chart's positioned wrapper) it is portalled to `<body>` and placed with fixed
 * coordinates, so it is never clipped by an `overflow-hidden` card; it flips and clamps to stay inside the viewport.
 * `x`/`y` are relative to `container`. Without `container` it is absolutely positioned inside the nearest positioned parent.
 * `pointer-events: none`, so it never steals the hover and cannot flicker.
 */
export declare function ChartTooltip({ x, y, title, rows, children, id, container, placement, className, }: {
    x: number;
    y: number;
    title?: React.ReactNode;
    rows?: TooltipRow[];
    /** Custom body; replaces `title`/`rows`. */
    children?: React.ReactNode;
    id?: string;
    container?: React.RefObject<HTMLElement | null>;
    /** `top`: above the anchor (flips below); `side`: beside it (flips to the other side), for crosshairs. */
    placement?: "top" | "side";
    className?: string;
}): React.JSX.Element;
/** Resolves a `tooltip` option against a context: custom render, `{formatter, header}`, or the default header + one row per series. */
export declare function ChartTooltipFor({ option, ctx, x, y, id, container, placement, }: {
    option: ChartTooltipOption | undefined;
    ctx: ChartTooltipContext | null;
    x: number;
    y: number;
    id?: string;
    container?: React.RefObject<HTMLElement | null>;
    placement?: "top" | "side";
}): React.JSX.Element | null;
/** Hides the tooltip on Escape and on a pointer press outside `ref` (how a tap-opened tooltip on touch is dismissed). */
export declare function useTooltipDismiss(open: boolean, ref: React.RefObject<Element | null>, dismiss: () => void): void;
