const realtimeEn = {
  state: {
    connecting: "Connecting",
    open: "Live",
    reconnecting: "Reconnecting",
    closed: "Disconnected",
    error: "Connection failed"
  },
  badge: {
    group: "Connection status",
    reconnect: "Reconnect",
    announce: (state) => `Connection status: ${state}`,
    offline: "Offline"
  },
  stale: {
    paused: "Live updates paused",
    pausedSince: (ago) => `Live updates paused \u2014 last update ${ago}`,
    reconnect: "Reconnect",
    justNow: "just now",
    seconds: (n) => `${n} s ago`,
    minutes: (n) => `${n} min ago`,
    hours: (n) => `${n} h ago`
  }
};
export {
  realtimeEn
};
//# sourceMappingURL=realtime.en.js.map