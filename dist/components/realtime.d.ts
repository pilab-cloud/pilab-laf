import * as React from "react";
export type ConnectionState = "connecting" | "open" | "reconnecting" | "closed" | "error";
/** Passed to the `connect` factory; call these from the transport (WebSocket, SSE, polling, …). */
export interface ConnectionHandlers<M = unknown> {
    /** The transport is ready; resets the backoff. */
    open: () => void;
    /** A message arrived; updates `lastMessageAt` and notifies subscribers. */
    message: (data?: M) => void;
    /** The transport dropped. Pass an error to record it. Triggers backoff reconnects. */
    close: (error?: unknown) => void;
    /** Report a round-trip time in milliseconds. */
    latency: (ms: number) => void;
}
export interface BackoffOptions {
    /** First retry delay (ms). Default 1000. */
    initial?: number;
    /** Delay ceiling (ms). Default 30000. */
    max?: number;
    /** Growth per attempt. Default 2. */
    factor?: number;
    /** 0–1: fraction of the delay that is randomised. Default 0.5. */
    jitter?: number;
    /** Give up (state `error`) after this many failed attempts. Default unlimited. */
    maxAttempts?: number;
}
/** Delay before retry number `attempt` (1-based): exponential, capped, with "equal" jitter. */
export declare function backoffDelay(attempt: number, { initial, max, factor, jitter }?: BackoffOptions, random?: () => number): number;
export interface UseRealtimeOptions<M = unknown> {
    /** Opens one connection. Return `{ close }`; it is called on cleanup, manual close, offline and before retries. */
    connect: (handlers: ConnectionHandlers<M>) => {
        close: () => void;
    } | void;
    /** Set false to stay `closed`. Default true. */
    enabled?: boolean;
    backoff?: BackoffOptions;
    /** Close while the tab is hidden and reconnect when visible again. Default false. */
    pauseWhenHidden?: boolean;
    /** Injectable for deterministic tests. */
    random?: () => number;
    onOpen?: () => void;
    onMessage?: (data: M) => void;
    onClose?: (error?: unknown) => void;
    onStateChange?: (state: ConnectionState, previous: ConnectionState) => void;
}
export interface RealtimeConnection<M = unknown> {
    state: ConnectionState;
    /** Failed attempts since the last successful open. */
    attempt: number;
    /** Timestamp (ms) of the next retry while waiting, else undefined. */
    nextRetryAt?: number;
    lastMessageAt?: number;
    /** Last reported round-trip time (ms). */
    latency?: number;
    error?: unknown;
    /** True while the browser reports no network. */
    offline: boolean;
    /** Drops the current connection (if any) and connects right now, resetting the backoff. */
    reconnect: () => void;
    /** Closes for good until `reconnect()` is called. */
    close: () => void;
    subscribe: (listener: (data: M) => void) => () => void;
}
export declare function useConnectionState<M = unknown>(options: UseRealtimeOptions<M>): RealtimeConnection<M>;
export declare const useRealtime: typeof useConnectionState;
/** Owns one connection and shares it with every descendant. */
export declare function RealtimeProvider<M = unknown>({ children, ...options }: UseRealtimeOptions<M> & {
    children?: React.ReactNode;
}): React.JSX.Element;
export declare function useRealtimeContext<M = unknown>(): RealtimeConnection<M>;
/** Subscribes to messages of the surrounding `RealtimeProvider` for the component's lifetime. */
export declare function useRealtimeMessage<M = unknown>(listener: (data: M) => void): void;
export interface ConnectionBadgeProps {
    /** Defaults to the surrounding `RealtimeProvider`. */
    connection?: RealtimeConnection<any>;
    /** Dot + icon-only reconnect, for the masthead. */
    compact?: boolean;
    className?: string;
}
export declare function ConnectionBadge({ connection, compact, className }: ConnectionBadgeProps): React.JSX.Element;
export interface StaleDataBannerProps {
    connection?: RealtimeConnection<any>;
    /** Render as a page-wide `Banner` instead of an inline `Alert`. */
    banner?: boolean;
    className?: string;
}
/** Shown while live updates are not flowing (reconnecting, closed or failed); renders nothing when open or first connecting. */
export declare function StaleDataBanner({ connection, banner, className }: StaleDataBannerProps): React.JSX.Element | null;
