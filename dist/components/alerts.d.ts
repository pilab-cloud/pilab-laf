import * as React from "react";
/** `error`/`danger` and `warn`/`warning` are aliases (the original `Alert` used `error`/`warning`, `Banner` used `warn`). */
export type AlertTone = "info" | "success" | "warning" | "warn" | "danger" | "error" | "neutral";
export interface AlertProps {
    tone?: AlertTone;
    /** Alias of `tone`; wins when both are given. */
    variant?: AlertTone;
    title?: React.ReactNode;
    description?: React.ReactNode;
    /** Buttons/links shown below the text. */
    actions?: React.ReactNode;
    /** Shows a close button. */
    onClose?: () => void;
    closeLabel?: string;
    /** Tighter padding, no icon spacing. */
    compact?: boolean;
    /** No box: just icon and text, for use inside forms and cards. */
    inline?: boolean;
    /** Extra content revealed by a "Show details" disclosure. */
    detail?: React.ReactNode;
    /** Overrides the severity-based role (`alert` for warning/danger, `status` otherwise). */
    role?: "alert" | "status" | "note";
    className?: string;
    children?: React.ReactNode;
}
export declare function Alert({ tone, variant, title, description, actions, onClose, closeLabel, compact, inline, detail, role, className, children }: AlertProps): React.JSX.Element;
/** Vertical stack of alerts; with `max`, the rest hide behind a "Show N more" button. */
export declare function AlertGroup({ max, label, className, children }: {
    max?: number;
    label?: string;
    className?: string;
    children: React.ReactNode;
}): React.JSX.Element;
/** Page-wide message above the app chrome. `danger` is announced assertively (`role="alert"`), the rest politely. */
export declare function Banner({ tone, action, onDismiss, dismissLabel, sticky, className, children, }: {
    tone?: AlertTone;
    action?: React.ReactNode;
    onDismiss?: () => void;
    dismissLabel?: string;
    /** Sticks to the top of the scroll container. */
    sticky?: boolean;
    className?: string;
    children: React.ReactNode;
}): React.JSX.Element;
