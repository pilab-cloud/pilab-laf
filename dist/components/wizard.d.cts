import * as React from "react";
import { type DialogSize } from "./overlay.cjs";
export interface WizardStep {
    id: string;
    label: React.ReactNode;
    render: () => React.ReactNode;
    /** Return messages to block navigation; return nothing when valid. */
    validate?: () => Promise<string[] | void> | string[] | void;
    /** Optional steps can be skipped without validation. */
    optional?: boolean;
}
export interface WizardLabels {
    back: string;
    next: string;
    finish: string;
    skip: string;
    cancel: string;
    optional: string;
    steps: string;
}
export interface WizardProps {
    steps: WizardStep[];
    onFinish: () => void | Promise<void>;
    onCancel?: () => void;
    /** When true, cancelling asks for confirmation first. */
    dirty?: boolean;
    title?: string;
    /** "dialog" renders in a large Dialog controlled by `open`; "page" renders inline. */
    mode?: "page" | "dialog";
    /** Dialog width preset (dialog mode only). */
    size?: DialogSize;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    current?: number;
    defaultCurrent?: number;
    onCurrentChange?: (index: number) => void;
    labels?: Partial<WizardLabels>;
    className?: string;
}
export declare function Wizard({ steps, onFinish, onCancel, dirty, title: titleProp, mode, size, open, onOpenChange, current: currentProp, defaultCurrent, onCurrentChange, labels: labelsProp, className, }: WizardProps): React.JSX.Element;
/** Review step helper: lists the collected values. */
export declare function WizardReview({ items, className, }: {
    items: {
        label: React.ReactNode;
        value?: React.ReactNode;
        mono?: boolean;
    }[];
    className?: string;
}): React.JSX.Element;
