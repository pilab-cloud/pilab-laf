"use client";

import * as React from "react";
import { cn } from "../cn";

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
export function Field({ label, hint, error, htmlFor, className, actions, children }: FieldProps) {
  return (
    <div className={cn("form-group", className)}>
      <label className="form-label" htmlFor={htmlFor}>
        {label}
      </label>
      {actions ? (
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">{children}</div>
          {actions}
        </div>
      ) : (
        children
      )}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="field-hint">{hint}</p>
      ) : null}
    </div>
  );
}

export interface InputProps extends React.ComponentProps<"input"> {
  invalid?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, invalid, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn("form-input", invalid && "error", className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
});

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea"> & { invalid?: boolean }
>(function Textarea({ className, invalid, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn("form-input", invalid && "error", className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
});

/** Search input with a leading icon, e.g. in a Toolbar. */
export function SearchInput({
  className,
  icon,
  ...props
}: React.ComponentProps<"input"> & { icon: React.ReactNode }) {
  return (
    <div className={cn("search", className)}>
      {icon}
      <input type="search" className="form-input" {...props} />
    </div>
  );
}

/** Native select, restyled. Prefer for short lists and mobile. */
export const Select = React.forwardRef<HTMLSelectElement, React.ComponentProps<"select">>(
  function Select({ className, ...props }, ref) {
    return <select ref={ref} className={cn("form-select", className)} {...props} />;
  },
);

export const Checkbox = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input"> & { children?: React.ReactNode }
>(function Checkbox({ children, className, ...props }, ref) {
  return (
    <label className={cn("check", className)}>
      <input ref={ref} type="checkbox" {...props} />
      {children}
    </label>
  );
});

/** Immediate on/off setting. Use Checkbox for values submitted with a form. */
export const Switch = React.forwardRef<
  HTMLInputElement,
  Omit<React.ComponentProps<"input">, "type"> & { children?: React.ReactNode }
>(function Switch({ children, className, ...props }, ref) {
  return (
    <label className={cn("check", className)}>
      <span className="switch">
        <input ref={ref} type="checkbox" role="switch" {...props} />
        <span />
      </span>
      {children}
    </label>
  );
});

export interface RadioProps extends Omit<React.ComponentProps<"input">, "type"> {
  hint?: string;
}

export function Radio({ children, hint, className, ...props }: RadioProps) {
  return (
    <label className={cn("radio", className)}>
      <input type="radio" {...props} />
      <span className="radio-mark" />
      <span className="radio-text">
        {children}
        {hint && <span className="radio-hint">{hint}</span>}
      </span>
    </label>
  );
}

export interface RadioGroupProps {
  name: string;
  value?: string;
  onValueChange?: (value: string) => void;
  options: { value: string; label: React.ReactNode; hint?: string; disabled?: boolean }[];
  "aria-label"?: string;
  className?: string;
}

/** Controlled radio group built from native inputs (arrow-key navigation comes from the browser). */
export function RadioGroup({ name, value, onValueChange, options, className, ...rest }: RadioGroupProps) {
  return (
    <fieldset className={cn("radio-group", className)} aria-label={rest["aria-label"]}>
      {options.map((o) => (
        <Radio
          key={o.value}
          name={name}
          value={o.value}
          hint={o.hint}
          disabled={o.disabled}
          checked={value === o.value}
          onChange={() => onValueChange?.(o.value)}
        >
          {o.label}
        </Radio>
      ))}
    </fieldset>
  );
}
