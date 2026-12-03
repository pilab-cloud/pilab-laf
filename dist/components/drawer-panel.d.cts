import * as React from "react";
import type { DrawerPlacement } from "./app-frame.cjs";
import { type AppFrameLabels } from "./frame-context.cjs";
export interface DrawerPanelProps {
    /** Controlled visibility; omit for uncontrolled. A closed panel renders nothing. */
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** `left`/`right` are logical (they follow the writing direction, like `start`/`end`). */
    placement?: DrawerPlacement;
    /** `push` takes space from the content; `overlay` floats above it (always below 860px). */
    mode?: "push" | "overlay";
    title: string;
    icon?: React.ReactNode;
    /** Extra header controls, before the collapse/close buttons. */
    actions?: React.ReactNode;
    footer?: React.ReactNode;
    /** Width (start/end) or height (bottom) in px. */
    size?: number;
    defaultSize?: number;
    onSizeChange?: (size: number) => void;
    minSize?: number;
    maxSize?: number;
    /** Adds a keyboard- and pointer-operable splitter on the inner edge. */
    resizable?: boolean;
    collapsible?: boolean;
    collapsed?: boolean;
    defaultCollapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    closable?: boolean;
    /** Moves focus into the panel when it opens and back to the opener when it closes; Escape closes. */
    manageFocus?: boolean;
    labels?: Partial<AppFrameLabels>;
    className?: string;
    children?: React.ReactNode;
}
/**
 * Non-modal panel that lives in the page flow (use the modal `Drawer` for blocking tasks). Inside `AppFrame`
 * pass it as `drawer`; elsewhere place it in a flex row/column, inside a `relative` parent for overlay mode.
 * It renders an `<aside>` landmark, so keep it outside `<main>`.
 */
export declare function DrawerPanel({ open: openProp, defaultOpen, onOpenChange, placement: placementProp, mode, title, icon, actions, footer, size: sizeProp, defaultSize, onSizeChange, minSize, maxSize, resizable, collapsible, collapsed: collapsedProp, defaultCollapsed, onCollapsedChange, closable, manageFocus, labels, className, children, }: DrawerPanelProps): React.JSX.Element | null;
/** Alias of `DrawerPanel`, for readers looking for the inline counterpart of the modal `Drawer`. */
export declare const InlineDrawer: typeof DrawerPanel;
