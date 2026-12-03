import { type LucideIcon } from "lucide-react";
import * as React from "react";
import { type LafMessages } from "../i18n.cjs";
import { type ObjectGlyph } from "./object-glyphs.cjs";
export type ObjectKind = "datacenter" | "cluster" | "host" | "vm" | "template" | "vapp" | "folder" | "resource-pool" | "datastore" | "datastore-cluster" | "network" | "dvswitch" | "portgroup" | "snapshot" | "user" | "group" | "client" | "issue" | "project" | "mailbox" | "shared-mailbox" | "domain" | "mail-queue" | "repository" | "token" | "policy" | "ssd" | "hdd" | "nvme" | "iscsi" | "san" | "nas" | "vdisk" | "raid" | "disk-array" | "lun" | "volume" | "vswitch" | "vnic" | "vlan" | "firewall" | "load-balancer" | "router" | "uplink";
export type ObjectState = "on" | "off" | "suspended" | "maintenance" | "disconnected" | "warning" | "error" | "running" | "paused" | "stopped" | "crashed" | "hibernated";
/** Every state, in the order a state picker or legend should list them. */
export declare const objectStates: readonly ObjectState[];
/** Register (or override) an icon for an app-specific kind. Call it from app start-up, not at import time of this library. */
export declare function registerObjectKind(kind: string, icon: ObjectGlyph | LucideIcon): void;
export interface ObjectStateMeta {
    Icon: LucideIcon;
    /** Text colour for inline glyphs. */
    tone: string;
    /** Solid fill for the composite badge disc. */
    fill: string;
    text: keyof LafMessages;
    /** How the base glyph is treated so the state reads even without the badge. */
    base: "normal" | "dim" | "faded" | "danger";
}
export declare const objectStateMeta: Record<ObjectState, ObjectStateMeta>;
export interface ObjectIconProps {
    kind: ObjectKind | (string & {});
    state?: ObjectState;
    /** Second badge on the opposite corner, e.g. an alarm on a running VM or maintenance on a powered-off host. */
    overlay?: ObjectState;
    size?: 16 | 20;
    /** Accessible name of the object kind/instance; without it (and without a state) the icon is decorative. */
    label?: string;
    className?: string;
}
/** Bare state glyph on the corner (also used by `VmOsIcon` in `@pilab/laf/os-icons`) of the base icon: no chip, no outline. */
export declare function StateBadge({ state, px, className }: {
    state: ObjectState;
    px: number;
    className: string;
}): React.JSX.Element;
export declare function ObjectIcon({ kind, state, overlay, size, label, className }: ObjectIconProps): React.JSX.Element;
/** Every built-in kind, for galleries, pickers and tests. */
export declare const objectKinds: ObjectKind[];
