export declare const realtimeEn: {
    state: {
        connecting: string;
        open: string;
        reconnecting: string;
        closed: string;
        error: string;
    };
    badge: {
        group: string;
        reconnect: string;
        announce: (state: string) => string;
        offline: string;
    };
    stale: {
        paused: string;
        pausedSince: (ago: string) => string;
        reconnect: string;
        justNow: string;
        seconds: (n: number) => string;
        minutes: (n: number) => string;
        hours: (n: number) => string;
    };
};
