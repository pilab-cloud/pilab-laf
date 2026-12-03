import * as React from "react";
import { type MarkdownProps } from "./markdown.cjs";
import { type MentionSource, type ReferenceSource } from "./mentions.cjs";
export interface MarkdownEditorLabels {
    write: string;
    preview: string;
    toolbar: string;
    bold: string;
    italic: string;
    code: string;
    link: string;
    list: string;
    taskList: string;
    quote: string;
    uploading: string;
    nothingToPreview: string;
    suggestions: string;
    editor: string;
}
export interface MarkdownEditorProps {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    /** Ctrl/⌘+Enter. */
    onSubmit?: (value: string) => void;
    /** Pasted / dropped files; resolve to the URL to embed as `![name](url)`. `report` updates the placeholder's progress (0–100). */
    onUpload?: (file: File, report: (percent: number) => void) => Promise<string>;
    /** Which dropped/pasted files go to `onUpload`; default images only. */
    uploadAccept?: (file: File) => boolean;
    mentions?: MentionSource;
    references?: ReferenceSource;
    resolveLink?: MarkdownProps["resolveLink"];
    renderReference?: MarkdownProps["renderReference"];
    placeholder?: string;
    rows?: number;
    readOnly?: boolean;
    /** Show Write and Preview side by side from 1024 px up; default true. */
    split?: boolean;
    labels?: Partial<MarkdownEditorLabels>;
    className?: string;
}
/** Markdown editor on CodeMirror 6: toolbar, Write/Preview, mentions/references, paste & drop uploads. */
export declare function MarkdownEditor({ value, defaultValue, onChange, onSubmit, onUpload, uploadAccept, mentions, references, resolveLink, renderReference, placeholder, rows, readOnly, split, labels, className, }: MarkdownEditorProps): React.JSX.Element;
