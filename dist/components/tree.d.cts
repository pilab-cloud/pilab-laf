import * as React from "react";
import { type MenuItemSpec } from "./menu-spec.cjs";
export type TreeStatus = "success" | "warning" | "danger" | "info" | "neutral";
export interface TreeNode {
    id: string;
    label: React.ReactNode;
    icon?: React.ReactNode;
    badge?: React.ReactNode;
    children?: TreeNode[];
    /** Children exist but are not loaded yet; expanding calls `loadChildren`. */
    hasChildren?: boolean;
    disabled?: boolean;
    /** Renders a status dot. */
    status?: TreeStatus;
    /** Plain-text label used for type-ahead when `label` is not a string. */
    textValue?: string;
}
export interface TreeViewProps {
    nodes: TreeNode[];
    label: string;
    /** Controlled expanded ids; omit for uncontrolled. */
    expanded?: string[];
    defaultExpanded?: string[];
    onExpandedChange?: (ids: string[]) => void;
    /** Controlled selection (a string in single mode, string[] also accepted); omit for uncontrolled. */
    selected?: string | string[];
    defaultSelected?: string | string[];
    /** Called with the id that was just selected (single mode: the selected id). */
    onSelect?: (id: string) => void;
    selection?: "single" | "multiple";
    onSelectedChange?: (ids: string[]) => void;
    /** Enter / double-click on an enabled node. */
    onActivate?: (id: string) => void;
    /** Lazily load children of a node with `hasChildren`; the parent should then update `nodes`. */
    loadChildren?: (id: string) => Promise<void>;
    /** Right-click, Shift+F10 and the Menu key. */
    contextMenu?: (id: string) => MenuItemSpec[];
    /** Move request produced by a drag adapter (see `treeDragAdapter` in `@pilab/laf/dnd`). */
    onMove?: (ids: string[], targetId: string, position: "inside" | "before" | "after") => void;
    /** Hook point for drag & drop; keeps dnd-kit out of the core entry. */
    dragAdapter?: TreeDragAdapter;
    /** Force (true) or disable (false) virtualization; automatic above 500 visible rows. */
    virtual?: boolean;
    /** Viewport height in px when virtualized. */
    height?: number;
    rowHeight?: number;
    labels?: {
        loading?: string;
        error?: string;
        retry?: string;
        contextMenu?: string;
    };
    className?: string;
}
export type TreeDropPosition = "inside" | "before" | "after";
export interface TreeDragAdapter {
    /** Wraps the tree; receives the move callback and the current selection. */
    Root: React.ComponentType<{
        children: React.ReactNode;
        selectedIds: string[];
        onMove: (ids: string[], targetId: string, position: TreeDropPosition) => void;
    }>;
    /** Rendered instead of the treeitem `div`; identifies the node through `data-tree-id`. */
    Row: React.ElementType;
}
export declare function TreeView({ nodes, label, expanded: expandedProp, defaultExpanded, onExpandedChange, selected: selectedProp, defaultSelected, onSelect: onSelectProp, selection, onSelectedChange, onActivate, loadChildren, contextMenu, onMove, dragAdapter, virtual, height, rowHeight, labels, className, }: TreeViewProps): React.JSX.Element;
