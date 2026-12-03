import * as React from "react";
import { type ChartAnimate } from "../charts/chart-motion.cjs";
import { type CardProps } from "./card.cjs";
export type MetricTrend = "up" | "down" | "neutral";
export type MetricTone = "ok" | "warn" | "danger" | "primary";
export interface MetricDelta {
    /** Signed change; the sign decides the trend unless `trend` is given. Shown as a percentage unless `text` is set. */
    value: number;
    text?: string;
    trend?: MetricTrend;
}
export interface MetricCardProps extends Omit<CardProps, "title" | "children" | "onSelect"> {
    label: string;
    value: React.ReactNode;
    unit?: string;
    /** Percentage change (`12.5` → "+12.5%") or a full `MetricDelta`. */
    delta?: number | MetricDelta;
    /** Which direction is good news; colours the delta (and adds text, never colour alone). Default `up`. */
    goodWhen?: "up" | "down";
    /** What the delta compares with, e.g. "vs last 7 days". */
    period?: string;
    icon?: React.ReactNode;
    sparkline?: number[];
    loading?: boolean;
    /** `true` or a message. */
    error?: boolean | string;
    onRetry?: () => void;
}
/** KPI tile: label, big value with unit, trend delta, sparkline, loading and error states; a link when `href`/`onClick` is set. */
export declare function MetricCard({ label, value, unit, delta, goodWhen, period, icon, sparkline, loading, error, onRetry, className, ...rest }: MetricCardProps): React.JSX.Element;
/** Responsive row/grid of `MetricCard`s. */
export declare function MetricGrid({ min, label, className, children }: {
    min?: string;
    label?: string;
    className?: string;
    children: React.ReactNode;
}): React.JSX.Element;
export interface GaugeThreshold {
    /** Applies from this value upwards. */
    value: number;
    tone: Exclude<MetricTone, "primary">;
}
export declare function gaugeTone(value: number, thresholds?: GaugeThreshold[]): MetricTone;
export interface RadialGaugeProps {
    value: number;
    min?: number;
    max?: number;
    unit?: string;
    /** Accessible name. */
    label: string;
    thresholds?: GaugeThreshold[];
    /** Formats the centre value; default plain number. */
    formatValue?: (v: number) => string;
    /** Diameter in px. */
    size?: number;
    /** The arc sweeps in and tweens on value changes; off under `prefers-reduced-motion`. Default on. */
    animate?: ChartAnimate;
    className?: string;
}
/** Radial meter (270° dial; the older half-dial `Gauge` is unchanged); colour follows `thresholds`, and the state is also spelled out as text. */
export declare function RadialGauge({ value, min, max, unit, label, thresholds, formatValue, size, animate, className }: RadialGaugeProps): React.JSX.Element;
export interface GaugeCardProps extends Omit<CardProps, "title" | "children" | "onSelect">, Omit<RadialGaugeProps, "label" | "className"> {
    title: string;
    description?: React.ReactNode;
    loading?: boolean;
    error?: boolean | string;
    onRetry?: () => void;
}
export declare function GaugeCard({ title, description, loading, error, onRetry, value, min, max, unit, thresholds, formatValue, size, animate, className, ...rest }: GaugeCardProps): React.JSX.Element;
export interface ProgressCardProps extends Omit<CardProps, "title" | "children" | "onSelect"> {
    title: string;
    description?: React.ReactNode;
    value: number;
    max?: number;
    unit?: string;
    /** Capacity style: colour shifts at `warnAt`/`dangerAt` percent. */
    meter?: boolean;
    warnAt?: number;
    dangerAt?: number;
    formatValue?: (v: number) => string;
    loading?: boolean;
    error?: boolean | string;
    onRetry?: () => void;
    actions?: React.ReactNode;
}
export declare function ProgressCard({ title, description, value, max, unit, meter, warnAt, dangerAt, formatValue, loading, error, onRetry, actions, className, ...rest }: ProgressCardProps): React.JSX.Element;
export interface StatusSummaryItem {
    id: string;
    label: string;
    count: number;
    tone?: "ok" | "warn" | "danger" | "neutral" | "primary";
    href?: string;
    onClick?: () => void;
}
export interface StatusSummaryCardProps extends Omit<CardProps, "title" | "children" | "onSelect"> {
    title: string;
    items: StatusSummaryItem[];
    loading?: boolean;
    headingLevel?: 2 | 3 | 4;
}
/** Counts by status with `StatusDot`s and a proportion bar; each row is a button/link when it has `onClick`/`href`. */
export declare function StatusSummaryCard({ title, items, loading, headingLevel, className, ...rest }: StatusSummaryCardProps): React.JSX.Element;
