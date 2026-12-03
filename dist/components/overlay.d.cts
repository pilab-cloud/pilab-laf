import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import * as React from "react";
export declare const Dialog: React.FC<DialogPrimitive.DialogProps>;
export declare const DialogTrigger: React.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
export declare const DialogClose: React.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
/** Width presets for dialogs. `full` fills the viewport; every size shrinks to the viewport on small screens. */
export declare const dialogSizes: {
    readonly xs: "max-w-xs";
    readonly sm: "max-w-sm";
    readonly md: "max-w-md";
    readonly lg: "max-w-2xl";
    readonly xl: "max-w-4xl";
    readonly "2xl": "max-w-6xl";
    readonly full: "max-w-none h-[calc(100dvh-2rem)]";
};
export type DialogSize = keyof typeof dialogSizes;
export declare const dialogBase = "popup fixed top-1/2 start-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col rtl:translate-x-1/2";
export declare function DialogContent({ title, description, footer, children, className, size, ...props }: Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title"> & {
    title: string;
    description?: string;
    footer?: React.ReactNode;
    /** Width preset; defaults to `md`. */
    size?: DialogSize;
}): React.JSX.Element;
export declare const Popover: React.FC<PopoverPrimitive.PopoverProps>;
export declare const PopoverTrigger: React.ForwardRefExoticComponent<PopoverPrimitive.PopoverTriggerProps & React.RefAttributes<HTMLButtonElement>>;
export declare const PopoverClose: React.ForwardRefExoticComponent<PopoverPrimitive.PopoverCloseProps & React.RefAttributes<HTMLButtonElement>>;
export declare function PopoverContent({ title, footer, children, className, align, ...props }: Omit<React.ComponentProps<typeof PopoverPrimitive.Content>, "title"> & {
    title?: string;
    footer?: React.ReactNode;
}): React.JSX.Element;
export declare const DropdownMenu: React.FC<DropdownPrimitive.DropdownMenuProps>;
export declare const DropdownMenuTrigger: React.ForwardRefExoticComponent<DropdownPrimitive.DropdownMenuTriggerProps & React.RefAttributes<HTMLButtonElement>>;
export declare function DropdownMenuContent({ className, align, ...props }: React.ComponentProps<typeof DropdownPrimitive.Content>): React.JSX.Element;
export declare function DropdownMenuItem({ danger, className, ...props }: React.ComponentProps<typeof DropdownPrimitive.Item> & {
    danger?: boolean;
}): React.JSX.Element;
export declare function DropdownMenuLabel({ className, ...props }: React.ComponentProps<typeof DropdownPrimitive.Label>): React.JSX.Element;
export declare function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof DropdownPrimitive.Separator>): React.JSX.Element;
export declare const Tabs: React.ForwardRefExoticComponent<TabsPrimitive.TabsProps & React.RefAttributes<HTMLDivElement>>;
export declare const TabsContent: React.ForwardRefExoticComponent<TabsPrimitive.TabsContentProps & React.RefAttributes<HTMLDivElement>>;
export declare function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>): React.JSX.Element;
export declare function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>): React.JSX.Element;
export declare const TooltipProvider: React.FC<TooltipPrimitive.TooltipProviderProps>;
export declare function Tooltip({ content, children, side, open, onOpenChange, }: {
    content: React.ReactNode;
    children: React.ReactNode;
    side?: "top" | "right" | "bottom" | "left";
    /** Controlled open state, e.g. to show the tooltip only while the text is truncated. */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}): React.JSX.Element;
