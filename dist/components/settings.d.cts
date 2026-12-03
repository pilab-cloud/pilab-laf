import * as React from "react";
import { type DialogSize } from "./overlay.cjs";
export interface SettingsSectionProps {
    id: string;
    title: string;
    description?: string;
    /** Icon shown in the dialog navigation. */
    icon?: React.ReactNode;
    /** Number of validation errors in this section; shown as a badge on the navigation. */
    errorCount?: number;
    children?: React.ReactNode;
}
/** One titled group of settings; place `SettingRow`s (or any form content) inside. */
export declare function SettingsSection({ id, title, description, children, className }: Pick<SettingsSectionProps, "id" | "title" | "description" | "children"> & {
    className?: string;
}): React.JSX.Element;
export interface SettingRowProps {
    label: string;
    help?: React.ReactNode;
    /** `id` of the control, to associate the visible label with it. */
    htmlFor?: string;
    error?: string;
    /** `true` shows an "Overridden" badge, `false` an "Inherited" one; leave undefined for neither. */
    overridden?: boolean;
    /** Shows a reset-to-default action while the value is overridden. */
    onReset?: () => void;
    /** `auto` puts the control beside the label when the row is wide enough. */
    layout?: "auto" | "inline" | "stacked";
    className?: string;
    children: React.ReactNode;
}
/** Label + help + control row that goes inline or stacked depending on its own width. */
export declare function SettingRow({ label, help, htmlFor, error, overridden, onReset, layout, className, children }: SettingRowProps): React.JSX.Element;
export interface SettingsDialogProps {
    title: string;
    description?: string;
    sections: SettingsSectionProps[];
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Whether the form differs from its saved state; enables Apply/Reset and the unsaved-changes guard. */
    dirty?: boolean;
    /** Persist the changes. While the promise is pending the footer is busy; a rejection keeps the dialog open. */
    onApply?: () => void | Promise<void>;
    /** Discard edits back to the saved state; the Reset button appears only when provided. */
    onReset?: () => void;
    onCancel?: () => void;
    size?: DialogSize;
    activeSection?: string;
    defaultActiveSection?: string;
    onActiveSectionChange?: (id: string) => void;
    className?: string;
}
export declare function SettingsDialog({ title, description, sections, open, onOpenChange, dirty, onApply, onReset, onCancel, size, activeSection, defaultActiveSection, onActiveSectionChange, className, }: SettingsDialogProps): React.JSX.Element;
export interface DeviceColumn<T> {
    id: string;
    header: string;
    cell: (item: T) => React.ReactNode;
    className?: string;
}
export interface DeviceStatus {
    tone: "ok" | "warn" | "danger" | "neutral" | "primary";
    label: string;
}
export interface DeviceListProps<T> {
    /** Accessible name of the list. */
    label: string;
    value: T[];
    onChange: (next: T[]) => void;
    getId: (item: T) => string;
    /** Human-readable name used in row action labels; defaults to the id. */
    getLabel?: (item: T) => string;
    columns: DeviceColumn<T>[];
    /** Per-row status dot. */
    status?: (item: T) => DeviceStatus;
    /** Inline editor shown under the row while it is expanded; call `onItemChange` with the updated item. */
    renderEditor?: (item: T, onItemChange: (next: T) => void) => React.ReactNode;
    /** Creates a new item for the Add button (may be async; resolve `undefined` to cancel). Hides Add when omitted. */
    onAdd?: () => T | undefined | Promise<T | undefined>;
    addLabel?: string;
    /** Show up/down buttons. Defaults to true. */
    reorderable?: boolean;
    /** Show row checkboxes and the bulk remove button. Defaults to true. */
    selectable?: boolean;
    canRemove?: (item: T) => boolean;
    emptyTitle?: string;
    emptyDescription?: string;
    className?: string;
}
/** Editable, reorderable list of devices (NICs, uplinks, disks, peers) with inline row editing and bulk remove. */
export declare function DeviceList<T>({ label, value, onChange, getId, getLabel, columns, status, renderEditor, onAdd, addLabel, reorderable, selectable, canRemove, emptyTitle, emptyDescription, className, }: DeviceListProps<T>): React.JSX.Element;
