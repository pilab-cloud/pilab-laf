import * as React from "react";
import { Kbd } from "./more.cjs";
export type MenuItemSpec = {
    type?: "item";
    id: string;
    label: string;
    icon?: React.ReactNode;
    shortcut?: string;
    danger?: boolean;
    /** `true`, or a reason string shown as a tooltip. */
    disabled?: boolean | string;
    onSelect(): void;
} | {
    type: "checkbox";
    id: string;
    label: string;
    checked: boolean;
    onCheckedChange(v: boolean): void;
    disabled?: boolean | string;
} | {
    type: "radio";
    id: string;
    value: string;
    onValueChange(v: string): void;
    options: {
        value: string;
        label: string;
    }[];
} | {
    type: "submenu";
    id: string;
    label: string;
    icon?: React.ReactNode;
    items: MenuItemSpec[];
    disabled?: boolean | string;
} | {
    type: "separator";
    id?: string;
} | {
    type: "label";
    id?: string;
    label: string;
};
export declare function MenuShortcut({ className, ...props }: React.ComponentProps<typeof Kbd>): React.JSX.Element;
export declare function Menu({ items, trigger, align, open, onOpenChange, }: {
    items: MenuItemSpec[];
    /** Element that opens the menu (rendered via asChild). */
    trigger: React.ReactNode;
    align?: "start" | "center" | "end";
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}): React.JSX.Element;
export declare function ContextMenuFor({ items, children, disabled }: {
    items: MenuItemSpec[];
    children: React.ReactNode;
    disabled?: boolean;
}): React.JSX.Element;
