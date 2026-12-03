import { type Virtualizer } from "@tanstack/react-virtual";
import * as React from "react";
/** Falls back to `initialRect` while the element has no layout (hidden or jsdom) so rows still render. */
export declare function observeRectWithFallback(inst: Virtualizer<HTMLDivElement, Element>, cb: (rect: {
    width: number;
    height: number;
}) => void): (() => void) | undefined;
/** Fixed-row-height windowing for long lists (TanStack Virtual). Rows render with absolute offsets. */
export declare function VirtualList<T>({ items, rowHeight, height, overscan, renderRow, label, className, onRangeChange, }: {
    items: T[];
    rowHeight: number;
    height: number;
    overscan?: number;
    renderRow: (item: T, index: number) => React.ReactNode;
    label: string;
    className?: string;
    /** Called with the last rendered index whenever the window moves. */
    onRangeChange?: (lastIndex: number) => void;
}): React.JSX.Element;
export interface InfiniteListProps<T> {
    items: T[];
    rowHeight: number;
    height: number;
    renderRow: (item: T, index: number) => React.ReactNode;
    label: string;
    hasMore: boolean;
    loading?: boolean;
    /** Fired when the last row scrolls into view while `hasMore` and not `loading`. */
    onEndReached: () => void;
    overscan?: number;
    className?: string;
    labels?: {
        loading?: string;
        loadMore?: string;
    };
}
/** Virtualized list with end-reached paging, a loading row and a keyboard-accessible "Load more" button. */
export declare function InfiniteList<T>({ items, rowHeight, height, renderRow, label, hasMore, loading, onEndReached, overscan, className, labels, }: InfiniteListProps<T>): React.JSX.Element;
