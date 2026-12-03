import * as React from "react";
import { type ConsoleStatus, type ConsoleFrameProps } from "../components/vsphere-objects.cjs";
/** The subset of the noVNC `RFB` instance this wrapper drives. */
export interface RfbInstance {
    viewOnly: boolean;
    scaleViewport: boolean;
    clipViewport: boolean;
    addEventListener(type: string, cb: (e: CustomEvent) => void): void;
    removeEventListener?(type: string, cb: (e: CustomEvent) => void): void;
    disconnect(): void;
    sendCtrlAltDel(): void;
    sendKey?(keysym: number, code: string | null, down?: boolean): void;
    sendCredentials?(c: {
        username?: string;
        password?: string;
    }): void;
    clipboardPasteFrom?(text: string): void;
    toBlob?(cb: (b: Blob | null) => void, type?: string): void;
}
export type RfbConstructor = new (target: HTMLElement, urlOrChannel: string | WebSocket, options?: Record<string, unknown>) => RfbInstance;
export type RfbLoader = () => Promise<{
    default: RfbConstructor;
}>;
export interface VncConsoleProps {
    url?: string;
    password?: string;
    username?: string;
    viewOnly?: boolean;
    scaleViewport?: boolean;
    clipViewport?: boolean;
    onStatusChange?: (status: ConsoleStatus) => void;
    /** Replace the lazy `@novnc/novnc` import (custom builds, tests, demos). */
    loadRfb?: RfbLoader;
    /** Forwarded to the surrounding ConsoleFrame (e.g. `keyCombos`, `labels`). */
    frameProps?: Pick<ConsoleFrameProps, "keyCombos" | "labels">;
    className?: string;
}
export declare function VncConsole({ url, password, username, viewOnly: viewOnlyProp, scaleViewport, clipViewport, onStatusChange, loadRfb, frameProps, className }: VncConsoleProps): React.JSX.Element;
