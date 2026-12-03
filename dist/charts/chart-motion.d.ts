import * as React from "react";
/** `animate` prop of every chart: on/off or tuned timing. Always off under `prefers-reduced-motion`. */
export type ChartAnimate = boolean | {
    duration?: number;
    easing?: string;
    stagger?: number;
};
export interface ChartMotion {
    enabled: boolean;
    /** Entry duration in ms (value-change tweens run at 60 % of it). */
    duration: number;
    easing: string;
    /** Delay in ms between consecutive items (bars, segments, series, cells). */
    stagger: number;
}
export declare function usePrefersReducedMotion(): boolean;
/** Resolves the `animate` prop (default on) against the user's reduced-motion preference. */
export declare function useChartMotion(animate?: ChartAnimate): ChartMotion;
/** Custom properties the `.laf-anim` / `.laf-tween` classes of the stylesheet read; put them on the chart root. */
export declare function motionVars(m: ChartMotion): React.CSSProperties | undefined;
export type EntryKind = "fade" | "grow-y" | "grow-x" | "reveal" | "sweep";
/** className/style for an entry animation of item `i` (staggered, capped so long lists do not drag). Empty when disabled. */
export declare function entryAnim(m: ChartMotion, kind: EntryKind, i?: number): {
    className?: string;
    style?: React.CSSProperties;
};
/** Class that transitions geometry/opacity changes (value-change tween done by the browser). */
export declare const tweenClass: (m: ChartMotion) => "laf-tween" | undefined;
export declare const easeOut: (t: number) => number;
/** 0 → 1 (eased) progress that restarts whenever `sig` changes; 1 when idle or disabled. */
export declare function useTweenProgress(sig: string, m: ChartMotion): number;
/** Tweens a list of numbers toward `target` (JS, for geometry CSS cannot transition such as arc paths). Snaps when the length changes. */
export declare function useTweenedNumbers(target: number[], m: ChartMotion): number[];
