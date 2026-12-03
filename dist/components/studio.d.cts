import * as React from "react";
import { type TaskItem } from "./inventory.cjs";
export declare function OverflowTabs({ tabs, maxVisible, moreLabel: moreLabelProp, onSelect, }: {
    tabs: {
        value: string;
        label: string;
    }[];
    maxVisible?: number;
    moreLabel?: string;
    /** Needed so menu items can switch a controlled <Tabs>. */
    onSelect: (value: string) => void;
}): React.JSX.Element;
export declare function DockedTaskPanel({ tasks, onCancel, onRetry, title: titleProp, defaultOpen, }: {
    tasks: TaskItem[];
    onCancel?: (id: string) => void;
    onRetry?: (id: string) => void;
    title?: string;
    defaultOpen?: boolean;
}): React.JSX.Element;
export type TopologyNode = {
    id: string;
    label: string;
    x: number;
    y: number;
    tone?: "ok" | "warn" | "danger";
};
export type TopologyEdge = {
    from: string;
    to: string;
};
export declare function TopologyGraph({ nodes, edges, label, width, height, onSelect, selectedId, }: {
    nodes: TopologyNode[];
    edges: TopologyEdge[];
    label: string;
    width?: number;
    height?: number;
    onSelect?: (id: string) => void;
    selectedId?: string;
}): React.JSX.Element;
declare const rules: Record<string, [RegExp, string][]>;
export declare function highlight(code: string, language: keyof typeof rules): {
    text: string;
    cls?: string;
}[];
/** Dependency-free textarea editor; the CodeMirror one lives in `@pilab/laf/editor`. */
export declare function CodeEditorLite({ value, onChange, language, label, rows, }: {
    value: string;
    onChange: (value: string) => void;
    language?: keyof typeof rules;
    label: string;
    rows?: number;
}): React.JSX.Element;
/** @deprecated alias kept for compatibility; prefer `CodeEditorLite`. */
export declare const CodeEditor: typeof CodeEditorLite;
export {};
