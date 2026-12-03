const trackerHu = {
  labelPicker: {
    label: "C\xEDmk\xE9k",
    placeholder: "C\xEDmk\xE9k sz\u0171r\xE9se\u2026",
    newColour: "\xDAj c\xEDmke sz\xEDne",
    colour: (n) => `${n}. sz\xEDn`,
    create: (q) => `\u201E${q}\u201D c\xEDmke l\xE9trehoz\xE1sa`
  },
  reaction: {
    add: "Reakci\xF3 hozz\xE1ad\xE1sa",
    reactedBy: (emoji, users) => `${emoji} ${users.join(", ")}`,
    toggle: (emoji, n) => `${emoji} ${n}`
  },
  timeline: {
    edited: "szerkesztve",
    actions: "Megjegyz\xE9s m\u0171veletei",
    more: (n) => `${n} tov\xE1bbi friss\xEDt\xE9s`,
    fewer: "Kevesebb friss\xEDt\xE9s mutat\xE1sa",
    timeline: "Tev\xE9kenys\xE9g"
  },
  optionPicker: { search: "Keres\xE9s\u2026", empty: "Nincs tal\xE1lat", none: "Nincs" },
  issue: { select: (key) => `${key} kijel\xF6l\xE9se`, overdue: "Lej\xE1rt", comments: (n) => `${n} megjegyz\xE9s`, due: "Hat\xE1rid\u0151" },
  progress: { todo: "Teend\u0151", doing: "Folyamatban", done: "K\xE9sz", summary: (pct) => `${pct}% k\xE9sz` }
};
export {
  trackerHu
};
//# sourceMappingURL=tracker.hu.js.map