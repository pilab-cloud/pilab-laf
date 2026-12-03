import * as React from "react";
import { type Extension } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
/** Theme driven by the runtime CSS variables, so tenants/dark mode apply without rebuilding. */
export declare const lafTheme: Extension;
export interface CmHostProps {
    value: string;
    onChange?: (value: string) => void;
    extensions: Extension[];
    readOnly?: boolean;
    label: string;
    minHeight: string;
    className?: string;
    onReady?: (view: EditorView | null) => void;
}
/** Owns an EditorView; `value` is the source of truth, `extensions` may change between renders. */
export declare function CmHost({ value, onChange, extensions, readOnly, label, minHeight, className, onReady }: CmHostProps): React.JSX.Element;
