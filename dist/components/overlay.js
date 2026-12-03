"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { X } from "lucide-react";
import { cn } from "../cn.js";
import { useLaf, usePortalContainer } from "../i18n.js";
const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogClose = DialogPrimitive.Close;
const dialogSizes = {
  xs: "max-w-xs",
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  "2xl": "max-w-6xl",
  full: "max-w-none h-[calc(100dvh-2rem)]"
};
const dialogBase = "popup fixed top-1/2 start-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col rtl:translate-x-1/2";
function DialogContent({
  title,
  description,
  footer,
  children,
  className,
  size = "md",
  ...props
}) {
  const { t: laf, portalContainer } = useLaf();
  return /* @__PURE__ */ jsxs(DialogPrimitive.Portal, { container: portalContainer, children: [
    /* @__PURE__ */ jsx(DialogPrimitive.Overlay, { className: "fixed inset-0 z-50 bg-[rgba(5,5,10,0.7)] backdrop-blur-xs" }),
    /* @__PURE__ */ jsxs(
      DialogPrimitive.Content,
      {
        className: cn(dialogBase, dialogSizes[size], className),
        "data-size": size,
        ...description ? {} : { "aria-describedby": void 0 },
        ...props,
        children: [
          /* @__PURE__ */ jsxs("div", { className: "popup-head shrink-0", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(DialogPrimitive.Title, { className: "popup-title", children: title }),
              description && /* @__PURE__ */ jsx(DialogPrimitive.Description, { className: "popup-sub", children: description })
            ] }),
            /* @__PURE__ */ jsx(DialogPrimitive.Close, { className: "popup-close", "aria-label": laf.close, children: /* @__PURE__ */ jsx(X, { className: "size-4", "aria-hidden": true }) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "popup-body min-h-0 flex-1 overflow-auto", children }),
          footer && /* @__PURE__ */ jsx("div", { className: "popup-foot shrink-0", children: footer })
        ]
      }
    )
  ] });
}
const Popover = PopoverPrimitive.Root;
const PopoverTrigger = PopoverPrimitive.Trigger;
const PopoverClose = PopoverPrimitive.Close;
function PopoverContent({
  title,
  footer,
  children,
  className,
  align = "start",
  ...props
}) {
  const container = usePortalContainer();
  return /* @__PURE__ */ jsx(PopoverPrimitive.Portal, { container, children: /* @__PURE__ */ jsxs(
    PopoverPrimitive.Content,
    {
      align,
      sideOffset: 8,
      className: cn(
        "popover-panel relative! top-auto! start-auto! z-30",
        className
      ),
      ...props,
      children: [
        title && /* @__PURE__ */ jsx("div", { className: "popover-title", children: title }),
        children,
        footer && /* @__PURE__ */ jsx("div", { className: "popover-foot", children: footer }),
        /* @__PURE__ */ jsx(
          PopoverPrimitive.Arrow,
          {
            className: "fill-menu stroke-line-strong",
            width: 12,
            height: 6
          }
        )
      ]
    }
  ) });
}
const DropdownMenu = DropdownPrimitive.Root;
const DropdownMenuTrigger = DropdownPrimitive.Trigger;
function DropdownMenuContent({
  className,
  align = "end",
  ...props
}) {
  const container = usePortalContainer();
  return /* @__PURE__ */ jsx(DropdownPrimitive.Portal, { container, children: /* @__PURE__ */ jsx(
    DropdownPrimitive.Content,
    {
      align,
      sideOffset: 4,
      className: cn(
        "dropdown-menu relative! top-auto! start-auto! z-30 min-w-48",
        className
      ),
      ...props
    }
  ) });
}
function DropdownMenuItem({
  danger,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    DropdownPrimitive.Item,
    {
      className: cn(
        "dropdown-item outline-none data-[highlighted]:bg-surface-hover data-[highlighted]:text-fg",
        danger && "danger",
        className
      ),
      ...props
    }
  );
}
function DropdownMenuLabel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    DropdownPrimitive.Label,
    {
      className: cn("dropdown-label", className),
      ...props
    }
  );
}
function DropdownMenuSeparator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    DropdownPrimitive.Separator,
    {
      className: cn("dropdown-sep", className),
      ...props
    }
  );
}
const Tabs = TabsPrimitive.Root;
const TabsContent = TabsPrimitive.Content;
function TabsList({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(TabsPrimitive.List, { className: cn("tabs", className), ...props });
}
function TabsTrigger({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    TabsPrimitive.Trigger,
    {
      className: cn(
        "tab cursor-pointer border-0 border-b-2 bg-transparent font-[inherit] data-[state=active]:border-primary data-[state=active]:text-fg",
        className
      ),
      ...props
    }
  );
}
const TooltipProvider = TooltipPrimitive.Provider;
function Tooltip({
  content,
  children,
  side = "top",
  open,
  onOpenChange
}) {
  const container = usePortalContainer();
  return /* @__PURE__ */ jsxs(
    TooltipPrimitive.Root,
    {
      delayDuration: 400,
      open,
      onOpenChange,
      children: [
        /* @__PURE__ */ jsx(TooltipPrimitive.Trigger, { asChild: true, children }),
        /* @__PURE__ */ jsx(TooltipPrimitive.Portal, { container, children: /* @__PURE__ */ jsx(
          TooltipPrimitive.Content,
          {
            side,
            sideOffset: 6,
            className: "z-60 rounded-md border border-line-strong bg-menu px-2 py-1 text-xs text-fg shadow-[0_16px_32px_rgba(0,0,0,0.5)]",
            children: content
          }
        ) })
      ]
    }
  );
}
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipProvider,
  dialogBase,
  dialogSizes
};
//# sourceMappingURL=overlay.js.map