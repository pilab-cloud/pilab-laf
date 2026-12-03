import * as React from "react";
/** Solid-state drive: a board with a controller chip and a status LED. */
export declare const SsdGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** Hard disk drive: a platter with its spindle and the actuator arm. */
export declare const HddGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** NVMe drive: an M.2 stick with a connector notch and a bolt. */
export declare const NvmeGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** iSCSI target: a disk reached over an IP network. */
export declare const IscsiGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** SAN: hosts, a fibre-channel switch and an array. */
export declare const SanGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** NAS: a two-bay enclosure with handles and activity LEDs. */
export declare const NasGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** NFS export: a shared folder with network nodes. */
export declare const NfsGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** Virtual disk: a dashed disk with a cube. */
export declare const VdiskGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** Disk array: two stacked enclosures with drive bays. */
export declare const DiskArrayGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** LUN: one slice carved out of a storage pool. */
export declare const LunGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** Volume: a cylinder with a partition band. */
export declare const VolumeGlyph: import("./object-glyphs.cjs").ObjectGlyph;
type RaidLevel = 0 | 1 | 5 | 6 | 10;
export interface RaidGlyphProps extends React.SVGProps<SVGSVGElement> {
    /** RAID level; each level has its own drive-bar drawing. Omit for the generic RAID set. */
    level?: RaidLevel;
}
/** RAID set: drive bars, drawn per level (0 striped, 1 mirrored, 5/6 distributed parity, 10 mirrored pairs). */
export declare const RaidGlyph: React.FC<RaidGlyphProps>;
/** Virtual switch: a dashed switch with vNIC ports up and an uplink down. */
export declare const VSwitchGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** Virtual NIC: a dashed adapter card with a port and edge connector. */
export declare const VnicGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** VLAN: a trunk fanning out into separate lanes. */
export declare const VlanGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** Firewall: a brick wall. */
export declare const FirewallGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** Load balancer: one entry point spreading to three targets. */
export declare const LoadBalancerGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** Router: four arrows leaving a hub. */
export declare const RouterGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** Uplink: an arrow leaving a physical port. */
export declare const UplinkGlyph: import("./object-glyphs.cjs").ObjectGlyph;
/** VPN: a padlock with a tunnel on each side. */
export declare const VpnGlyph: import("./object-glyphs.cjs").ObjectGlyph;
export {};
