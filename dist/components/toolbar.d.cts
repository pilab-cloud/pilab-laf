import * as React from "react";
import { type ActionBarProps } from "./action-bar.cjs";
export interface ToolbarProps extends React.ComponentProps<"div"> {
    /** Stick to the top of the scroll container. */
    sticky?: boolean;
    /** Bulk-selection mode: shows the count and `bulkActions` in place of the regular content. */
    selectedCount?: number;
    bulkActions?: React.ReactNode;
    onClearSelection?: () => void;
    labels?: {
        selected?: (n: number) => string;
        clearSelection?: string;
    };
}
/**
 * Flexible, wrapping action row. With an `aria-label` it becomes `role="toolbar"` and ←/→ (mirrored in RTL), Home and End
 * move focus between its controls; text fields keep their own arrow keys.
 */
export declare function Toolbar({ className, sticky, selectedCount, bulkActions, onClearSelection, labels, children, onKeyDown, ...props }: ToolbarProps): React.JSX.Element;
/** Single line of toolbar content; use when a toolbar holds several rows (e.g. controls + filter chips). */
export declare function ToolbarContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export interface ToolbarGroupProps extends React.ComponentProps<"div"> {
    /** `pagination` and `align="end"` push the group to the inline end. */
    variant?: "filter" | "action" | "pagination";
    align?: "start" | "end";
}
export declare function ToolbarGroup({ variant, align, className, ...props }: ToolbarGroupProps): React.JSX.Element;
export declare function ToolbarItem({ grow, className, ...props }: React.ComponentProps<"div"> & {
    grow?: boolean;
}): React.JSX.Element;
/** Pushes the following items to the inline end. */
export declare function ToolbarSpacer({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export declare function ToolbarDivider({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/** `ActionBar` as a toolbar item: actions that do not fit collapse into an overflow menu. */
export declare function ToolbarActions({ className, ...props }: ActionBarProps): React.JSX.Element;
export interface ToolbarFilter {
    id: string;
    label: string;
    /** Chips with the same category are grouped under it. */
    category?: string;
}
export interface ToolbarFilterChipsProps {
    filters: ToolbarFilter[];
    onRemove?: (filter: ToolbarFilter) => void;
    onClearAll?: () => void;
    className?: string;
    labels?: {
        activeFilters?: string;
        removeFilter?: (label: string) => string;
        clearAll?: string;
    };
}
/** Row of applied filters with a "clear all" action. Renders nothing when empty. */
export declare function ToolbarFilterChips({ filters, onRemove, onClearAll, className, labels }: ToolbarFilterChipsProps): React.JSX.Element | null;
export interface ToolbarBulkProps {
    count: number;
    onClear?: () => void;
    children?: React.ReactNode;
    className?: string;
    labels?: {
        selected?: (n: number) => string;
        clearSelection?: string;
    };
}
/** Selected-count + actions strip, announced politely as the selection changes. */
export declare function ToolbarBulk({ count, onClear, children, className, labels }: ToolbarBulkProps): React.JSX.Element;
