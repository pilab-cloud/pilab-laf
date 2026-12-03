import * as React from "react";
import { trackerEn } from "../messages/tracker.en.cjs";
import { type MenuItemSpec } from "./menu.cjs";
import { type LabelSlot } from "./label-slot.cjs";
export type { LabelSlot };
type TrackerEn = typeof trackerEn;
export interface LabelDef {
    id: string;
    name: string;
    slot: LabelSlot;
    description?: string;
}
export declare function Label({ slot, description, onRemove, removeLabel, children }: {
    slot: LabelSlot;
    description?: string;
    onRemove?: () => void;
    removeLabel?: string;
    children: React.ReactNode;
}): React.JSX.Element;
export declare function LabelSwatch({ slot, className }: {
    slot: LabelSlot;
    className?: string;
}): React.JSX.Element;
export declare function LabelPicker({ labels, value, onChange, onCreate, text, disabled, }: {
    labels: LabelDef[];
    value: string[];
    onChange: (ids: string[]) => void;
    /** Enables creation; receives the typed name and the chosen palette slot. */
    onCreate?: (label: {
        name: string;
        slot: LabelSlot;
    }) => void;
    text?: Partial<TrackerEn["labelPicker"]>;
    disabled?: boolean;
}): React.JSX.Element;
export interface Reaction {
    emoji: string;
    users: string[];
    /** Whether the current user reacted. */
    reacted?: boolean;
}
export declare function Reactions({ reactions, onToggle, palette, readOnly, text, }: {
    reactions: Reaction[];
    onToggle: (emoji: string) => void;
    palette?: string[];
    readOnly?: boolean;
    text?: Partial<TrackerEn["reaction"]>;
}): React.JSX.Element;
export interface ActivityComment {
    type: "comment";
    id: string;
    author: {
        name: string;
        src?: string;
    };
    at: Date | string | number;
    body: React.ReactNode;
    edited?: boolean;
    actions?: MenuItemSpec[];
    reactions?: Reaction[];
    onToggleReaction?: (emoji: string) => void;
}
export interface ActivityEvent {
    type: "event";
    id: string;
    at: Date | string | number;
    icon?: React.ReactNode;
    /** Already-composed sentence, e.g. "Anna changed status from Open to Done". */
    summary: React.ReactNode;
}
export type ActivityItem = ActivityComment | ActivityEvent;
export declare function ActivityTimeline({ items, composer, collapseAfter, text, }: {
    items: ActivityItem[];
    /** Rendered below the list (e.g. a Textarea + submit button). */
    composer?: React.ReactNode;
    /** Runs of more than this many consecutive events are collapsed behind a toggle. */
    collapseAfter?: number;
    text?: Partial<TrackerEn["timeline"]>;
}): React.JSX.Element;
export interface PickerOption {
    value: string;
    label: string;
    icon?: React.ReactNode;
    description?: string;
}
export interface OptionPickerProps {
    options: PickerOption[];
    value: string[];
    onChange: (value: string[]) => void;
    multiple?: boolean;
    /** Accessible name, e.g. "Status". */
    label: string;
    /** Icon-only trigger for rows; the full trigger is for the properties pane. */
    compact?: boolean;
    searchable?: boolean;
    /** Single key (e.g. "s") that opens the picker while focus is not in a text field. */
    shortcut?: string;
    disabled?: boolean;
    text?: Partial<TrackerEn["optionPicker"]>;
    className?: string;
}
export declare function OptionPicker({ options, value, onChange, multiple, label, compact, searchable, shortcut, disabled, text, className }: OptionPickerProps): React.JSX.Element;
export interface IssueData {
    id: string;
    key: string;
    title: string;
    href?: string;
    priority?: React.ReactNode;
    status?: React.ReactNode;
    labels?: {
        name: string;
        slot: LabelSlot;
        description?: string;
    }[];
    assignees?: {
        name: string;
        src?: string;
    }[];
    /** ISO date or timestamp. */
    due?: Date | string | number;
    comments?: number;
    updated?: Date | string | number;
}
interface IssueViewProps {
    issue: IssueData;
    density?: "compact" | "comfortable";
    /** Overrides "now" for the overdue check (tests, server-rendering). */
    now?: Date | number;
    text?: Partial<TrackerEn["issue"]>;
}
export declare function IssueRow({ issue, density, selected, onSelectedChange, now, text, }: IssueViewProps & {
    selected?: boolean;
    onSelectedChange?: (selected: boolean) => void;
}): React.JSX.Element;
export declare function IssueCard({ issue, density, now, text }: IssueViewProps): React.JSX.Element;
export interface PropertyField {
    id: string;
    label: string;
    /** Read-only rendering (also used when the pane is readOnly). */
    value: React.ReactNode;
    /** OptionPicker, InlineEdit, DatePicker … */
    editor?: React.ReactNode;
    pending?: boolean;
    error?: string;
}
export interface PropertyGroup {
    id: string;
    title?: string;
    fields: PropertyField[];
}
export declare function PropertiesPane({ groups, readOnly, label, className }: {
    groups: PropertyGroup[];
    readOnly?: boolean;
    label?: string;
    className?: string;
}): React.JSX.Element;
export declare function HoverCard({ trigger, children, openDelay, closeDelay, side, className, }: {
    /** Focusable element (rendered via asChild). */
    trigger: React.ReactElement;
    children: React.ReactNode;
    openDelay?: number;
    closeDelay?: number;
    side?: "top" | "right" | "bottom" | "left";
    className?: string;
}): React.JSX.Element;
export declare function ProgressSummary({ todo, doing, done, burndown, title, text, }: {
    todo: number;
    doing: number;
    done: number;
    title?: string;
    /** Optional chart (e.g. TimeSeriesChart) rendered under the bar. */
    burndown?: React.ReactNode;
    text?: Partial<TrackerEn["progress"]>;
}): React.JSX.Element;
