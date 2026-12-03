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
export {
  trackerEn
};
//# sourceMappingURL=tracker.en.js.map