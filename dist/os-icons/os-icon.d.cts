import * as React from "react";
import { type ObjectState } from "../components/object-icon.cjs";
import { type OsId } from "./registry.cjs";
export interface OsIconProps {
    /** An {@link OsId}, a vSphere guest ID or a free-form OS name; anything unrecognised renders the generic glyph. */
    os: OsId | (string & {}) | null | undefined;
    size?: number;
    /** `brand` paints the official colour, `mono` follows `currentColor`. */
    variant?: "brand" | "mono";
    /** Accessible name; without it the icon is decorative (aria-hidden). */
    label?: string;
    className?: string;
}
export declare function resolveOsId(os: string | null | undefined): OsId;
/** Operating-system logo for a VM guest OS. */
export declare function OsIcon({ os, size, variant, label, className }: OsIconProps): React.JSX.Element;
export interface VmOsIconProps extends Omit<OsIconProps, "label"> {
    state?: ObjectState;
    /** Second badge on the opposite corner, as on `ObjectIcon`. */
    overlay?: ObjectState;
    /** Accessible name of the VM; the state texts are appended. Without a label and state the icon is decorative. */
    label?: string;
}
/** OS logo with the `ObjectIcon` state badges, for VM rows in trees and lists. */
export declare function VmOsIcon({ os, size, variant, state, overlay, label, className }: VmOsIconProps): React.JSX.Element;
