import * as React from "react";
export declare function isIPv4(s: string): boolean;
export declare function isIPv6(s: string): boolean;
export declare function isIp(s: string): boolean;
/** Returns the parsed parts of `address/prefix`, or `null` when invalid. */
export declare function parseCidr(s: string): {
    address: string;
    prefix: number;
    version: 4 | 6;
} | null;
export declare function isCidr(s: string): boolean;
export interface NetworkLabels {
    invalidIp: string;
    invalidCidr: string;
    invalidEntry: string;
    duplicate: string;
    add: string;
    remove: (entry: string) => string;
    empty: string;
}
type NetInputProps = Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange"> & {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    label?: string;
    hint?: string;
    /** Message shown when the (non-empty) value is invalid. */
    errorMessage?: string;
};
export declare function IpInput(props: NetInputProps): React.JSX.Element;
export declare function CidrInput(props: NetInputProps): React.JSX.Element;
export interface AllowListEditorProps {
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
    label?: string;
    labels?: Partial<NetworkLabels>;
    disabled?: boolean;
}
export declare function AllowListEditor({ value, defaultValue, onChange, label: labelProp, labels: l, disabled }: AllowListEditorProps): React.JSX.Element;
export interface TransferItem {
    id: string;
    label: string;
    disabled?: boolean;
}
export interface TransferListLabels {
    available: string;
    selected: string;
    search: (list: string) => string;
    count: (checked: number, total: number) => string;
    moveRight: string;
    moveLeft: string;
    moveAllRight: string;
    moveAllLeft: string;
    empty: string;
}
export interface TransferListProps {
    items: TransferItem[];
    /** Ids on the right-hand list. */
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
    labels?: Partial<TransferListLabels>;
    /** Viewport height of each list in px. */
    height?: number;
}
export declare function TransferList({ items, value, defaultValue, onChange, labels, height }: TransferListProps): React.JSX.Element;
/** Normalises `#abc`/`abc`/long form to six-digit hex, or `null` when not a hex colour. */
export declare function normalizeHex(input: string): string | null;
/** WCAG 2.x contrast ratio (1–21) between two hex colours. */
export declare function contrastRatio(a: string, b: string): number;
export interface ColorFieldLabels {
    label: string;
    colorPicker: string;
    invalidHex: string;
    onCard: string;
    onPrimary: string;
    pass: string;
    fail: string;
    rejected: string;
    contrast: string;
    preview: string;
    sampleButton: string;
    sampleBadge: string;
}
export interface ColorFieldProps {
    value?: string;
    defaultValue?: string;
    /** Called only with a valid hex that passes both contrast checks. */
    onChange?: (hex: string) => void;
    /** Resolved `--bg-card` colour (opaque hex). */
    cardColor?: string;
    /** Resolved `--on-primary` colour (opaque hex). */
    onPrimaryColor?: string;
    /** Minimum ratio against the card (non-text UI: 3). */
    minCardRatio?: number;
    /** Minimum ratio for text on the colour (AA: 4.5). */
    minTextRatio?: number;
    labels?: Partial<ColorFieldLabels>;
}
export declare function ColorField({ value, defaultValue, onChange, cardColor, onPrimaryColor, minCardRatio, minTextRatio, labels }: ColorFieldProps): React.JSX.Element;
export interface Branding {
    productName: string;
    primary: string;
    logoUrl?: string;
}
export interface BrandingEditorLabels {
    productName: string;
    logo: string;
    dropLogo: string;
    preview: string;
    signIn: string;
    username: string;
    password: string;
    removeLogo: string;
}
export interface BrandingEditorProps {
    value?: Branding;
    defaultValue?: Branding;
    onChange?: (value: Branding) => void;
    /** Max logo size in bytes. */
    maxLogoSize?: number;
    cardColor?: string;
    onPrimaryColor?: string;
    labels?: Partial<BrandingEditorLabels> & {
        color?: Partial<ColorFieldLabels>;
    };
}
export declare function BrandingEditor({ value, defaultValue, onChange, maxLogoSize, cardColor, onPrimaryColor, labels }: BrandingEditorProps): React.JSX.Element;
export interface NotificationItem {
    id: string;
    title: string;
    body?: string;
    time: Date | string | number;
    unread?: boolean;
    href?: string;
    group?: string;
}
export interface NotificationCenterLabels {
    bell: string;
    title: string;
    unreadCount: (n: number) => string;
    markRead: (title: string) => string;
    markAllRead: string;
    viewAll: string;
    empty: string;
}
export interface NotificationCenterProps {
    items: NotificationItem[];
    onMarkRead?: (id: string) => void;
    onMarkAllRead?: () => void;
    onViewAll?: () => void;
    onOpen?: (item: NotificationItem) => void;
    labels?: Partial<NotificationCenterLabels>;
}
export declare function NotificationCenter({ items, onMarkRead, onMarkAllRead, onViewAll, onOpen, labels }: NotificationCenterProps): React.JSX.Element;
export {};
