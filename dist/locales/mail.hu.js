const mailHu = {
  queueStatus: { PENDING: "F\xFCgg\u0151ben", DELIVERED: "K\xE9zbes\xEDtve", TRANSIENT_FAILURE: "\xDAjrapr\xF3b\xE1l\xE1s", PERMANENT_FAILURE: "Sikertelen", UNKNOWN: "Ismeretlen" },
  quota: {
    label: "T\xE1rhelykv\xF3ta",
    usage: (used, total, pct) => `${used} / ${total} (${pct})`,
    unlimited: (used) => `${used} felhaszn\xE1lva, nincs kv\xF3ta`
  },
  health: {
    label: "Szolg\xE1ltat\xE1sok \xE1llapota",
    status: { up: "M\u0171k\xF6dik", degraded: "Cs\xF6kkent teljes\xEDtm\xE9ny", down: "Le\xE1llt", unknown: "Ismeretlen" }
  },
  dns: {
    label: "DNS-rekordok",
    type: "T\xEDpus",
    host: "Hoszt",
    value: "\xC9rt\xE9k",
    purpose: "C\xE9l",
    status: "\xC1llapot",
    copy: (host) => `${host} \xE9rt\xE9k\xE9nek m\xE1sol\xE1sa`,
    copied: "M\xE1solva",
    empty: "Nincs DNS-rekord",
    state: { verified: "Ellen\u0151rizve", missing: "Hi\xE1nyzik", mismatch: "Elt\xE9r\xE9s", optional: "Opcion\xE1lis", unknown: "Nincs ellen\u0151rizve" }
  },
  timeline: { label: "K\xE9zbes\xEDt\xE9si id\u0151vonal", elapsed: (ms) => `+${ms}`, empty: "Nincs r\xF6gz\xEDtett l\xE9p\xE9s" }
};
export {
  mailHu
};
//# sourceMappingURL=mail.hu.js.map