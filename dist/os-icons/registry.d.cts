import { type ObjectGlyph } from "../components/object-glyphs.cjs";
export type OsFamily = "linux" | "bsd" | "windows" | "apple" | "unix" | "mobile" | "hypervisor" | "container" | "other";
export declare const osIds: readonly ["ubuntu", "debian", "arch", "freebsd", "kali", "rhel", "centos", "almalinux", "rocky", "fedora", "mint", "opensuse", "suse", "alpine", "gentoo", "nixos", "manjaro", "oracle-linux", "amazon-linux", "linux", "windows", "macos", "android", "openbsd", "netbsd", "solaris", "esxi", "photon", "proxmox", "ovirt", "docker", "kubernetes", "unknown"];
export type OsId = (typeof osIds)[number];
/** A brand mark (simple-icons path + official hex, supplied by the package) or a neutral stroke glyph. */
export type OsArt = {
    path: string;
    hex: string;
} | {
    glyph: ObjectGlyph;
};
export interface OsEntry {
    id: OsId;
    name: string;
    family: OsFamily;
    aliases: readonly string[];
    art: OsArt;
}
export declare const osIcons: Record<OsId, OsEntry>;
export interface OsListItem {
    id: OsId;
    name: string;
    family: OsFamily;
    aliases: readonly string[];
}
/** Every known OS as plain data for pickers and galleries. */
export declare const osList: readonly OsListItem[];
