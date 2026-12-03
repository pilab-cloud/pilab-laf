import * as React from "react";
export type TerminalState = "connecting" | "open" | "closed" | "error";
/** Byte/text pipe used instead of a WebSocket (tests, demos, custom protocols). */
export interface TerminalTransport {
    /** Subscribe to output from the remote side; returns an unsubscribe function. */
    onData(cb: (data: string | Uint8Array) => void): () => void;
    /** Send keystrokes to the remote side. */
    write(data: string): void;
    /** Optional lifecycle hook; call `cb("closed")` / `cb("error")` when the remote goes away. */
    onState?(cb: (state: TerminalState) => void): () => void;
    close?(): void;
}
export interface TerminalProps {
    /** WebSocket URL (ignored when `transport` is given). */
    url?: string;
    transport?: TerminalTransport;
    onClose?: (event?: {
        code?: number;
        reason?: string;
    }) => void;
    onStateChange?: (state: TerminalState) => void;
    fontSize?: number;
    className?: string;
    /** Height of the terminal viewport; defaults to 20rem. */
    height?: string;
}
export declare function Terminal({ url, transport, onClose, onStateChange, fontSize, className, height }: TerminalProps): React.JSX.Element;
