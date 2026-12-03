const realtimeHu = {
  state: {
    connecting: "Kapcsol\xF3d\xE1s",
    open: "\xC9l\u0151",
    reconnecting: "\xDAjrakapcsol\xF3d\xE1s",
    closed: "Sz\xE9tkapcsolva",
    error: "A kapcsolat sikertelen"
  },
  badge: {
    group: "Kapcsolat \xE1llapota",
    reconnect: "\xDAjrakapcsol\xF3d\xE1s",
    announce: (state) => `Kapcsolat \xE1llapota: ${state}`,
    offline: "Nincs h\xE1l\xF3zat"
  },
  stale: {
    paused: "Az \xE9l\u0151 friss\xEDt\xE9sek sz\xFCnetelnek",
    pausedSince: (ago) => `Az \xE9l\u0151 friss\xEDt\xE9sek sz\xFCnetelnek \u2014 utols\xF3 friss\xEDt\xE9s ${ago}`,
    reconnect: "\xDAjrakapcsol\xF3d\xE1s",
    justNow: "\xE9pp most",
    seconds: (n) => `${n} mp-e`,
    minutes: (n) => `${n} perce`,
    hours: (n) => `${n} \xF3r\xE1ja`
  }
};
export {
  realtimeHu
};
//# sourceMappingURL=realtime.hu.js.map