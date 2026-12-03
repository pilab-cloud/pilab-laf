const dashboardEn = {
  card: { loading: "Loading" },
  metric: {
    loading: "Loading metric",
    error: "Could not load this metric",
    retry: "Retry",
    increase: (v) => `Increased by ${v}`,
    decrease: (v) => `Decreased by ${v}`,
    unchanged: "No change",
    good: "favourable",
    bad: "unfavourable",
    trend: (name) => `${name} trend`
  },
  gauge: { valueText: (value, max) => `${value} of ${max}`, ok: "Normal", warn: "Warning", danger: "Critical" },
  status: { total: "Total", showStatus: (name, n) => `${name}: ${n}` },
  alert: { showDetails: "Show details", hideDetails: "Hide details", more: (n) => `Show ${n} more`, less: "Show fewer" },
  toast: { region: "Notifications", dismiss: "Dismiss notification" },
  chart: {
    range: "Time range",
    showLegend: "Show legend",
    hideLegend: "Hide legend",
    export: "Export",
    refresh: "Refresh",
    empty: "No data for this period",
    error: "Could not load the chart",
    retry: "Retry",
    loading: "Loading chart",
    showData: "Show data table",
    hideData: "Hide data table",
    category: "Category",
    value: "Value",
    share: "Share",
    total: "Total",
    legend: "Legend",
    toggleSeries: (name) => `Toggle ${name}`,
    keyboardHint: "Use the arrow keys to move between data points, Home and End to jump, Escape to hide the tooltip.",
    point: (name, value) => `${name}: ${value}`
  },
  utilization: {
    seeDetails: "See details",
    filter: "Filter",
    capacity: "Capacity",
    warning: "Warning",
    danger: "Critical",
    segments: "Segments",
    percentLine: (name, pct) => `${name}: ${pct}`,
    barSummary: (label, total, parts) => `${label}: ${total} in total. ${parts}`,
    donutSummary: (label, value, of, warn, danger) => `${label}: ${value} ${of}. Warning threshold ${warn}, critical threshold ${danger}.`,
    status: { ok: "Normal", warn: "Above the warning threshold", danger: "Above the critical threshold" }
  }
};
export {
  dashboardEn
};
//# sourceMappingURL=dashboard.en.js.map