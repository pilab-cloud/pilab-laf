import * as React from "react";
import { type Formatters } from "./foundation-format.cjs";
import type { accountEn } from "./messages/account.en.cjs";
import type { adminEn } from "./messages/admin.en.cjs";
import type { chartsEn } from "./messages/charts.en.cjs";
import type { contentEn } from "./messages/content.en.cjs";
import type { dashboardEn } from "./messages/dashboard.en.cjs";
import type { mailEn } from "./messages/mail.en.cjs";
import type { autocompleteEn } from "./messages/autocomplete.en.cjs";
import type { realtimeEn } from "./messages/realtime.en.cjs";
import type { simpleTableEn } from "./messages/simple-table.en.cjs";
import type { consoleEn } from "./messages/console.en.cjs";
import type { settingsEn } from "./messages/settings.en.cjs";
import type { overviewEn } from "./messages/overview.en.cjs";
import type { portalEn } from "./messages/portal.en.cjs";
import type { trackerEn } from "./messages/tracker.en.cjs";
import type { uiEn } from "./messages/ui.en.cjs";
import type { vsphereObjectsEn } from "./messages/vsphere-objects.en.cjs";
/**
 * Per-domain label groups for the heavier components. English defaults live in `lib/messages/*.en.ts` and are
 * imported by the components themselves (so they tree-shake with them); `hu` and other locales fill this in.
 */
