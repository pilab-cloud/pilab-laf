import * as React from "react";
export type ErrorVariant = "403" | "404" | "500" | "offline" | "session-expired";
export declare function ErrorPage({ variant, title, description, action, requestId, requestIdLabel: requestIdLabelProp, className, }: {
    variant: ErrorVariant;
    title?: string;
    description?: React.ReactNode;
    /** Primary action, e.g. a "Back to dashboard" Button. */
    action?: React.ReactNode;
    /** Copyable correlation id for support. */
    requestId?: string;
    requestIdLabel?: string;
    className?: string;
}): React.JSX.Element;
interface BoundaryProps {
    children: React.ReactNode;
    /** Custom fallback; defaults to the 500 ErrorPage with a retry button. */
    fallback?: (error: Error, reset: () => void) => React.ReactNode;
    onError?: (error: Error, info: React.ErrorInfo) => void;
    onReset?: () => void;
    /** Changing any value resets the boundary. */
    resetKeys?: unknown[];
    retryLabel?: string;
    requestId?: (error: Error) => string | undefined;
}
export declare class LafErrorBoundary extends React.Component<BoundaryProps, {
    error: Error | null;
}> {
    state: {
        error: Error | null;
    };
    static getDerivedStateFromError(error: Error): {
        error: Error;
    };
    componentDidCatch(error: Error, info: React.ErrorInfo): void;
    componentDidUpdate(prev: BoundaryProps): void;
    reset: () => void;
    render(): string | number | bigint | boolean | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | React.JSX.Element | null | undefined;
}
export {};
