export declare const trackerEn: {
    labelPicker: {
        label: string;
        placeholder: string;
        newColour: string;
        colour: (n: number) => string;
        create: (q: string) => string;
    };
    reaction: {
        add: string;
        reactedBy: (emoji: string, users: string[]) => string;
        toggle: (emoji: string, n: number) => string;
    };
    timeline: {
        edited: string;
        actions: string;
        more: (n: number) => string;
        fewer: string;
        timeline: string;
    };
    optionPicker: {
        search: string;
        empty: string;
        none: string;
    };
    issue: {
        select: (key: string) => string;
        overdue: string;
        comments: (n: number) => string;
        due: string;
    };
    progress: {
        todo: string;
        doing: string;
        done: string;
        summary: (pct: number) => string;
    };
};
