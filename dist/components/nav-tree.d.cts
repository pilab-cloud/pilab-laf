import * as React from "react";
import { type AppFrameLabels } from "./frame-context.cjs";
import { type TreeViewProps } from "./tree.cjs";
export interface NavItem {
    type?: "item";
    id: string;
    label: React.ReactNode;
    /** Plain text for type-ahead and the rail's accessible name when `label` is not a string. */
    textValue?: string;
    icon?: React.ReactNode;
    badge?: React.ReactNode;
    href?: string;
    onSelect?: (id: string) => void;
    /** Overrides the `current` id of the tree. */
    current?: boolean;
    disabled?: boolean;
    /** Nested entries of any depth turn the item into an expandable group. */
    children?: NavEntry[];
    /** Router-link escape hatch: return your `<Link>` spreading `props` (it must forward its ref). */
    render?: (props: NavRenderProps) => React.ReactElement;
}
export interface NavHeading {
    type: "heading";
    id: string;
    label: React.ReactNode;
}
export interface NavDivider {
    type: "divider";
    id?: string;
}
export type NavEntry = NavItem | NavHeading | NavDivider;
export interface NavRenderProps extends React.HTMLAttributes<HTMLElement> {
    href?: string;
    "data-nav-id": string;
    "data-nav-text": string;
    "aria-current"?: "page";
    "aria-disabled"?: true;
    tabIndex: number;
}
export interface NavTreeProps {
    items: NavEntry[];
    /** Accessible name of the `<nav>`. */
    label?: string;
    /** Id of the current page; an item's own `current` wins. */
    current?: string;
    /** Called for every activated leaf (after the item's own `onSelect`). */
    onSelect?: (id: string, item: NavItem) => void;
    /** Controlled expanded group ids; omit for uncontrolled (ancestors of the current item start open). */
    expanded?: string[];
    defaultExpanded?: string[];
    onExpandedChange?: (ids: string[]) => void;
    /** Icon-rail mode: top-level icons with tooltips. Defaults to the surrounding `AppFrame`'s rail state. */
    collapsed?: boolean;
    labels?: Partial<AppFrameLabels>;
    className?: string;
}
/**
 * Navigation of arbitrary depth: `<nav>` with nested lists, `aria-current` on the current page and
 * `aria-expanded` on groups. One roving tab stop; arrows, Home/End, Left/Right and type-ahead move focus.
 */
export declare function NavTree({ items, label, current, onSelect, expanded: expandedProp, defaultExpanded, onExpandedChange, collapsed, labels, className }: NavTreeProps): React.JSX.Element;
export interface SidebarProps extends Omit<NavTreeProps, "items"> {
    items?: NavEntry[];
    /** Object tree (TreeView v2) shown in the sidebar; with `items` too, a switch toggles between the two. */
    tree?: TreeViewProps;
    mode?: "nav" | "tree";
    defaultMode?: "nav" | "tree";
    onModeChange?: (mode: "nav" | "tree") => void;
    /** Top slot, e.g. a brand block on mobile. */
    header?: React.ReactNode;
    /** Bottom slot: user info, environment, status. Hidden in the rail unless `railFooter` is given. */
    footer?: React.ReactNode;
    /** Compact footer for the icon rail. */
    railFooter?: React.ReactNode;
}
/** Body of the `AppFrame` sidebar: navigation and/or an object tree, scrolling independently, with header and footer slots. */
export declare function Sidebar({ items, tree, mode: modeProp, defaultMode, onModeChange, header, footer, railFooter, collapsed, labels, className, ...nav }: SidebarProps): React.JSX.Element;
