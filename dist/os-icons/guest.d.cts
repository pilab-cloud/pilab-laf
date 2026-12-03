import type { OsId } from "./registry.cjs";
/**
 * Maps a vSphere guest ID (`ubuntu64Guest`, `rhel9_64Guest`, `windows9Guest`, …) or a free-form OS name
 * (`Ubuntu 22.04 LTS`, `Microsoft Windows 10 (64-bit)`) to an {@link OsId}; `"unknown"` when nothing matches.
 */
export declare function guestOsToId(guestId: string | null | undefined): OsId;
