import * as React from "react";
import { type ButtonProps } from "./button.cjs";
export interface SelectOption {
    value: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    disabled?: boolean;
}
export interface SelectGroup {
    label: string;
    options: SelectOption[];
}
export interface SelectProps {
    options: (SelectOption | SelectGroup)[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    invalid?: boolean;
    disabled?: boolean;
    name?: string;
    id?: string;
    "aria-label"?: string;
    className?: string;
}
export declare function SelectMenu({ options, value, defaultValue, onValueChange, placeholder, invalid, disabled, name, id, className, "aria-label": ariaLabel, }: SelectProps): React.JSX.Element;
export interface SegmentedItem {
    value: string;
    label?: React.ReactNode;
    icon?: React.ReactNode;
    /** Required for icon-only items. */
    "aria-label"?: string;
    disabled?: boolean;
}
type SegmentedBase = {
    items: SegmentedItem[];
    "aria-label": string;
    className?: string;
    disabled?: boolean;
};
export type SegmentedControlProps = SegmentedBase & ({
    type?: "single";
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
} | {
    type: "multiple";
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (v: string[]) => void;
});
export declare function SegmentedControl(props: SegmentedControlProps): React.JSX.Element;
export type IconButtonProps = Omit<ButtonProps, "children" | "leftIcon" | "rightIcon" | "aria-label"> & {
    /** Accessible name; also shown as the tooltip. */
    label: string;
    icon: React.ReactNode;
};
export declare function IconButton({ label, icon, className, ...props }: IconButtonProps): React.JSX.Element;
declare const dotTone: {
    ok: string;
    warn: string;
    danger: string;
    neutral: string;
    primary: string;
};
export declare function StatusDot({ tone, pulse, label, srOnly, className, }: {
    tone?: keyof typeof dotTone;
    pulse?: boolean;
    label: string;
    /** Hide the text visually (still announced). */
    srOnly?: boolean;
    className?: string;
}): React.JSX.Element;
export declare function formatRelative(date: Date, now: number, locale?: string): string;
export declare function RelativeTime({ value, className }: {
    value: Date | string | number;
    className?: string;
}): React.JSX.Element;
export declare function ButtonGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export declare function SplitButton({ children, onClick, variant, size, disabled, menuLabel: menuLabelProp, menu, className, }: {
    children: React.ReactNode;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    variant?: ButtonProps["variant"];
    size?: ButtonProps["size"];
    disabled?: boolean;
    /** Accessible name of the chevron button. */
    menuLabel?: string;
    /** DropdownMenuItem children. */
    menu: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export declare function AvatarGroup({ users, max, size, className, }: {
    users: {
        name: string;
        src?: string;
    }[];
    max?: number;
    size?: "sm" | "md" | "lg";
    className?: string;
}): React.JSX.Element;
export {};
