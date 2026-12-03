import * as React from "react";
import { uiEn } from "../messages/ui.en.cjs";
/** Catalogue keys of the app-frame family; every component takes `labels` to override single entries. */
export type AppFrameLabels = (typeof uiEn)["appFrame"];
export declare function useAppFrameLabels(labels?: Partial<AppFrameLabels>): AppFrameLabels;
export declare const NARROW_QUERY = "(max-width: 859px)";
/** `matchMedia` as external store; `false` on the server and where `matchMedia` is missing. */
export declare function useMediaQuery(query: string): boolean;
export declare function readStored(key?: string): string | null;
export declare function writeStored(key: string | undefined, value: string): void;
export interface AppFrameContextValue {
    /** True inside an `AppFrame`. */
    active: boolean;
    /** Viewport is below 860px: the sidebar is an overlay. */
    isMobile: boolean;
    /** Sidebar visible in the current mode (overlay open on mobile, expanded on desktop). */
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
    toggleSidebar: () => void;
    /** Desktop sidebar is collapsed to the icon rail. */
    rail: boolean;
    sidebarId: string;
    mainId: string;
    /** Call after a navigation so the mobile overlay closes. */
    navigated: () => void;
}
export declare const AppFrameContext: React.Context<AppFrameContextValue>;
/** State of the surrounding `AppFrame` (sidebar, viewport mode). Safe to call outside one. */
export declare function useAppFrame(): AppFrameContextValue;
