const autocompleteEn = {
  autocomplete: {
    clear: "Clear",
    create: (q) => `Create \u201C${q}\u201D`,
    empty: "No results",
    loading: "Loading\u2026",
    error: "Couldn't load options",
    retry: "Retry",
    remove: (name) => `Remove ${name}`,
    toggle: "Show options"
  },
  chips: {
    duplicate: (tag) => `\u201C${tag}\u201D is already added`,
    max: (n) => `At most ${n} items allowed`,
    invalid: (tag) => `\u201C${tag}\u201D is not valid`,
    remove: (tag) => `Remove ${tag}`
  },
  quickSearch: {
    label: "Search inventory",
    placeholder: "Search inventory\u2026",
    loading: "Searching\u2026",
    empty: (q) => `No results for \u201C${q}\u201D`,
    error: "Search failed",
    retry: "Retry",
    recent: "Recent searches",
    clearRecent: "Clear recent searches",
    hint: "Type to search VMs, hosts, datastores and networks",
    results: (n) => n === 1 ? "1 result" : `${n} results`
  }
};
export {
  autocompleteEn
};
//# sourceMappingURL=autocomplete.en.js.map