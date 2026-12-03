import * as React from "react";
export interface User {
    id: string;
    name: string;
    email?: string;
}
export interface UserSelectorProps {
    value: User[];
    onChange: (value: User[]) => void;
    /** Resolve candidates for a query; may be async. */
    onSearch: (query: string) => User[] | Promise<User[]>;
    multiple?: boolean;
    max?: number;
    placeholder?: string;
    disabled?: boolean;
    label?: string;
}
export declare function UserSelector({ value, onChange, onSearch, multiple, max, placeholder: placeholderProp, disabled, label: labelProp, }: UserSelectorProps): React.JSX.Element;
export type DeviceKind = "phone" | "laptop" | "tablet" | "key";
export interface Device {
    id: string;
    name: string;
    detail?: string;
    kind: DeviceKind;
    badge?: React.ReactNode;
}
export declare function DeviceSelector({ devices, value, onValueChange, name, legend, }: {
    devices: Device[];
    value?: string;
    onValueChange: (id: string) => void;
    name: string;
    legend: string;
}): React.JSX.Element;
