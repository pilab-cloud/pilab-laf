import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as React from "react";
import { type ButtonProps } from "./button.cjs";
import { DropdownMenuItem, DropdownMenuSeparator, type DialogSize } from "./overlay.cjs";
type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type TitleSize = "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
/** Heading with the level (semantics) decoupled from the size (looks), like PatternFly's `Title`. */
export declare function Title({ headingLevel: Tag, size, className, ...props }: React.ComponentProps<"h2"> & {
    headingLevel?: HeadingLevel;
    size?: TitleSize;
}): React.JSX.Element;
export declare function Divider({ orientation, className, ...props }: Omit<React.ComponentProps<"hr">, "children"> & {
    orientation?: "horizontal" | "vertical";
}): React.JSX.Element;
export type Gap = "none" | "xs" | "sm" | "md" | "lg" | "xl";
type Span = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
/** 12-column grid; pair with `GridItem`. `gap` defaults to `md` (PatternFly's `hasGutter`). */
export declare function Grid({ gap, className, ...props }: React.ComponentProps<"div"> & {
    gap?: Gap;
}): React.JSX.Element;
export interface GridItemProps extends React.ComponentProps<"div"> {
    /** Columns at every width (default 12); the breakpoint props apply from that width up. */
    span?: Span;
    sm?: Span;
    md?: Span;
    lg?: Span;
    xl?: Span;
    xxl?: Span;
    rowSpan?: 1 | 2 | 3 | 4 | 5 | 6;
}
export declare function GridItem({ span, sm, md, lg, xl, xxl, rowSpan, className, ...props }: GridItemProps): React.JSX.Element;
declare const justify: {
    start: string;
    end: string;
    center: string;
    between: string;
    around: string;
    evenly: string;
};
declare const align: {
    start: string;
    end: string;
    center: string;
    stretch: string;
    baseline: string;
};
declare const selfAlign: {
    start: string;
    end: string;
    center: string;
    stretch: string;
    baseline: string;
};
declare const direction: {
    row: string;
    column: string;
    "row-reverse": string;
    "column-reverse": string;
};
export interface FlexProps extends React.ComponentProps<"div"> {
    direction?: keyof typeof direction;
    justify?: keyof typeof justify;
    align?: keyof typeof align;
    gap?: Gap;
    /** `true` wraps; `false` keeps one line. Defaults to wrapping. */
    wrap?: boolean;
    inline?: boolean;
}
export declare function Flex({ direction: dir, justify: j, align: a, gap, wrap, inline, className, ...props }: FlexProps): React.JSX.Element;
export declare function FlexItem({ grow, shrink, align: a, pushEnd, className, ...props }: React.ComponentProps<"div"> & {
    grow?: boolean;
    shrink?: boolean;
    align?: keyof typeof selfAlign; /** Margin-inline-start: auto. */
    pushEnd?: boolean;
}): React.JSX.Element;
export declare function Stack({ gap, className, ...props }: React.ComponentProps<"div"> & {
    gap?: Gap;
}): React.JSX.Element;
export declare function StackItem({ fill, className, ...props }: React.ComponentProps<"div"> & {
    fill?: boolean;
}): React.JSX.Element;
type DlLayout = "vertical" | "horizontal" | "grid";
export interface DescriptionListProps extends React.ComponentProps<"dl"> {
    /** `vertical` stacks term over description, `horizontal` puts them side by side, `grid` flows groups into columns. */
    layout?: DlLayout;
    /** Columns for `layout="grid"` (collapses on narrow screens). */
    columns?: 1 | 2 | 3 | 4;
    compact?: boolean;
}
export declare function DescriptionList({ layout, columns, compact, className, ...props }: DescriptionListProps): React.JSX.Element;
export declare function DescriptionListGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export declare function DescriptionListTerm({ icon, className, children, ...props }: React.ComponentProps<"dt"> & {
    icon?: React.ReactNode;
}): React.JSX.Element;
export declare function DescriptionListDescription({ mono, className, ...props }: React.ComponentProps<"dd"> & {
    mono?: boolean;
}): React.JSX.Element;
/** Marker for PatternFly-style `<CodeBlock><CodeBlockCode>…</CodeBlockCode></CodeBlock>`; the text is read by `CodeBlock`. */
export declare function CodeBlockCode({ children }: {
    children?: React.ReactNode;
}): React.JSX.Element;
export interface CodeBlockProps {
    /** Source text; alternatively pass it as children (strings or `CodeBlockCode`). */
    code?: string;
    children?: React.ReactNode;
    language?: string;
    lineNumbers?: boolean;
    /** Controlled wrapping; omit for uncontrolled (`defaultWrap`). */
    wrap?: boolean;
    defaultWrap?: boolean;
    onWrapChange?: (wrap: boolean) => void;
    /** Show a toggle for line wrapping. */
    wrapToggle?: boolean;
    /** Max block size before the code scrolls (any CSS length). */
    maxHeight?: string | number;
    /** Set `false` to hide the copy button. */
    copy?: boolean;
    /** Extra header actions (buttons), shown before copy. */
    actions?: React.ReactNode;
    /** Accessible name of the scrollable region; defaults to the language or "Code". */
    label?: string;
    className?: string;
    labels?: {
        copy?: string;
        copied?: string;
        wrap?: string;
    };
}
export declare function CodeBlock({ code, children, language, lineNumbers, wrap, defaultWrap, onWrapChange, wrapToggle, maxHeight, copy, actions, label, className, labels }: CodeBlockProps): React.JSX.Element;
export interface ClipboardCopyProps {
    /** Text to copy; alternatively pass it as string children. */
    value?: string;
    defaultValue?: string;
    children?: React.ReactNode;
    onChange?: (value: string) => void;
    /** `expandable` reveals the full (multi-line) value; `inline-compact` renders as inline code. */
    variant?: "inline" | "expandable" | "inline-compact";
    readOnly?: boolean;
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    onCopy?: (value: string) => void;
    /** Accessible name of the text field. */
    label?: string;
    /** Accessible name of the copy button. */
    hoverTip?: string;
    /** Announced after copying. */
    clickTip?: string;
    className?: string;
    labels?: {
        expand?: string;
        collapse?: string;
    };
}
export declare function ClipboardCopy({ value, defaultValue, children, onChange, variant, readOnly, expanded, defaultExpanded, onExpandedChange, onCopy, label, hoverTip, clickTip, className, labels, }: ClipboardCopyProps): React.JSX.Element;
export declare function Form({ className, ...props }: React.ComponentProps<"form">): React.JSX.Element;
export interface FormGroupProps {
    label?: React.ReactNode;
    /** Id of the control the label points at. */
    fieldId?: string;
    required?: boolean;
    /** Render a `<fieldset>` + `<legend>` for radio/checkbox groups instead of a `<label>`. */
    fieldset?: boolean;
    /** Content next to the label (help link, optional hint). */
    labelInfo?: React.ReactNode;
    className?: string;
    children?: React.ReactNode;
    labels?: {
        required?: string;
    };
}
export declare function FormGroup({ label, fieldId, required, fieldset, labelInfo, className, children, labels }: FormGroupProps): React.JSX.Element;
/** Row for a form's submit/cancel buttons. */
export declare function ActionGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export declare function HelperText({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare const helperTone: {
    default: string;
    success: string;
    warning: string;
    error: string;
};
/** One line of helper/validation text; `error` is announced when it appears. */
export declare function HelperTextItem({ variant, icon, className, children, ...props }: React.ComponentProps<"p"> & {
    variant?: keyof typeof helperTone;
    icon?: React.ReactNode;
}): React.JSX.Element;
export declare function FormHelperText({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/** Same controls as `Input` / `Textarea`, under their PatternFly names. */
export { Input as TextInput, Textarea as TextArea } from "./form.cjs";
export interface MenuToggleProps extends Omit<ButtonProps, "variant"> {
    variant?: "default" | "plain" | "primary";
    /** Hide the trailing chevron. */
    hideCaret?: boolean;
    expanded?: boolean;
}
export declare const MenuToggle: React.ForwardRefExoticComponent<Omit<MenuToggleProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;
export interface DropdownProps {
    /** Element that opens the menu (rendered via asChild); typically a `MenuToggle`. */
    toggle: React.ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    align?: "start" | "center" | "end";
    className?: string;
    children?: React.ReactNode;
}
export declare function Dropdown({ toggle, open, defaultOpen, onOpenChange, align, className, children }: DropdownProps): React.JSX.Element;
export declare function DropdownList({ children }: {
    children?: React.ReactNode;
}): React.JSX.Element;
export declare function DropdownGroup({ label, children }: {
    label?: string;
    children?: React.ReactNode;
}): React.JSX.Element;
export declare function DropdownItem({ icon, description, children, ...props }: React.ComponentProps<typeof DropdownMenuItem> & {
    icon?: React.ReactNode;
    description?: React.ReactNode;
}): React.JSX.Element;
export declare const DropdownSeparator: typeof DropdownMenuSeparator;
export interface ModalProps {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Called when the modal is dismissed (Escape, overlay, close button). */
    onClose?: () => void;
    size?: DialogSize;
    /** Accessible name when there is no `ModalHeader`. */
    "aria-label"?: string;
    /** Rendered outside the portal; usually a `ModalTrigger asChild` button. */
    trigger?: React.ReactNode;
    className?: string;
    children?: React.ReactNode;
}
export declare function Modal({ open, defaultOpen, onOpenChange, onClose, trigger, size, "aria-label": ariaLabel, className, children }: ModalProps): React.JSX.Element;
export declare const ModalTrigger: React.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
export declare const ModalClose: React.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
export declare function ModalHeader({ title, description, className, children }: {
    title: React.ReactNode;
    description?: React.ReactNode;
    className?: string;
    children?: React.ReactNode;
}): React.JSX.Element;
export declare function ModalBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export declare function ModalFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