export interface ComponentMessages {
    account: typeof accountEn;
    admin: typeof adminEn;
    tracker: typeof trackerEn;
    vsphereObjects: typeof vsphereObjectsEn;
    charts: typeof chartsEn;
    ui: typeof uiEn;
    content: typeof contentEn;
    dashboard: typeof dashboardEn;
    portal: typeof portalEn;
    mail: typeof mailEn;
    console: typeof consoleEn;
    autocomplete: typeof autocompleteEn;
    realtime: typeof realtimeEn;
    simpleTable: typeof simpleTableEn;
    settings: typeof settingsEn;
    overview: typeof overviewEn;
}
type Overrides<G> = {
    [S in keyof G]?: G[S] extends string ? string : Partial<G[S]>;
};
export type ComponentMessageOverrides = {
    [K in keyof ComponentMessages]?: Overrides<ComponentMessages[K]>;
};
export interface LafMessages {
    components: ComponentMessageOverrides;
    close: string;
    noResults: string;
    loading: string;
    search: string;
    commandPalette: string;
    command: string;
    commandPlaceholder: string;
    searchUsers: string;
    users: string;
    showPassword: string;
    hidePassword: string;
    capsLock: string;
    copy: string;
    copied: string;
    removeItem: (name: string) => string;
    removeRow: (n: number) => string;
    previousMonth: string;
    nextMonth: string;
    pagination: string;
    previousPage: string;
    nextPage: string;
    showing: (from: number, to: number, total: number) => string;
    pageOf: (page: number, count: number) => string;
    selectAllRows: string;
    selectRow: string;
    acknowledge: string;
    unsupportedType: (count: number) => string;
    exceedsSize: (count: number) => string;
    autoRefresh: string;
    oneTimeCode: string;
    copyCode: string;
    language: string;
    chooseDate: string;
    datePlaceholder: string;
    /** Monday-first short weekday names. */
    weekdaysShort: string[];
    breadcrumb: string;
    showHiddenLevels: (n: number) => string;
    dismiss: string;
    resizePanels: string;
    increase: (label: string) => string;
    decrease: (label: string) => string;
    unitOf: (label: string) => string;
    value: string;
    add: string;
    key: string;
    duplicateKey: string;
    timeRange: string;
    off: string;
    wrap: string;
    noLines: string;
    tenant: string;
    permission: string;
    /** Five password strength levels, weakest first. */
    passwordStrength: string[];
    passwordMismatch: string;
    cancel: string;
    retry: string;
    typeToConfirm: string;
    nothingHere: string;
    noRecentTasks: string;
    recentTasks: string;
    signOut: string;
    dropFiles: string;
    noActiveAlarms: string;
    vsCollapsePane: string;
    vsExpandPane: string;
    vsSummary: string;
    vsMonitor: string;
    vsConfigure: string;
    vsUsed: string;
    vsReserved: string;
    vsFree: string;
    vsCapacity: string;
    vsFilterAll: string;
    vsFilterMine: string;
    vsStatusFilter: string;
    vsDetails: string;
    vsResetAlarm: string;
    vsSelectAlarm: string;
    vsAcknowledgeSelected: string;
    vsOpenTarget: string;
    vsInventoryTree: string;
    vsRecentTasks: string;
    vsSelectAllAlarms: string;
    vsDuration: string;
    fixFollowing: string;
    moreTabs: string;
    next: string;
    back: string;
    finish: string;
    minimum: string;
    maximum: string;
    edit: string;
    stateOn: string;
    stateOff: string;
    stateSuspended: string;
    stateMaintenance: string;
    stateDisconnected: string;
    stateWarning: string;
    stateError: string;
    stateRunning: string;
    statePaused: string;
    stateStopped: string;
    stateCrashed: string;
    stateHibernated: string;
    mfaMethod: string;
    mfaScan: string;
    mfaVerify: string;
    mfaRecovery: string;
    mfaTotp: string;
    mfaPasskey: string;
    mfaInvalid: string;
    mfaPasskeyWaiting: string;
    mfaPasskeyFailed: string;
    mfaStored: string;
    manualSecret: string;
    addedToApp: string;
    editorWrite: string;
    editorPreview: string;
    editorToolbar: string;
    editorBold: string;
    editorItalic: string;
    editorCode: string;
    editorLink: string;
    editorList: string;
    editorTaskList: string;
    editorQuote: string;
    editorUploading: string;
    editorNothingToPreview: string;
    editorMentions: string;
    editorCodeEditor: string;
    editorMarkdownEditor: string;
    editorProblem: string;
    recent: string;
    shortcuts: string;
    noShortcuts: string;
    dragHandle: (name: string) => string;
    dndInstructions: string;
    dndLifted: (name: string, pos: number, total: number) => string;
    dndMoved: (name: string, pos: number, total: number) => string;
    dndMovedTo: (name: string, column: string, pos: number, total: number) => string;
    dndDropped: (name: string, pos: number, total: number) => string;
    dndDroppedTo: (name: string, column: string, pos: number, total: number) => string;
    dndCancelled: (name: string) => string;
    wipLimit: (count: number, limit: number) => string;
    emptyColumn: string;
    customRange: string;
    rangeFrom: string;
    rangeTo: string;
    applyRange: string;
    timeOfDay: string;
}
export declare const en: LafMessages;
export interface LafContextValue {
    locale: string;
    timeZone: string;
    /** Message catalogue: strings and formatting functions, keyed by `LafMessages`. */
    t: LafMessages;
    format: Formatters;
    portalContainer?: HTMLElement;
}
export declare function LafProvider({ locale, messages, timeZone, portalContainer, children, }: {
    /** BCP-47 tag; drives `Intl` formatting. */
    locale?: string;
    /** Partial overrides on top of the English catalogue, e.g. `hu` from `@pilab/laf/locales/hu`. */
    messages?: Partial<LafMessages>;
    /** IANA time zone; defaults to the browser's. */
    timeZone?: string;
    /** Overlays (dialogs, popovers, menus) portal here, e.g. inside a shadow root or iframe. */
    portalContainer?: HTMLElement;
    children: React.ReactNode;
}): React.JSX.Element;
export declare function useLaf(): LafContextValue;
/**
 * `useLaf()` whose `t.components` is complete for the given groups: the component's bundled English defaults
 * overlaid with whatever the active locale provides (merged one level deep, e.g. per label set).
 */
export declare function useLafDefaults<K extends keyof ComponentMessages>(defaults: Pick<ComponentMessages, K>): Omit<LafContextValue, "t"> & {
    t: Omit<LafMessages, "components"> & {
        components: Pick<ComponentMessages, K>;
    };
};
/** Container for Radix `Portal`s; `undefined` means document.body. */
export declare function usePortalContainer(): HTMLElement | undefined;
export {};
