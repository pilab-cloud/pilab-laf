"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var tracker_hu_exports = {};
__export(tracker_hu_exports, {
  trackerHu: () => trackerHu
});
module.exports = __toCommonJS(tracker_hu_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  trackerHu
});
//# sourceMappingURL=tracker.hu.cjs.map