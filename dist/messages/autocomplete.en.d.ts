export declare const autocompleteEn: {
    autocomplete: {
        clear: string;
        create: (q: string) => string;
        empty: string;
        loading: string;
        error: string;
        retry: string;
        remove: (name: string) => string;
        toggle: string;
    };
    chips: {
        duplicate: (tag: string) => string;
        max: (n: number) => string;
        invalid: (tag: string) => string;
        remove: (tag: string) => string;
    };
    quickSearch: {
        label: string;
        placeholder: string;
        loading: string;
        empty: (q: string) => string;
        error: string;
        retry: string;
        recent: string;
        clearRecent: string;
        hint: string;
        results: (n: number) => string;
    };
};
