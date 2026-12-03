const autocompleteHu = {
  autocomplete: {
    clear: "T\xF6rl\xE9s",
    create: (q) => `\u201E${q}\u201D l\xE9trehoz\xE1sa`,
    empty: "Nincs tal\xE1lat",
    loading: "Bet\xF6lt\xE9s\u2026",
    error: "A lehet\u0151s\xE9gek bet\xF6lt\xE9se nem siker\xFClt",
    retry: "\xDAjra",
    remove: (name) => `${name} elt\xE1vol\xEDt\xE1sa`,
    toggle: "Lehet\u0151s\xE9gek megjelen\xEDt\xE9se"
  },
  chips: {
    duplicate: (tag) => `\u201E${tag}\u201D m\xE1r hozz\xE1 van adva`,
    max: (n) => `Legfeljebb ${n} elem adhat\xF3 meg`,
    invalid: (tag) => `\u201E${tag}\u201D \xE9rv\xE9nytelen`,
    remove: (tag) => `${tag} elt\xE1vol\xEDt\xE1sa`
  },
  quickSearch: {
    label: "Keres\xE9s a lelt\xE1rban",
    placeholder: "Keres\xE9s a lelt\xE1rban\u2026",
    loading: "Keres\xE9s\u2026",
    empty: (q) => `Nincs tal\xE1lat erre: \u201E${q}\u201D`,
    error: "A keres\xE9s nem siker\xFClt",
    retry: "\xDAjra",
    recent: "Legut\xF3bbi keres\xE9sek",
    clearRecent: "Legut\xF3bbi keres\xE9sek t\xF6rl\xE9se",
    hint: "\xCDrjon be valamit virtu\xE1lis g\xE9pek, hosztok, adatt\xE1rol\xF3k \xE9s h\xE1l\xF3zatok keres\xE9s\xE9hez",
    results: (n) => `${n} tal\xE1lat`
  }
};
export {
  autocompleteHu
};
//# sourceMappingURL=autocomplete.hu.js.map