import * as React from "react";
import type { DeviceKind } from "./pickers.cjs";
type Time = Date | string | number;
export interface AccountSession {
    id: string;
    device: DeviceKind;
    browser: string;
    os?: string;
    ip?: string;
    location?: string;
    lastActive: Time;
    current?: boolean;
    /** Shown in the admin variant (`showUser`). */
    user?: string;
}
export interface SessionListLabels {
    thisDevice: string;
    revoke: string;
    revokeOthers: string;
    revokeOthersTitle: string;
    revokeOthersBody: string;
    lastActive: string;
    user: string;
    empty: string;
    cancel: string;
}
export interface SessionListProps {
    sessions: AccountSession[];
    onRevoke: (id: string) => void | Promise<void>;
    onRevokeOthers?: () => void | Promise<void>;
    /** Admin variant: adds a user column. */
    showUser?: boolean;
    labels?: Partial<SessionListLabels>;
}
export declare function SessionList({ sessions, onRevoke, onRevokeOthers, showUser, labels }: SessionListProps): React.JSX.Element;
export interface ApiKeyItem {
    id: string;
    name: string;
    /** Visible prefix, e.g. `pk_…abcd`. */
    prefix: string;
    scopes: string[];
    createdAt: Time;
    expiresAt?: Time | null;
    lastUsedAt?: Time | null;
    revoked?: boolean;
}
export interface ApiKeyCreateInput {
    name: string;
    /** Days until expiry; `null` = never. */
    expiresInDays: number | null;
    scopes: string[];
}
export interface ApiKeyManagerLabels {
    create: string;
    createTitle: string;
    name: string;
    expiry: string;
    scopes: string;
    never: string;
    days: (n: number) => string;
    created: string;
    expires: string;
    lastUsed: string;
    neverUsed: string;
    revoke: string;
    revoked: string;
    rotate: string;
    secretLabel: string;
    secretNotice: string;
    acknowledge: string;
    done: string;
    cancel: string;
    empty: string;
    revokeTitle: string;
    revokeBody: string;
    error: string;
}
export interface ApiKeyManagerProps {
    keys: ApiKeyItem[];
    /** Available scopes. */
    scopes: {
        value: string;
        label?: string;
    }[];
    expiryPresets?: (number | null)[];
    /** Resolve with the clear-text secret; it is shown once. */
    onCreate: (input: ApiKeyCreateInput) => Promise<{
        secret: string;
    }>;
    onRevoke: (id: string) => void | Promise<void>;
    /** Regenerate a key; resolves with the new secret (shown once). */
    onRotate?: (id: string) => Promise<{
        secret: string;
    }>;
    labels?: Partial<ApiKeyManagerLabels>;
}
export declare function ApiKeyManager({ keys, scopes, expiryPresets, onCreate, onRevoke, onRotate, labels }: ApiKeyManagerProps): React.JSX.Element;
export interface PasskeyItem {
    id: string;
    name: string;
    createdAt: Time;
    lastUsedAt?: Time | null;
}
export interface SecurityFactorsLabels {
    password: string;
    passwordChanged: string;
    passwordNever: string;
    changePassword: string;
    totp: string;
    totpOn: string;
    totpOff: string;
    enable: string;
    disable: string;
    passkeys: string;
    addPasskey: string;
    renamePasskey: string;
    removePasskey: string;
    created: string;
    lastUsed: string;
    neverUsed: string;
    noPasskeys: string;
    recovery: string;
    recoveryRemaining: (n: number) => string;
    regenerate: string;
    recoveryTitle: string;
    recoveryNotice: string;
    acknowledge: string;
    done: string;
    cancel: string;
    removeTitle: string;
    removeBody: string;
    removeLastWarning: string;
    remove: string;
}
export interface SecurityFactorsProps {
    password?: {
        changedAt?: Time | null;
        onChange: () => void;
    };
    totp?: {
        enabled: boolean;
        onEnable: () => void;
        onDisable: () => void | Promise<void>;
    };
    passkeys?: {
        items: PasskeyItem[];
        onAdd: () => void;
        onRename: (id: string, name: string) => void | Promise<void>;
        onRemove: (id: string) => void | Promise<void>;
    };
    recovery?: {
        remaining: number;
        onRegenerate: () => Promise<string[]>;
    };
    labels?: Partial<SecurityFactorsLabels>;
}
export declare function SecurityFactors({ password, totp, passkeys, recovery, labels }: SecurityFactorsProps): React.JSX.Element;
export type ReauthMethod = "password" | "passkey";
export interface ReauthDialogLabels {
    title: string;
    description: string;
    password: string;
    confirm: string;
    usePasskey: string;
    usePassword: string;
    cancel: string;
    failed: string;
}
export interface ReauthDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Reject (or resolve false) to show the error state. */
    onReauth: (credential: {
        method: "password";
        password: string;
    } | {
        method: "passkey";
    }) => Promise<boolean | void>;
    /** Show the passkey option. */
    passkey?: boolean;
    labels?: Partial<ReauthDialogLabels>;
}
export declare function ReauthDialog({ open, onOpenChange, onReauth, passkey, labels }: ReauthDialogProps): React.JSX.Element;
export interface SessionExpiryDialogLabels {
    title: string;
    remaining: (time: string) => string;
    stay: string;
    signOut: string;
    announce: (time: string) => string;
}
export interface SessionExpiryDialogProps {
    /** Dialog is shown while the remaining time is within `warnBeforeMs` (default 5 min). */
    expiresAt: Time;
    warnBeforeMs?: number;
    onStay: () => void | Promise<void>;
    onSignOut: () => void;
    /** Called once when the countdown reaches zero. */
    onExpire?: () => void;
    labels?: Partial<SessionExpiryDialogLabels>;
}
export declare function SessionExpiryDialog({ expiresAt, warnBeforeMs, onStay, onSignOut, onExpire, labels }: SessionExpiryDialogProps): React.JSX.Element;
export {};
