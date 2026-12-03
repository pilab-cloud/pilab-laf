import * as React from "react";
export interface UnsavedChangesGuard {
    /** True while a guarded action is waiting for confirmation. */
    pending: boolean;
    dirty: boolean;
    /** Runs `action` now when clean, otherwise asks for confirmation first. Returns true if it ran immediately. */
    guard: (action: () => void) => boolean;
    confirm: () => void;
    cancel: () => void;
}
/**
 * Warns on tab close / reload (beforeunload) while `dirty`, and exposes `guard()` for in-app
 * navigation (router callbacks, Cancel buttons). Pair it with `UnsavedChangesDialog`.
 */
export declare function useUnsavedChangesGuard(dirty: boolean): UnsavedChangesGuard;
export declare function UnsavedChangesDialog({ guard, title: titleProp, description: descriptionProp, confirmLabel: confirmLabelProp, cancelLabel: cancelLabelProp, }: {
    guard: UnsavedChangesGuard;
    title?: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
}): React.JSX.Element;
export declare function FormSection({ title, description, columns, children, className, }: {
    title: React.ReactNode;
    description?: React.ReactNode;
    columns?: 1 | 2;
    children: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export declare function FormFooter({ onCancel, onSave, saveLabel: saveLabelProp, cancelLabel: cancelLabelProp, pending, dirty, guard, saveType, sticky, children, className, }: {
    onCancel?: () => void;
    onSave?: () => void;
    saveLabel?: string;
    cancelLabel?: string;
    pending?: boolean;
    /** When set, Save is disabled until the form is dirty. */
    dirty?: boolean;
    /** Routes Cancel through the unsaved-changes guard. */
    guard?: UnsavedChangesGuard;
    saveType?: "button" | "submit";
    sticky?: boolean;
    /** Extra content on the start side (status text, errors). */
    children?: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export interface TopBarCounter {
    id: string;
    label: string;
    count: number;
    icon?: React.ReactNode;
    onClick?: () => void;
}
export declare function TopBar({ logo, search, counters, notifications, userMenu, start, className, as: Tag, }: {
    /** Use `"div"` when nesting inside a `Masthead` (which is already the page's banner). */
    as?: "header" | "div";
    logo?: React.ReactNode;
    /** Global search slot (e.g. an Input or command-palette trigger). */
    search?: React.ReactNode;
    counters?: TopBarCounter[];
    /** NotificationCenter slot. */
    notifications?: React.ReactNode;
    userMenu?: React.ReactNode;
    /** Slot before the logo, e.g. `MobileNav`. */
    start?: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export declare function DetailPage({ breadcrumb, icon, title, status, actions, tabs, side, children, className, }: {
    breadcrumb?: {
        label: string;
        href?: string;
    }[];
    /** ObjectIcon slot. */
    icon?: React.ReactNode;
    title: React.ReactNode;
    /** Status badge / dot slot next to the title. */
    status?: React.ReactNode;
    /** ActionBar slot. */
    actions?: React.ReactNode;
    /** Tabs slot, rendered under the head. */
    tabs?: React.ReactNode;
    side?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export declare function FormPage({ breadcrumb, title, description, onSubmit, footer, children, className, }: {
    breadcrumb?: {
        label: string;
        href?: string;
    }[];
    title: React.ReactNode;
    description?: React.ReactNode;
    onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
    /** Usually a `FormFooter`. */
    footer?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export interface SubNavItem {
    id: string;
    label: React.ReactNode;
    icon?: React.ReactNode;
    href?: string;
    disabled?: boolean;
}
export interface SubNavGroup {
    id: string;
    label?: string;
    items: SubNavItem[];
}
/** Vertical secondary navigation (Configure / Settings). */
export declare function SubNav({ groups, value, onSelect, label: labelProp, className, }: {
    groups: SubNavGroup[];
    value?: string;
    onSelect?: (id: string) => void;
    label?: string;
    className?: string;
}): React.JSX.Element;
/** Hamburger that opens the sidebar in a Drawer; hidden from 860px up. */
export declare function MobileNav({ children, title: titleProp, triggerLabel: triggerLabelProp, open, onOpenChange, className, }: {
    children: React.ReactNode;
    title?: string;
    triggerLabel?: string;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    className?: string;
}): React.JSX.Element;
