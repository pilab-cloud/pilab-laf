import * as React from "react";
export interface HotkeyOptions {
    /** Scope this map belongs to; it only fires while the scope is active. Default "global". */
    scope?: string;
    enabled?: boolean;
    /** Also fire while typing in inputs, textareas, selects and contenteditable elements. */
    allowInInputs?: boolean;
    /** Human-readable description per combo, shown in `ShortcutHelp`. */
    descriptions?: Record<string, string>;
}
export interface RegisteredHotkey {
    combo: string;
    description?: string;
    scope: string;
}
/** Explicit registry: only hooks rendered below a provider are listed in `ShortcutHelp`. */
export declare function HotkeysProvider({ scopes, children }: {
    scopes?: string[];
    children: React.ReactNode;
}): React.JSX.Element;
/** Registered hotkeys under the nearest `HotkeysProvider` (empty without one). */
export declare function useRegisteredHotkeys(): RegisteredHotkey[];
export declare const isMacPlatform: () => boolean;
interface Stroke {
    ctrl: boolean;
    meta: boolean;
    alt: boolean;
    shift: boolean;
    key: string;
}
/** `"mod+k"` → one stroke; `"g i"` → two strokes. */
export declare const parseHotkey: (combo: string, mac?: boolean) => Stroke[];
/**
 * Register keyboard shortcuts. Combos: `mod+k`, `shift+/`, `?`, sequences `g i`.
 * `mod` is ⌘ on macOS and Ctrl elsewhere.
 */
export declare function useHotkeys(map: Record<string, (e: KeyboardEvent) => void>, opts?: HotkeyOptions): void;
/** Display form of a combo, e.g. `mod+k` → `⌘K` / `Ctrl+K`, `g i` → `G I`. */
export declare function formatHotkey(combo: string, mac?: boolean): string;
/** Dialog listing the hotkeys registered below a `HotkeysProvider`; pressing `?` opens it. */
export declare function ShortcutHelp({ open, onOpenChange }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}): React.JSX.Element;
export {};
