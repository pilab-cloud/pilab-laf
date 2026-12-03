import * as React from "react";
import { type BarSegment } from "./segmented-bar.cjs";
import { type ChartAnimate, type ChartTooltipOption } from "./chart-kit.cjs";
interface UtilizationBase {
    title: React.ReactNode;
    /** Filter control (e.g. a `Dropdown` with a `MenuToggle`) placed at the end of the header. */
    filter?: React.ReactNode;
    /** "See details" link target; or use `onDetails`. */
    detailsHref?: string;
    onDetails?: () => void;
    headingLevel?: 2 | 3 | 4;
    /** Forwarded to the bar / ring: entry + value-change animation (default on, off under reduced motion). */
    animate?: ChartAnimate;
    /** Forwarded to the bar / ring tooltip. */
    tooltip?: ChartTooltipOption;
    className?: string;
}
export interface UtilizationBarCardProps extends UtilizationBase {
    variant?: "bar";
    /** Small heading under the title, e.g. "System". */
    subtitle?: React.ReactNode;
    /** Alert line with a danger icon, e.g. "25 incidents detected". */
    alertText?: React.ReactNode;
    onAlertClick?: () => void;
    alertHref?: string;
    segments: BarSegment[];
    formatValue?: (v: number) => string;
    /** Accessible name of the bar; default the card title when it is a string. */
    chartLabel?: string;
}
export interface UtilizationDonutCardProps extends UtilizationBase {
    variant: "donut";
    value: number;
    max?: number;
    warnAt?: number;
    dangerAt?: number;
    subtext?: React.ReactNode;
    chartLabel?: string;
}
export type UtilizationCardProps = UtilizationBarCardProps | UtilizationDonutCardProps;
/** PatternFly-style utilization card: `variant="bar"` (segmented severity bar) or `variant="donut"` (threshold ring). */
export declare function UtilizationCard(props: UtilizationCardProps): React.JSX.Element;
export {};
