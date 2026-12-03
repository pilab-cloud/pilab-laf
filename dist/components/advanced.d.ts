import * as ContextPrimitive from "@radix-ui/react-context-menu";
import * as React from "react";
export declare const ContextMenu: React.FC<ContextPrimitive.ContextMenuProps>;
export declare const ContextMenuTrigger: React.ForwardRefExoticComponent<ContextPrimitive.ContextMenuTriggerProps & React.RefAttributes<HTMLSpanElement>>;
export declare function ContextMenuContent({ className, ...props }: React.ComponentProps<typeof ContextPrimitive.Content>): React.JSX.Element;
export declare function ContextMenuItem({ danger, className, ...props }: React.ComponentProps<typeof ContextPrimitive.Item> & {
    danger?: boolean;
}): React.JSX.Element;
export declare function ContextMenuSeparator({ className, ...props }: React.ComponentProps<typeof ContextPrimitive.Separator>): React.JSX.Element;
export interface Command {
    id: string;
    label: string;
    group?: string;
    shortcut?: string;
    onSelect: () => void;
}
export declare function CommandPalette({ commands, open, onOpenChange, placeholder: placeholderProp, emptyText: emptyTextProp, search, recent, onCommandRun, }: {
    commands: Command[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
    placeholder?: string;
    emptyText?: string;
    /** Async source merged after the local matches; stale responses are dropped. */
    search?: (query: string) => Promise<Command[]>;
    /** Shown under a "Recent" heading while the query is empty. */
    recent?: Command[];
    /** Called after a command ran, e.g. to maintain `recent`. */
    onCommandRun?: (command: Command) => void;
}): React.JSX.Element;
export declare function DiffView({ before, after, label, mode }: {
    before: string;
    after: string;
    label: string;
    mode?: "split" | "unified";
}): React.JSX.Element;
