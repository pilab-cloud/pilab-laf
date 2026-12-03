import * as React from "react";
import { type MarkdownRef, type ResolveLink } from "./mentions.cjs";
export interface MarkdownProps {
    children: string;
    className?: string;
    /** Resolves `@user` / `#KEY-1` to a URL; unresolved references render as plain chips. */
    resolveLink?: ResolveLink;
    /** Wrap a reference element, e.g. in a HoverCard. */
    renderReference?: (ref: MarkdownRef, element: React.ReactElement) => React.ReactNode;
    /** Makes task-list checkboxes interactive; `index` counts task items in document order. */
    onTaskToggle?: (index: number, checked: boolean) => void;
    /** Heading anchors (`#slug`); default true. */
    headingAnchors?: boolean;
}
/** Sanitised Markdown renderer (ADR-5): React elements only, never raw HTML. */
export declare function Markdown({ children, className, resolveLink, renderReference, onTaskToggle, headingAnchors }: MarkdownProps): React.JSX.Element;
