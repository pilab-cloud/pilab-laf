import * as React from "react";
export type TaskStatus = "queued" | "running" | "ok" | "failed" | "cancelled";
export interface TaskItem {
    id: string;
    name: string;
    target?: string;
    /** Opaque id passed to `onOpenTarget`. */
    targetId?: string;
    initiator?: string;
    status: TaskStatus;
    /** 0–100 while running */
    progress?: number;
    started?: string;
    /** Elapsed / total time in ms; shown via `format.duration`. */
    durationMs?: number;
    /** Extra detail shown when the row is expanded. */
    detail?: string;
    error?: string;
}
export declare function TaskPanel({ tasks, onCancel, onRetry, onOpenTarget, filterable, currentUser, docked, labels: labelsProp, }: {
    tasks: TaskItem[];
    onCancel?: (id: string) => void;
    onRetry?: (id: string) => void;
    /** Makes the target a link-button. */
    onOpenTarget?: (task: TaskItem) => void;
    /** Mine/All and status filters. */
    filterable?: boolean;
    /** Matched against `initiator` for the "Mine" filter. */
    currentUser?: string;
    /** Flat styling for use inside a docked split pane. */
    docked?: boolean;
    labels?: {
        cancel: string;
        retry: string;
        empty: string;
        all?: string;
        mine?: string;
        status?: string;
        details?: string;
        openTarget?: string;
    };
}): React.JSX.Element;
export declare function UserMenu({ name, email, tenant, avatarSrc, items, signOutLabel: signOutLabelProp, onSignOut, impersonating, expiresAt, expiryWarnMs, expiryLabel, }: {
    name: string;
    email?: string;
    tenant?: string;
    /** Photo for the trigger; initials of `name` otherwise. */
    avatarSrc?: string;
    items?: {
        id: string;
        label: string;
        icon?: React.ReactNode;
        onSelect: () => void;
    }[];
    signOutLabel?: string;
    onSignOut: () => void;
    /** Admin acting as another user. */
    impersonating?: {
        as: string;
        onStop: () => void;
        stopLabel?: string;
    };
    /** Session expiry; a warning row appears once less than `expiryWarnMs` remain. */
    expiresAt?: Date | string | number;
    expiryWarnMs?: number;
    expiryLabel?: (remaining: string) => string;
}): React.JSX.Element;
