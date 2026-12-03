import * as React from "react";
export interface SortableItemState {
    index: number;
    dragging: boolean;
    /** Spread on the element that should start the drag (the handle). */
    handleProps: React.HTMLAttributes<HTMLElement> & {
        ref: (el: HTMLElement | null) => void;
    };
}
export interface SortableListProps<T> {
    items: T[];
    getId: (item: T) => string;
    /** Plain-text name used in screen-reader announcements and the handle label. */
    getLabel?: (item: T) => string;
    onReorder: (items: T[], move: {
        id: string;
        from: number;
        to: number;
    }) => void;
    renderItem: (item: T, state: SortableItemState) => React.ReactNode;
    /** Accessible name of the list. */
    label: string;
    /** Use a dedicated grip button (default) instead of making the whole row the drag target. */
    handle?: boolean;
    className?: string;
}
/** Vertical reorder list: drag handle, keyboard (Space lift, ↑↓ move, Space drop) and live announcements. */
export declare function SortableList<T>({ items, getId, getLabel, onReorder, renderItem, label, handle, className }: SortableListProps<T>): React.JSX.Element;
