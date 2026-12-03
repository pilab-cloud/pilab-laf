import * as React from "react";
export interface KanbanColumn {
    id: string;
    title: string;
    /** Work-in-progress limit; the header warns when the column holds more cards. */
    wipLimit?: number;
}
export interface KanbanCard {
    id: string;
    columnId: string;
    title: string;
    description?: React.ReactNode;
}
export interface KanbanBoardProps {
    columns: KanbanColumn[];
    /** Cards in display order; per-column order follows array order. */
    cards: KanbanCard[];
    /** Optimistic: the board shows the move immediately and rolls back if the promise rejects. */
    onMove?: (cardId: string, toColumn: string, index: number) => void | Promise<void>;
    renderCard?: (card: KanbanCard) => React.ReactNode;
    /** Accessible name of the board. */
    label: string;
    className?: string;
}
/**
 * Kanban board. Pointer drag via dnd-kit; keyboard: focus a card, Space lifts it,
 * ←/→ change column, ↑/↓ reorder, Space drops, Escape cancels. Moves are announced politely.
 */
export declare function KanbanBoard({ columns, cards, onMove, renderCard, label, className }: KanbanBoardProps): React.JSX.Element;
