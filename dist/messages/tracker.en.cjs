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
var tracker_en_exports = {};
__export(tracker_en_exports, {
  trackerEn: () => trackerEn
});
module.exports = __toCommonJS(tracker_en_exports);
const trackerEn = {
  labelPicker: {
    label: "Labels",
    placeholder: "Filter labels\u2026",
    newColour: "New label colour",
    colour: (n) => `Colour ${n}`,
    create: (q) => `Create label \u201C${q}\u201D`
  },
  reaction: {
    add: "Add reaction",
    reactedBy: (emoji, users) => `${emoji} ${users.join(", ")}`,
    toggle: (emoji, n) => `${emoji} ${n}`
  },
  timeline: {
    edited: "edited",
    actions: "Comment actions",
    more: (n) => `${n} more updates`,
    fewer: "Show fewer updates",
    timeline: "Activity"
  },
  optionPicker: { search: "Search\u2026", empty: "No results", none: "None" },
  issue: { select: (key) => `Select ${key}`, overdue: "Overdue", comments: (n) => `${n} comments`, due: "Due" },
  progress: { todo: "To do", doing: "In progress", done: "Done", summary: (pct) => `${pct}% complete` }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  trackerEn
});
//# sourceMappingURL=tracker.en.cjs.map