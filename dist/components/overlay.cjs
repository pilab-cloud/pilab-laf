"use strict";
"use client";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var overlay_exports = {};
__export(overlay_exports, {
  Dialog: () => Dialog,
  DialogClose: () => DialogClose,
  DialogContent: () => DialogContent,
  DialogTrigger: () => DialogTrigger,
  DropdownMenu: () => DropdownMenu,
  DropdownMenuContent: () => DropdownMenuContent,
  DropdownMenuItem: () => DropdownMenuItem,
  DropdownMenuLabel: () => DropdownMenuLabel,
  DropdownMenuSeparator: () => DropdownMenuSeparator,
  DropdownMenuTrigger: () => DropdownMenuTrigger,
  Popover: () => Popover,
  PopoverClose: () => PopoverClose,
  PopoverContent: () => PopoverContent,
  PopoverTrigger: () => PopoverTrigger,
  Tabs: () => Tabs,
  TabsContent: () => TabsContent,
  TabsList: () => TabsList,
  TabsTrigger: () => TabsTrigger,
  Tooltip: () => Tooltip,
  TooltipProvider: () => TooltipProvider,
  dialogBase: () => dialogBase,
  dialogSizes: () => dialogSizes
});
module.exports = __toCommonJS(overlay_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var DialogPrimitive = __toESM(require("@radix-ui/react-dialog"), 1);
var DropdownPrimitive = __toESM(require("@radix-ui/react-dropdown-menu"), 1);
var PopoverPrimitive = __toESM(require("@radix-ui/react-popover"), 1);
var TabsPrimitive = __toESM(require("@radix-ui/react-tabs"), 1);
var TooltipPrimitive = __toESM(require("@radix-ui/react-tooltip"), 1);
var import_lucide_react = require("lucide-react");
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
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
  const { t: laf, portalContainer } = (0, import_i18n.useLaf)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPrimitive.Portal, { container: portalContainer, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Overlay, { className: "fixed inset-0 z-50 bg-[rgba(5,5,10,0.7)] backdrop-blur-xs" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      DialogPrimitive.Content,
      {
        className: (0, import_cn.cn)(dialogBase, dialogSizes[size], className),
        "data-size": size,
        ...description ? {} : { "aria-describedby": void 0 },
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "popup-head shrink-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Title, { className: "popup-title", children: title }),
              description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Description, { className: "popup-sub", children: description })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Close, { className: "popup-close", "aria-label": laf.close, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "popup-body min-h-0 flex-1 overflow-auto", children }),
          footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "popup-foot shrink-0", children: footer })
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
  const container = (0, import_i18n.usePortalContainer)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Portal, { container, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    PopoverPrimitive.Content,
    {
      align,
      sideOffset: 8,
      className: (0, import_cn.cn)(
        "popover-panel relative! top-auto! start-auto! z-30",
        className
      ),
      ...props,
      children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "popover-title", children: title }),
        children,
        footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "popover-foot", children: footer }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
  const container = (0, import_i18n.usePortalContainer)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Portal, { container, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    DropdownPrimitive.Content,
    {
      align,
      sideOffset: 4,
      className: (0, import_cn.cn)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    DropdownPrimitive.Item,
    {
      className: (0, import_cn.cn)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    DropdownPrimitive.Label,
    {
      className: (0, import_cn.cn)("dropdown-label", className),
      ...props
    }
  );
}
function DropdownMenuSeparator({
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    DropdownPrimitive.Separator,
    {
      className: (0, import_cn.cn)("dropdown-sep", className),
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsPrimitive.List, { className: (0, import_cn.cn)("tabs", className), ...props });
}
function TabsTrigger({
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    TabsPrimitive.Trigger,
    {
      className: (0, import_cn.cn)(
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
  const container = (0, import_i18n.usePortalContainer)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    TooltipPrimitive.Root,
    {
      delayDuration: 400,
      open,
      onOpenChange,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPrimitive.Trigger, { asChild: true, children }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPrimitive.Portal, { container, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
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
});
//# sourceMappingURL=overlay.cjs.map