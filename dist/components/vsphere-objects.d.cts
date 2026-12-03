import * as React from "react";
import { type ComboboxOption } from "./combobox.cjs";
import { type UploadFile } from "./more.cjs";
export type ConsoleStatus = "connecting" | "connected" | "disconnected" | "error";
export interface ConsoleFrameLabels {
    console: string;
    sendCad: string;
    keys: string;
    fullscreen: string;
    exitFullscreen: string;
    fit: string;
    actual: string;
    screenshot: string;
    disconnect: string;
    reconnect: string;
    connecting: string;
    connected: string;
    disconnected: string;
    error: string;
    releaseHint: string;
}
export interface ConsoleFrameProps {
    /** The canvas / video element supplied by the app (noVNC, WebMKS, …). */
    children?: React.ReactNode;
    status: ConsoleStatus;
    errorMessage?: string;
    /** Called with a key-combo id; "ctrl-alt-del" for the primary button. */
    onSendKeys?: (combo: string) => void;
    /** Extra combos for the "Send keys" menu. */
    keyCombos?: {
        id: string;
        label: string;
    }[];
    scale?: "fit" | "actual";
    onScaleChange?: (scale: "fit" | "actual") => void;
    onScreenshot?: () => void;
    onDisconnect?: () => void;
    onReconnect?: () => void;
    /** Show the keyboard-grab indicator with the release hint. */
    keyboardGrabbed?: boolean;
    labels?: Partial<ConsoleFrameLabels>;
    className?: string;
}
export declare function ConsoleFrame({ children, status, errorMessage, onSendKeys, keyCombos, scale: scaleProp, onScaleChange, onScreenshot, onDisconnect, onReconnect, keyboardGrabbed, labels, className, }: ConsoleFrameProps): React.JSX.Element;
export type HwDevice = {
    id: string;
    kind: "cpu";
    count: number;
    coresPerSocket: number;
    reservationMhz: number;
} | {
    id: string;
    kind: "memory";
    sizeMb: number;
    reservationMb: number;
} | {
    id: string;
    kind: "disk";
    name: string;
    sizeGb: number;
    provisioning: "thin" | "thick-lazy" | "thick-eager";
    controller: string;
} | {
    id: string;
    kind: "nic";
    name: string;
    network: string;
    adapter: string;
    connected: boolean;
} | {
    id: string;
    kind: "cdrom";
    name: string;
    iso?: string;
    connected: boolean;
};
export type HwKind = HwDevice["kind"];
export interface HardwareCapabilities {
    /** Whether the VM is running; hot-add rules only apply then. */
    poweredOn?: boolean;
    hotAdd?: Partial<Record<HwKind, boolean>>;
    networks: string[];
    controllers?: string[];
    adapters?: string[];
    maxCpu?: number;
    maxMemoryMb?: number;
}
export interface HardwareEditorLabels {
    title: string;
    cpu: string;
    memory: string;
    disk: string;
    nic: string;
    cdrom: string;
    cpuCount: string;
    coresPerSocket: string;
    reservationMhz: string;
    memorySize: string;
    reservationMb: string;
    diskSize: string;
    provisioning: string;
    thin: string;
    thickLazy: string;
    thickEager: string;
    controller: string;
    network: string;
    adapter: string;
    connected: string;
    iso: string;
    noIso: string;
    chooseIso: string;
    addDevice: string;
    remove: (name: string) => string;
    hotAddDisabled: string;
    pendingChanges: string;
    noChanges: string;
    save: string;
    discard: string;
    errCpu: string;
    errCores: string;
    errMemory: string;
    errDisk: string;
    errShrink: string;
    errNetwork: string;
    added: string;
    removed: string;
    changed: (field: string, from: string, to: string) => string;
}
export interface HardwareEditorProps {
    devices?: HwDevice[];
    defaultDevices?: HwDevice[];
    onChange?: (devices: HwDevice[]) => void;
    /** The saved configuration the pending diff is computed against; defaults to the initial devices. */
    baseline?: HwDevice[];
    capabilities: HardwareCapabilities;
    onSave?: (devices: HwDevice[]) => void;
    /** Render a picker (e.g. DatastoreBrowser in a dialog) for CD/DVD media. */
    renderIsoPicker?: (apply: (iso: string) => void, close: () => void) => React.ReactNode;
    labels?: Partial<HardwareEditorLabels>;
    className?: string;
}
export declare function HardwareEditor({ devices: devicesProp, defaultDevices, onChange, baseline, capabilities: cap, onSave, renderIsoPicker, labels, className }: HardwareEditorProps): React.JSX.Element;
export interface DatastoreEntry {
    /** Absolute path, e.g. "/iso/win.iso"; the root is "/". */
    path: string;
    type: "folder" | "file";
    size?: number;
    modified?: Date | string | number;
}
export interface DatastoreBrowserLabels {
    tree: string;
    files: string;
    path: string;
    name: string;
    size: string;
    modified: string;
    type: string;
    folder: string;
    file: string;
    root: string;
    empty: string;
    upload: string;
    download: string;
    newFolder: string;
    folderName: string;
    create: string;
    delete: string;
    deleteTitle: string;
    deleteDescription: (name: string) => string;
    select: string;
    cancel: string;
}
export interface DatastoreBrowserProps {
    entries: DatastoreEntry[];
    path?: string;
    defaultPath?: string;
    onPathChange?: (path: string) => void;
    /** Lazy folders: called when an unloaded folder is expanded/opened; the parent then adds entries. */
    onLoadFolder?: (path: string) => Promise<void>;
    uploads?: UploadFile[];
    onUpload?: (files: File[], folder: string) => void;
    onDownload?: (entry: DatastoreEntry) => void;
    onCreateFolder?: (name: string, parent: string) => void;
    onDelete?: (entry: DatastoreEntry) => void;
    /** Picker mode: choose a file or a folder. */
    select?: "file" | "folder";
    /** Extensions accepted in picker mode, e.g. [".iso"]. */
    accept?: string[];
    onSelect?: (entry: DatastoreEntry) => void;
    onCancel?: () => void;
    labels?: Partial<DatastoreBrowserLabels>;
    className?: string;
}
export declare function DatastoreBrowser({ entries, path: pathProp, defaultPath, onPathChange, onLoadFolder, uploads, onUpload, onDownload, onCreateFolder, onDelete, select, accept, onSelect, onCancel, labels, className, }: DatastoreBrowserProps): React.JSX.Element;
export interface PermissionRole {
    id: string;
    name: string;
    description?: string;
}
export interface PermissionAssignment {
    principal: ComboboxOption;
    roleId: string;
    propagate: boolean;
}
export interface PermissionAssignLabels {
    title: string;
    principal: string;
    role: string;
    propagate: string;
    object: string;
    assign: string;
    cancel: string;
}
export interface PermissionAssignDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Users and groups; set `group` to "Users" / "Groups" to separate them. */
    principals: ComboboxOption[] | ((query: string) => ComboboxOption[] | Promise<ComboboxOption[]>);
    roles: PermissionRole[];
    objectPath: string;
    defaultRoleId?: string;
    defaultPropagate?: boolean;
    onAssign: (assignment: PermissionAssignment) => void | Promise<void>;
    labels?: Partial<PermissionAssignLabels>;
}
export declare function PermissionAssignDialog({ open, onOpenChange, principals, roles, objectPath, defaultRoleId, defaultPropagate, onAssign, labels }: PermissionAssignDialogProps): React.JSX.Element;
export interface SnapshotNode {
    id: string;
    name: string;
    createdAt: Date | string | number;
    sizeBytes?: number;
    description?: string;
    children?: SnapshotNode[];
}
export interface SnapshotTreeLabels {
    tree: string;
    take: string;
    revert: string;
    delete: string;
    deleteChildren: string;
    youAreHere: string;
    consolidationNeeded: string;
    consolidate: string;
    confirmRevert: (name: string) => string;
    confirmDelete: (name: string) => string;
    confirmDeleteChildren: (name: string) => string;
    cancel: string;
}
export interface SnapshotTreeProps {
    snapshots: SnapshotNode[];
    /** Id of the snapshot the running state descends from; rendered as the "You are here" node. */
    currentId?: string;
    onTake?: () => void;
    onRevert?: (id: string) => void;
    onDelete?: (id: string) => void;
    onDeleteChildren?: (id: string) => void;
    needsConsolidation?: boolean;
    onConsolidate?: () => void;
    labels?: Partial<SnapshotTreeLabels>;
    className?: string;
}
export declare function SnapshotTree({ snapshots, currentId, onTake, onRevert, onDelete, onDeleteChildren, needsConsolidation, onConsolidate, labels, className }: SnapshotTreeProps): React.JSX.Element;
export type EventSeverity = "info" | "warning" | "error";
export interface ConsoleEvent {
    id: string;
    time: Date | string | number;
    severity: EventSeverity;
    message: string;
    source?: string;
    user?: string;
    details?: string;
}
export interface EventConsoleLabels {
    title: string;
    search: string;
    severity: string;
    all: string;
    info: string;
    warning: string;
    error: string;
    liveTail: string;
    time: string;
    message: string;
    source: string;
    user: string;
    empty: string;
    details: string;
}
export interface EventConsoleProps {
    events: ConsoleEvent[];
    liveTail?: boolean;
    onLiveTailChange?: (live: boolean) => void;
    labels?: Partial<EventConsoleLabels>;
    className?: string;
}
export declare function EventConsole({ events, liveTail: liveProp, onLiveTailChange, labels, className }: EventConsoleProps): React.JSX.Element;
