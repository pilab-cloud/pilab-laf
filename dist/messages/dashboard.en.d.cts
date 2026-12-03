export declare const dashboardEn: {
    card: {
        loading: string;
    };
    metric: {
        loading: string;
        error: string;
        retry: string;
        increase: (v: string) => string;
        decrease: (v: string) => string;
        unchanged: string;
        good: string;
        bad: string;
        trend: (name: string) => string;
    };
    gauge: {
        valueText: (value: string, max: string) => string;
        ok: string;
        warn: string;
        danger: string;
    };
    status: {
        total: string;
        showStatus: (name: string, n: number) => string;
    };
    alert: {
        showDetails: string;
        hideDetails: string;
        more: (n: number) => string;
        less: string;
    };
    toast: {
        region: string;
        dismiss: string;
    };
    chart: {
        range: string;
        showLegend: string;
        hideLegend: string;
        export: string;
        refresh: string;
        empty: string;
        error: string;
        retry: string;
        loading: string;
        showData: string;
        hideData: string;
        category: string;
        value: string;
        share: string;
        total: string;
        legend: string;
        toggleSeries: (name: string) => string;
        keyboardHint: string;
        point: (name: string, value: string) => string;
    };
    utilization: {
        seeDetails: string;
        filter: string;
        capacity: string;
        warning: string;
        danger: string;
        segments: string;
        percentLine: (name: string, pct: string) => string;
        barSummary: (label: string, total: string, parts: string) => string;
        donutSummary: (label: string, value: string, of: string, warn: string, danger: string) => string;
        status: {
            ok: string;
            warn: string;
            danger: string;
        };
    };
};
