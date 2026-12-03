export declare const mailEn: {
    queueStatus: {
        PENDING: string;
        DELIVERED: string;
        TRANSIENT_FAILURE: string;
        PERMANENT_FAILURE: string;
        UNKNOWN: string;
    };
    quota: {
        label: string;
        usage: (used: string, total: string, pct: string) => string;
        unlimited: (used: string) => string;
    };
    health: {
        label: string;
        status: {
            up: string;
            degraded: string;
            down: string;
            unknown: string;
        };
    };
    dns: {
        label: string;
        type: string;
        host: string;
        value: string;
        purpose: string;
        status: string;
        copy: (host: string) => string;
        copied: string;
        empty: string;
        state: {
            verified: string;
            missing: string;
            mismatch: string;
            optional: string;
            unknown: string;
        };
    };
    timeline: {
        label: string;
        elapsed: (ms: string) => string;
        empty: string;
    };
};
