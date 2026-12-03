import * as React from "react";
import { type InputProps } from "./form.cjs";
export declare function CopyButton({ value, label: labelProp, copiedLabel: copiedLabelProp, className, }: {
    value: string;
    label?: string;
    copiedLabel?: string;
    className?: string;
}): React.JSX.Element;
export interface PasswordFieldProps extends Omit<InputProps, "type"> {
    showLabel?: string;
    hideLabel?: string;
    capsLockHint?: string;
    /** Caller-supplied scorer (e.g. zxcvbn); renders a 4-segment meter and a text label. */
    strength?: (value: string) => 0 | 1 | 2 | 3 | 4;
    strengthLabels?: [string, string, string, string, string];
    /** Value this field must match (confirm field); shows an error when different. */
    confirmOf?: string;
    mismatchLabel?: string;
}
export declare function PasswordField({ showLabel: showLabelProp, hideLabel: hideLabelProp, capsLockHint: capsLockHintProp, strength, strengthLabels: strengthLabelsProp, confirmOf, mismatchLabel: mismatchLabelProp, className, onKeyUp, onBlur, onChange, ...props }: PasswordFieldProps): React.JSX.Element;
export declare function DefinitionList({ items, className, }: {
    items: {
        label: React.ReactNode;
        value?: React.ReactNode;
        mono?: boolean;
        copy?: string;
    }[];
    className?: string;
}): React.JSX.Element;
export declare function ConfirmDialog({ open, onOpenChange, title, description, items, confirmLabel, cancelLabel: cancelLabelProp, confirmText, confirmTextLabel: confirmTextLabelProp, pending, onConfirm, }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description: React.ReactNode;
    /** Impacted objects listed before the action. */
    items?: string[];
    confirmLabel: string;
    cancelLabel?: string;
    /** When set, the confirm button stays disabled until this exact text is typed. */
    confirmText?: string;
    confirmTextLabel?: string;
    pending?: boolean;
    onConfirm: () => void;
}): React.JSX.Element;
export declare function Progress({ value, max, meter, warnAt, dangerAt, label, className, }: {
    /** Omit for indeterminate. */
    value?: number;
    max?: number;
    /** Capacity style: colour shifts at warnAt/dangerAt percent. */
    meter?: boolean;
    warnAt?: number;
    dangerAt?: number;
    label: string;
    className?: string;
}): React.JSX.Element;
export interface Step {
    id: string;
    label: React.ReactNode;
    error?: boolean;
}
/** Step indicator for wizards; steps before `current` are done and clickable via `onStepClick`. */
export declare function Stepper({ steps, current, onStepClick, className, }: {
    steps: Step[];
    current: number;
    onStepClick?: (index: number) => void;
    className?: string;
}): React.JSX.Element;
export declare function SecretDisplay({ value, label, acknowledgeLabel, onAcknowledge, acknowledged, masked, }: {
    value: string;
    label: string;
    acknowledgeLabel: string;
    onAcknowledge?: (ack: boolean) => void;
    /** Controlled state of the acknowledge checkbox. */
    acknowledged?: boolean;
    /** Show `••••` plus the last 4 characters instead of the secret. */
    masked?: boolean;
}): React.JSX.Element;
