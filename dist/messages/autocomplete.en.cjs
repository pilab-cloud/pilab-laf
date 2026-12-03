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
var autocomplete_en_exports = {};
__export(autocomplete_en_exports, {
  autocompleteEn: () => autocompleteEn
});
module.exports = __toCommonJS(autocomplete_en_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  autocompleteEn
});
//# sourceMappingURL=autocomplete.en.cjs.map