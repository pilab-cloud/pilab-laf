import * as React from "react";
import type { MenuItemSpec } from "./menu-spec.cjs";
import { type ObjectKind, type ObjectState } from "./object-icon.cjs";
import { StatusDot } from "./primitives.cjs";
export interface CapacityBarProps {
    label: string;
    used: number;
    /** Reserved but not yet used (rendered as a hatched segment after `used`). */
    reserved?: number;
    total: number;
    unit?: "bytes" | "frequency" | "count";
    warnAt?: number;
    dangerAt?: number;
    labels?: {
        used?: string;
        reserved?: string;
        free?: string;
        capacity?: string;
    };
    className?: string;
}
export declare function CapacityBar({ label, used, reserved, total, unit, warnAt, dangerAt, labels: labelsProp, className, }: CapacityBarProps): React.JSX.Element;
export interface ObjectPageCard {
    id: string;
    title: React.ReactNode;
    content: React.ReactNode;
}
export interface ObjectPageProps {
    kind: ObjectKind;
    state?: ObjectState;
    name: string;
    /** Text next to the name, e.g. "Powered on". */
    statusLabel?: string;
    statusTone?: React.ComponentProps<typeof StatusDot>["tone"];
    actions?: MenuItemSpec[];
    actionsLabel?: string;
    /** Summary tab: key/value facts. */
    facts?: {
        label: React.ReactNode;
        value?: React.ReactNode;
        mono?: boolean;
    }[];
    /** Summary tab: cards (CapacityBars, notes, …) shown in a grid. */
    cards?: ObjectPageCard[];
    monitor?: React.ReactNode;
    configure?: React.ReactNode;
    tab?: string;
    defaultTab?: string;
    onTabChange?: (tab: string) => void;
    labels?: {
        summary?: string;
        monitor?: string;
        configure?: string;
    };
    className?: string;
}
export declare function ObjectPage({ kind, state, name, statusLabel, statusTone, actions, actionsLabel, facts, cards, monitor, configure, tab: tabProp, defaultTab, onTabChange, labels: labelsProp, className, }: ObjectPageProps): React.JSX.Element;
export interface InventoryLayoutProps {
    /** TopBar slot. */
    top?: React.ReactNode;
    /** TreeView slot. */
    tree: React.ReactNode;
    treeLabel?: string;
    children: React.ReactNode;
    /** Docked TaskPanel / AlarmList slot; renders a vertical split under the content. */
    bottom?: React.ReactNode;
    bottomLabel?: string;
    /** Persists the tree and bottom sizes (`<key>:tree`, `<key>:bottom`). */
    persistKey?: string;
    /** Force the drawer mode (otherwise below 860 px). */
    narrow?: boolean;
    defaultTreeSize?: number;
    defaultBottomSize?: number;
    className?: string;
}
export declare function InventoryLayout({ top, tree, treeLabel, children, bottom, bottomLabel, persistKey, narrow: narrowProp, defaultTreeSize, defaultBottomSize, className, }: InventoryLayoutProps): React.JSX.Element;
