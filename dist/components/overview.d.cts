import * as React from "react";
import type { ChartAnimate, ChartTooltipOption } from "../charts/chart-kit.cjs";
import { type ButtonProps } from "./button.cjs";
import { type BreadcrumbItemProps } from "./display.cjs";
import { type ObjectState } from "./object-icon.cjs";
type Level = 2 | 3 | 4;
export interface ResourceOverviewLayoutProps {
    /** Identity card (top start). */
    identity?: React.ReactNode;
    /** Wide details card (top, beside the identity). */
    details?: React.ReactNode;
    /** Wide utilization panel under the identity/details row. */
    utilization?: React.ReactNode;
    /** Side cards stacked in a column that spans both rows; omit for a two-column grid. */
    aside?: React.ReactNode;
    className?: string;
}
/**
 * Responsive object overview grid. Sized by its own width (container query), so it collapses to a single
 * column below 860 px of available space even inside an `AppFrame` with a sidebar.
 */
export declare function ResourceOverviewLayout({ identity, details, utilization, aside, className }: ResourceOverviewLayoutProps): React.JSX.Element;
export interface PowerStateProps {
    state: ObjectState;
    /** Replaces the catalogue text for the state (e.g. "Running"). */
    label?: string;
    className?: string;
}
/** Icon + text state indicator; the state is always spelled out, never colour alone. */
export declare function PowerState({ state, label, className }: PowerStateProps): React.JSX.Element;
export interface IdentityCardProps {
    /** Large logo or icon at the start (e.g. an OS logo). */
    icon?: React.ReactNode;
    name: string;
    /** Power/status line under the name (usually `PowerState`). */
    status?: React.ReactNode;
    description?: React.ReactNode;
    /** Label ribbon on the inline-end top edge, e.g. "WINDOWS 10". */
    ribbon?: string;
    onEdit?: () => void;
    editLabel?: string;
    headingLevel?: Level;
    className?: string;
    children?: React.ReactNode;
}
export declare function IdentityCard({ icon, name, status, description, ribbon, onEdit, editLabel, headingLevel, className, children }: IdentityCardProps): React.JSX.Element;
interface CardFrameProps {
    title: string;
    icon?: React.ReactNode;
    count?: number;
    onEdit?: () => void;
    editLabel?: string;
    headingLevel?: Level;
    className?: string;
    bodyClassName?: string;
    children?: React.ReactNode;
}
export interface DetailsItem {
    id?: string;
    label: string;
    value: React.ReactNode;
    /** Secondary line under the value (e.g. "97% uptime last 7 days"). */
    sub?: React.ReactNode;
}
export interface DetailsCardProps extends Omit<CardFrameProps, "title" | "icon" | "count" | "children"> {
    title?: string;
    items: DetailsItem[];
    /** Columns of term/description pairs (items fill them top to bottom); collapses to one on narrow cards. Default 2. */
    columns?: 1 | 2 | 3;
}
/** Term/description card built on `DescriptionList`; the header carries an optional edit action. */
export declare function DetailsCard({ title, items, columns, ...rest }: DetailsCardProps): React.JSX.Element;
export interface SideCardProps extends Omit<CardFrameProps, "bodyClassName"> {
    /** Shown instead of the children when there are none. */
    empty?: React.ReactNode;
}
/** Compact side card: icon, title, count badge, edit action and a body with an empty state. */
export declare function SideCard({ empty, children, ...rest }: SideCardProps): React.JSX.Element;
export interface CountCardItem {
    id: string;
    content: React.ReactNode;
}
export interface CountCardProps extends Omit<SideCardProps, "children" | "count"> {
    items: CountCardItem[];
    /** Badge number; defaults to `items.length`. */
    count?: number;
}
/** `SideCard` that renders a list and badges its length. */
export declare function CountCard({ items, count, ...rest }: CountCardProps): React.JSX.Element;
export interface UtilizationPanelProps {
    title?: string;
    headingLevel?: Level;
    /** Minimum column width before the columns wrap. Default 8rem. */
    min?: string;
    className?: string;
    children?: React.ReactNode;
}
export declare function UtilizationPanel({ title, headingLevel, min, className, children }: UtilizationPanelProps): React.JSX.Element;
export interface UtilizationColumnProps {
    title: string;
    /** Big number: what is still available, in the unit named by `capacity`. */
    available: React.ReactNode;
    /** Total with unit, shown as "of …" next to the number, e.g. "1000 MHz". */
    capacity: string;
    /** Current usage, in the same unit as `max`. */
    used: number;
    /** Scale of the ring (default 100: `used` is a percentage). */
    max?: number;
    /** Warning / critical thresholds as percentages of `max`. */
    warnAt?: number;
    dangerAt?: number;
    /** Ring centre text instead of the percentage (e.g. "25"). */
    centerText?: React.ReactNode;
    /** Text under the centre value; defaults to "Used". */
    centerSubtext?: React.ReactNode;
    /** `donut` (default, `ThresholdDonut`) or the 270° `radial` gauge. */
    gauge?: "donut" | "radial";
    /** Colour of the ring below `warnAt` (donut and radial). Default `ok`. */
    okTone?: "primary" | "ok";
    /** Last-N samples for the trend line. */
    history?: number[];
    /** Caption under the trend, default "Last 7 days". */
    rangeLabel?: string;
    /** Formats the trend tooltip value. */
    formatValue?: (v: number) => string;
    /** Per-sample tooltip headers for the trend. */
    xLabels?: string[];
    /** Ring size in px. Default 128. */
    size?: number;
    /** Ring entry/change animation and trend draw-in; off under reduced motion. Default on. */
    animate?: ChartAnimate;
    /** Tooltip for the ring and trend (the radial gauge has none). Default on. */
    tooltip?: ChartTooltipOption;
    headingLevel?: 3 | 4 | 5;
    className?: string;
}
/** One resource column: heading, available/capacity, threshold ring and a trend line with its range caption. */
export declare function UtilizationColumn({ title, available, capacity, used, max, warnAt, dangerAt, centerText, centerSubtext, gauge, okTone, history, rangeLabel, formatValue, xLabels, size, animate, tooltip, headingLevel, className, }: UtilizationColumnProps): React.JSX.Element;
export interface ObjectHeaderProps {
    /** Ancestors of the object, e.g. "Virtual Machines". The object itself is the `title`. */
    breadcrumb?: BreadcrumbItemProps[];
    title: string;
    /** Icon button next to the title (switch / compare object). */
    onSwitch?: () => void;
    switchIcon?: React.ReactNode;
    switchLabel?: string;
    /** Actions row under the breadcrumb, aligned to the inline end; usually an `ActionToolbar`. */
    actions?: React.ReactNode;
    /** Accessible name of the breadcrumb navigation. */
    breadcrumbLabel?: string;
    headingLevel?: 1 | 2;
    className?: string;
}
export declare function ObjectHeader({ breadcrumb, title, onSwitch, switchIcon, switchLabel, actions, breadcrumbLabel, headingLevel, className }: ObjectHeaderProps): React.JSX.Element;
export interface ToolbarMenuItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    onSelect?: () => void;
    disabled?: boolean;
    danger?: boolean;
}
export interface ToolbarAction {
    id: string;
    label: string;
    icon?: React.ReactNode;
    onClick?: () => void;
    variant?: ButtonProps["variant"];
    disabled?: boolean;
    /** Turns the action into a split button: the main part runs `onClick`, the chevron opens these items. */
    menu?: ToolbarMenuItem[];
    /** Accessible name of the chevron; default "<label> options". */
    menuLabel?: string;
}
export interface ActionToolbarProps {
    actions: ToolbarAction[];
    /** Accessible name of the group; default "Actions". */
    label?: string;
    size?: ButtonProps["size"];
    className?: string;
}
/**
 * Row of buttons and split buttons (menus close on Escape and are fully keyboard operable). The first
 * `variant: "primary"` entry stays the visual call to action; others default to `secondary`.
 */
export declare function ActionToolbar({ actions, label, size, className }: ActionToolbarProps): React.JSX.Element;
export {};
