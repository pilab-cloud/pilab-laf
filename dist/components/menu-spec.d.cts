import * as React from "react";
/**
 * Local, structurally compatible copy of the design.md U4 `MenuItemSpec`.
 * Internal to tree/action-bar until lib/components/menu.tsx lands; not re-exported from lib/index.ts.
 */
export type MenuItemSpec = {
    type?: "item";
    id: string;
    label: string;
    icon?: React.ReactNode;
    shortcut?: string;
    danger?: boolean;
    disabled?: boolean | string;
    onSelect(): void;
} | {
    type: "checkbox";
    id: string;
    label: string;
    checked: boolean;
    onCheckedChange(v: boolean): void;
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
} | {
    type: "separator";
} | {
    type: "label";
    label: string;
};
/** Renders specs as Radix dropdown-menu children (must sit inside a Content/SubContent). */
export declare function MenuSpecItems({ items }: {
    items: MenuItemSpec[];
}): React.JSX.Element;
/** Menu opened programmatically at viewport coordinates (context menus). */
export declare function PointMenu({ x, y, items, onClose, label, }: {
    x: number;
    y: number;
    items: MenuItemSpec[];
    onClose: () => void;
    label: string;
}): React.JSX.Element;
