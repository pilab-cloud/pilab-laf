import * as React from "react";
export declare function Spinner({ size, label: labelProp, className, }: {
    size?: "sm" | "md" | "lg";
    label?: string;
    className?: string;
}): React.JSX.Element;
export declare function Skeleton({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export type ToastTone = "success" | "error" | "warning" | "info";
export interface ToastOptions {
    tone?: ToastTone;
    title: React.ReactNode;
    /** Secondary line under the title. */
    description?: React.ReactNode;
    /** Close button; default true. */
    dismissible?: boolean;
    /** Called when the toast goes away for any reason (timeout, close button, action, `dismiss`). */
    onClose?: () => void;
    action?: {
        label: string;
        onClick: () => void;
    };
    /** ms; defaults to 4000 (8000 for errors). 0 keeps the toast until dismissed. */
    duration?: number;
}
interface ToastContextValue {
    toast: (options: ToastOptions) => number;
    dismiss: (id: number) => void;
    dismissAll: () => void;
}
/** Alias of `useToast` (same API: `toast`, `dismiss`, `dismissAll`). */
export declare function useToasts(): ToastContextValue;
export declare function useToast(): ToastContextValue;
declare const positionClass: {
    "bottom-end": string;
    "bottom-start": string;
    "top-end": string;
    "top-start": string;
};
/**
 * Mount once near the app root; render toasts with `useToast().toast(...)`. At most `max` toasts are visible, the rest
 * queue and appear (with a fresh timer) as space frees up. Timers pause while a toast is hovered or focused.
 */
type ToastProviderProps = {
    children: React.ReactNode;
    max?: number;
    position?: keyof typeof positionClass;
    /** Accessible name of the notification region. */
    label?: string;
};
/** A provider nested inside another one reuses the outer region (one live landmark per page). */
export declare function ToastProvider(props: ToastProviderProps): React.JSX.Element;
export {};
