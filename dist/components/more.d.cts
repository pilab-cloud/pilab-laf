import * as React from "react";
import { type ChartAnimate } from "../charts/chart-motion.cjs";
export declare function Kbd({ className, ...props }: React.ComponentProps<"kbd">): React.JSX.Element;
export declare function InlineEdit({ value, onSave, label, validate, as, options, min, max, }: {
    value: string;
    onSave: (value: string) => void | Promise<void>;
    label: string;
    validate?: (value: string) => string | undefined;
    /** Editor kind; `select` needs `options`, `number` honours `min`/`max`. */
    as?: "text" | "select" | "number";
    options?: {
        value: string;
        label: string;
    }[];
    min?: number;
    max?: number;
}): React.JSX.Element;
export interface UploadFile {
    id: string;
    name: string;
    size: number;
    progress?: number;
    error?: string;
}
export declare function FileDropzone({ files, onFiles, onRemove, accept, maxSize, multiple, label: labelProp, }: {
    files: UploadFile[];
    onFiles: (files: File[]) => void;
    onRemove?: (id: string) => void;
    accept?: string;
    /** bytes */
    maxSize?: number;
    multiple?: boolean;
    label?: string;
}): React.JSX.Element;
export interface AlarmItem {
    id: string;
    severity: "critical" | "warning" | "info";
    name: string;
    entity: string;
    /** Pre-formatted text; ignored when `triggeredAt` is set. */
    triggered: string;
    triggeredAt?: Date | string | number;
    entityId?: string;
    acknowledged?: boolean;
}
export declare function AlarmList({ alarms, onAcknowledge, onReset, onOpenEntity, selectable, empty: emptyProp, }: {
    alarms: AlarmItem[];
    onAcknowledge?: (id: string) => void;
    /** Reset to green. */
    onReset?: (id: string) => void;
    onOpenEntity?: (alarm: AlarmItem) => void;
    /** Checkboxes plus bulk acknowledge/reset (ids are passed one call per alarm). */
    selectable?: boolean;
    empty?: string;
}): React.JSX.Element;
export declare function Gauge({ value, max, label, warnAt, dangerAt, animate }: {
    value: number;
    max?: number;
    label: string;
    warnAt?: number;
    dangerAt?: number; /** Arc sweeps in and tweens on change; off under `prefers-reduced-motion`. Default on. */
    animate?: ChartAnimate;
}): React.JSX.Element;
export declare function Donut({ slices, label }: {
    slices: {
        name: string;
        value: number;
    }[];
    label: string;
}): React.JSX.Element;
export declare function BarChart({ data, label }: {
    data: {
        name: string;
        value: number;
    }[];
    label: string;
}): React.JSX.Element;
export declare function DateTimeInput({ mode, className, ...props }: Omit<React.ComponentProps<"input">, "type"> & {
    mode?: "date" | "datetime-local" | "time";
}): React.JSX.Element;
export declare function FormField({ id: idProp, label, description, error, children, }: {
    /** Fixed control id, e.g. so an ErrorSummary can link to it. */
    id?: string;
    label: string;
    description?: string;
    error?: string;
    children: (aria: {
        id: string;
        "aria-invalid"?: boolean;
        "aria-describedby"?: string;
    }) => React.ReactNode;
}): React.JSX.Element;
export declare function ErrorSummary({ errors, title: titleProp }: {
    errors: {
        id: string;
        message: string;
    }[];
    title?: string;
}): React.JSX.Element | null;
