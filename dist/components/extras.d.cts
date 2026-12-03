import { type LabelSlot } from "./label-slot.cjs";
import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { type ComboboxOption } from "./combobox.cjs";
import { type ChartAnimate } from "../charts/chart-motion.cjs";
import { type ChartTooltipOption } from "../charts/chart-tooltip.cjs";
export { Banner } from "./alerts.cjs";
export interface AccordionItem {
    id: string;
    title: React.ReactNode;
    content: React.ReactNode;
}
export declare function Accordion({ items, multiple, defaultOpen, open: openProp, onOpenChange, className, }: {
    items: AccordionItem[];
    multiple?: boolean;
    defaultOpen?: string[];
    /** Controlled open item ids; omit for uncontrolled. */
    open?: string[];
    onOpenChange?: (ids: string[]) => void;
    className?: string;
}): React.JSX.Element;
export declare function SplitPane({ start, end, orientation, primary, defaultSize, size: sizeProp, onSizeChange, min, max, collapsible, collapsed: collapsedProp, defaultCollapsed, onCollapsedChange, persistKey, label: labelProp, className, }: {
    start: React.ReactNode;
    end: React.ReactNode;
    /** `horizontal`: panes side by side; `vertical`: stacked. */
    orientation?: "horizontal" | "vertical";
    /** Which pane holds the fixed size (the other one flexes). */
    primary?: "start" | "end";
    defaultSize?: number;
    size?: number;
    onSizeChange?: (size: number) => void;
    min?: number;
    max?: number;
    /** Adds a toggle that collapses the primary pane to 0 (Enter on the separator does too). */
    collapsible?: boolean;
    collapsed?: boolean;
    defaultCollapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    /** Persists size + collapsed state in localStorage under this key. */
    persistKey?: string;
    label?: string;
    className?: string;
}): React.JSX.Element;
export declare const Drawer: React.FC<DialogPrimitive.DialogProps>;
export declare const DrawerTrigger: React.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
export declare const DrawerClose: React.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
export declare function DrawerContent({ title, description, footer, width, children, }: {
    title: string;
    description?: string;
    footer?: React.ReactNode;
    width?: "sm" | "md" | "lg";
    children: React.ReactNode;
}): React.JSX.Element;
export interface UnitOption {
    label: string;
    /** multiplier to the base unit */
    factor: number;
}
export declare function NumberInput({ value, onChange, min, max, step, units, unit, onUnitChange, label, }: {
    /** value in the base unit when `units` is used */
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    units?: UnitOption[];
    unit?: string;
    onUnitChange?: (unit: string) => void;
    label: string;
}): React.JSX.Element;
export interface SliderProps {
    /** Single value, or `[min, max]` for a range with two thumbs. */
    value?: number | [number, number];
    defaultValue?: number | [number, number];
    onValueChange?: (value: number | [number, number]) => void;
    /** Single-value compatibility with the former native input: receives `{ target: { value } }`. */
    onChange?: (e: {
        target: {
            value: string;
        };
    }) => void;
    min?: number;
    max?: number;
    step?: number;
    marks?: {
        value: number;
        label?: React.ReactNode;
    }[];
    /** Paired NumberInput (single value only). */
    withInput?: boolean;
    disabled?: boolean;
    "aria-label"?: string;
    className?: string;
}
export declare function Slider({ value: valueProp, defaultValue, onValueChange, onChange, min, max, step, marks, withInput, disabled, className, "aria-label": ariaLabel, }: SliderProps): React.JSX.Element;
declare const chipTone: {
    neutral: string;
    primary: string;
    ok: string;
    warn: string;
    danger: string;
};
export declare function Chip({ onRemove, removeLabel, tone, color, icon, className, children, }: {
    className?: string;
    onRemove?: () => void;
    removeLabel?: string;
    /** Leading icon; sized to the text (0.75rem) with inline padding so it never touches the border. */
    icon?: React.ReactNode;
    tone?: keyof typeof chipTone;
    /** Label palette slot; overrides `tone`. */
    color?: LabelSlot;
    children: React.ReactNode;
}): React.JSX.Element;
export declare function TagInput({ value, onChange, label, placeholder, max, validate, }: {
    value: string[];
    onChange: (value: string[]) => void;
    label: string;
    placeholder?: string;
    max?: number;
    /** Return an error message to reject a tag. */
    validate?: (tag: string) => string | undefined;
}): React.JSX.Element;
export interface KeyValue {
    key: string;
    value: string;
}
export declare function KeyValueEditor({ value, onChange, addLabel: addLabelProp, keyLabel: keyLabelProp, valueLabel: valueLabelProp, duplicateMessage: duplicateMessageProp, }: {
    value: KeyValue[];
    onChange: (value: KeyValue[]) => void;
    addLabel?: string;
    keyLabel?: string;
    valueLabel?: string;
    duplicateMessage?: string;
}): React.JSX.Element;
export interface SparklineProps {
    data: number[];
    label: string;
    /** Line draws in on mount; off under `prefers-reduced-motion`. Default on. */
    animate?: ChartAnimate;
    /** Tooltip with the nearest value on hover/tap; `false` (default) keeps the sparkline a plain, non-focusable image. */
    tooltip?: ChartTooltipOption;
    /** Formats the tooltip value. */
    formatValue?: (v: number) => string;
    /** Tooltip header per point (default "1", "2", …). */
    xLabels?: string[];
    /** Fills the area under the line with a faint tint. */
    area?: boolean;
    className?: string;
}
export declare function Sparkline({ data, label, animate, tooltip, area, formatValue, xLabels, className }: SparklineProps): React.JSX.Element;
export interface ChartSeries {
    name: string;
    data: number[];
}
export declare function LineChart({ series, xLabels, label, unit, className, }: {
    series: ChartSeries[];
    xLabels: string[];
    label: string;
    unit?: string;
    className?: string;
}): React.JSX.Element;
export declare function TimeRangePicker({ value, onChange, presets, refresh, onRefreshChange, label: labelProp, range, onRangeChange, showTimeZone, }: {
    /** A preset (`"1h"`) or `"custom"` while an absolute range is active. */
    value: string;
    onChange: (value: string) => void;
    presets?: string[];
    /** Absolute range (epoch ms) shown in the Custom… popover; providing `onRangeChange` enables Custom…. */
    range?: {
        from: number;
        to: number;
    };
    onRangeChange?: (range: {
        from: number;
        to: number;
    }) => void;
    showTimeZone?: boolean;
    refresh?: string;
    onRefreshChange?: (value: string) => void;
    label?: string;
}): React.JSX.Element;
export interface LogLine {
    time: string;
    level: "info" | "warn" | "error";
    text: string;
}
export interface LogViewerLabels {
    search: string;
    level: string;
    all: string;
    info: string;
    warn: string;
    error: string;
    follow: string;
    pause: string;
    wrap: string;
    download: string;
    next: string;
    previous: string;
    loadOlder: string;
    noLines: string;
    invalidPattern: string;
    matches: (current: number, total: number) => string;
}
export declare function LogViewer({ lines, label, follow: followProp, height, rowHeight, onLoadOlder, downloadName, labels, className, }: {
    lines: LogLine[];
    label: string;
    /** Initial follow state; follow pauses automatically when the user scrolls up. */
    follow?: boolean;
    height?: number;
    rowHeight?: number;
    /** Called when the viewport reaches the top; the caller prepends older lines. */
    onLoadOlder?: () => void;
    downloadName?: string;
    labels?: Partial<LogViewerLabels>;
    className?: string;
}): React.JSX.Element;
export declare function TenantSwitcher({ tenants, current, onSwitch, label: labelProp, }: {
    tenants: ComboboxOption[];
    current: string;
    onSwitch: (id: string) => void;
    label?: string;
}): React.JSX.Element;
export interface PermissionGroup {
    id: string;
    label: string;
    permissions: {
        id: string;
        label: string;
    }[];
}
export interface PermissionMatrixLabels {
    search: string;
    inheritedFrom: (from: string) => string;
    pending: (n: number) => string;
    save: string;
    discard: string;
    noMatch: string;
}
export declare function PermissionMatrix({ roles, groups, value, onChange, readOnly, inherited, baseline, searchable, onSave, onDiscard, labels: labelsProp, }: {
    roles: {
        id: string;
        label: string;
    }[];
    groups: PermissionGroup[];
    /** role id -> granted permission ids */
    value: Record<string, string[]>;
    onChange: (value: Record<string, string[]>) => void;
    readOnly?: boolean;
    /** Permissions a role gets from elsewhere: shown checked, disabled, with a source badge. */
    inherited?: Record<string, {
        permission: string;
        from: string;
    }[]>;
    /** Saved state; cells that differ are highlighted and counted in the pending-changes bar. */
    baseline?: Record<string, string[]>;
    searchable?: boolean;
    onSave?: () => void;
    onDiscard?: () => void;
    labels?: Partial<PermissionMatrixLabels>;
}): React.JSX.Element;
