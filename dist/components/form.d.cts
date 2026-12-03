import * as React from "react";
export interface FieldProps {
    label: string;
    hint?: string;
    error?: string;
    htmlFor?: string;
    className?: string;
    /** Rendered beside the control (e.g. buttons); stays aligned to the control, not the error/hint. */
    actions?: React.ReactNode;
    children: React.ReactNode;
}
/** Label + control + hint/error. Pass the same `htmlFor` as the control's `id`. */
export declare function Field({ label, hint, error, htmlFor, className, actions, children }: FieldProps): React.JSX.Element;
export interface InputProps extends React.ComponentProps<"input"> {
    invalid?: boolean;
}
export declare const Input: React.ForwardRefExoticComponent<Omit<InputProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
export declare const Textarea: React.ForwardRefExoticComponent<Omit<React.ClassAttributes<HTMLTextAreaElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    invalid?: boolean;
}, "ref"> & React.RefAttributes<HTMLTextAreaElement>>;
/** Search input with a leading icon, e.g. in a Toolbar. */
export declare function SearchInput({ className, icon, ...props }: React.ComponentProps<"input"> & {
    icon: React.ReactNode;
}): React.JSX.Element;
/** Native select, restyled. Prefer for short lists and mobile. */
export declare const Select: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.SelectHTMLAttributes<HTMLSelectElement>, HTMLSelectElement>, "ref"> & React.RefAttributes<HTMLSelectElement>>;
export declare const Checkbox: React.ForwardRefExoticComponent<Omit<React.ClassAttributes<HTMLInputElement> & React.InputHTMLAttributes<HTMLInputElement> & {
    children?: React.ReactNode;
}, "ref"> & React.RefAttributes<HTMLInputElement>>;
/** Immediate on/off setting. Use Checkbox for values submitted with a form. */
export declare const Switch: React.ForwardRefExoticComponent<Omit<Omit<React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, "type"> & {
    children?: React.ReactNode;
}, "ref"> & React.RefAttributes<HTMLInputElement>>;
export interface RadioProps extends Omit<React.ComponentProps<"input">, "type"> {
    hint?: string;
}
export declare function Radio({ children, hint, className, ...props }: RadioProps): React.JSX.Element;
export interface RadioGroupProps {
    name: string;
    value?: string;
    onValueChange?: (value: string) => void;
    options: {
        value: string;
        label: React.ReactNode;
        hint?: string;
        disabled?: boolean;
    }[];
    "aria-label"?: string;
    className?: string;
}
/** Controlled radio group built from native inputs (arrow-key navigation comes from the browser). */
export declare function RadioGroup({ name, value, onValueChange, options, className, ...rest }: RadioGroupProps): React.JSX.Element;
