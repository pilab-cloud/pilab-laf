import * as React from "react";
import { type Extension } from "@codemirror/state";
export interface CodeDiagnostic {
    /** 1-based line. */
    line: number;
    message: string;
}
export type CodeLanguage = "json" | "yaml" | "text";
export interface CodeEditorProps {
    value: string;
    onChange?: (value: string) => void;
    language?: CodeLanguage;
    /** Accessible name of the editing surface. */
    label: string;
    rows?: number;
    readOnly?: boolean;
    /** Error gutter markers + line highlight. */
    diagnostics?: CodeDiagnostic[];
    className?: string;
}
/** Parse error of a JSON document as a diagnostic (line is best effort from the engine's position hint). */
export declare function jsonDiagnostics(text: string): CodeDiagnostic[];
/** Tab indents; Esc then Tab leaves the editor (keyboard-trap escape hatch). */
export declare function tabKeymap(): Extension;
/** CodeMirror 6 code editor (JSON / YAML / plain text), themed via CSS variables. */
export declare function CodeEditor({ value, onChange, language, label, rows, readOnly, diagnostics, className }: CodeEditorProps): React.JSX.Element;
