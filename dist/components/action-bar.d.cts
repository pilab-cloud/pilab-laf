import * as React from "react";
import { type MenuItemSpec } from "./menu-spec.cjs";
export interface ActionBarProps {
    items: MenuItemSpec[];
    label: string;
    className?: string;
    labels?: {
        actions?: string;
    };
}
/** Toolbar fed by `MenuItemSpec[]`; items that do not fit move into an overflow "Actions" menu. */
export declare function ActionBar({ items, label, className, labels }: ActionBarProps): React.JSX.Element;
