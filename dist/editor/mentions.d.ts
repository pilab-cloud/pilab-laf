import type { CompletionSource } from "@codemirror/autocomplete";
export interface MentionItem {
    id: string;
    label: string;
    avatar?: string;
}
export interface ReferenceItem {
    id: string;
    key: string;
    title: string;
    status?: string;
}
export type MentionSource = (query: string) => Promise<MentionItem[]> | MentionItem[];
export type ReferenceSource = (query: string) => Promise<ReferenceItem[]> | ReferenceItem[];
export interface MarkdownRef {
    kind: "mention" | "issue";
    /** User id / handle, or issue key (`PIL-12`, `123`). */
    id: string;
}
/** Maps a reference to a URL; return `undefined` to render it as a plain chip. */
export type ResolveLink = (ref: MarkdownRef) => string | undefined;
interface Node {
    type: string;
    value?: string;
    url?: string;
    children?: Node[];
    data?: Record<string, unknown>;
}
/** Remark plugin: turns `@user` and `#KEY-1` / `#123` in prose into `mention:` / `issue:` links. */
export declare function remarkReferences(): (tree: Node) => void;
/** Numbers GFM task-list items in document order so `onTaskToggle(index)` can address them. */
export declare function remarkTaskIndex(): (tree: Node) => void;
/** CodeMirror completion sources for `@` (mentions) and `#` (references). */
export declare function createMentionCompletion(get: () => {
    mentions?: MentionSource;
    references?: ReferenceSource;
}): CompletionSource;
export {};
