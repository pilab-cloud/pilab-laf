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
var content_exports = {};
__export(content_exports, {
  ActionGroup: () => ActionGroup,
  ClipboardCopy: () => ClipboardCopy,
  CodeBlock: () => CodeBlock,
  CodeBlockCode: () => CodeBlockCode,
  DescriptionList: () => DescriptionList,
  DescriptionListDescription: () => DescriptionListDescription,
  DescriptionListGroup: () => DescriptionListGroup,
  DescriptionListTerm: () => DescriptionListTerm,
  Divider: () => Divider,
  Dropdown: () => Dropdown,
  DropdownGroup: () => DropdownGroup,
  DropdownItem: () => DropdownItem,
  DropdownList: () => DropdownList,
  DropdownSeparator: () => DropdownSeparator,
  Flex: () => Flex,
  FlexItem: () => FlexItem,
  Form: () => Form,
  FormGroup: () => FormGroup,
  FormHelperText: () => FormHelperText,
  Grid: () => Grid,
  GridItem: () => GridItem,
  HelperText: () => HelperText,
  HelperTextItem: () => HelperTextItem,
  MenuToggle: () => MenuToggle,
  Modal: () => Modal,
  ModalBody: () => ModalBody,
  ModalClose: () => ModalClose,
  ModalFooter: () => ModalFooter,
  ModalHeader: () => ModalHeader,
  ModalTrigger: () => ModalTrigger,
  Stack: () => Stack,
  StackItem: () => StackItem,
  TextArea: () => import_form2.Textarea,
  TextInput: () => import_form2.Input,
  Title: () => Title
});
module.exports = __toCommonJS(content_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var DialogPrimitive = __toESM(require("@radix-ui/react-dialog"), 1);
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_content = require("../messages/content.en.cjs");
var import_utils = require("../utils.cjs");
var import_button = require("./button.cjs");
var import_form = require("./form.cjs");
var import_helpers = require("./helpers.cjs");
var import_overlay = require("./overlay.cjs");
var import_form2 = require("./form.cjs");
const lafDefaults = { content: import_content.contentEn };
const titleSize = { md: "text-base", lg: "text-lg", xl: "text-xl", "2xl": "text-2xl", "3xl": "text-3xl", "4xl": "text-4xl" };
const defaultTitleSize = { h1: "2xl", h2: "xl", h3: "lg", h4: "md", h5: "md", h6: "md" };
function Title({ headingLevel: Tag = "h2", size, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: (0, import_cn.cn)("font-semibold text-fg", titleSize[size ?? defaultTitleSize[Tag]], className), ...props });
}
function Divider({ orientation = "horizontal", className, ...props }) {
  if (orientation === "vertical") {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "separator", "aria-orientation": "vertical", className: (0, import_cn.cn)("w-px shrink-0 self-stretch bg-line", className), ...props });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: (0, import_cn.cn)("m-0 h-px w-full shrink-0 border-0 bg-line", className), ...props });
}
const gapClass = { none: "gap-0", xs: "gap-1", sm: "gap-2", md: "gap-4", lg: "gap-6", xl: "gap-8" };
const spans = {
  base: "col-span-1 col-span-2 col-span-3 col-span-4 col-span-5 col-span-6 col-span-7 col-span-8 col-span-9 col-span-10 col-span-11 col-span-12".split(" "),
  sm: "sm:col-span-1 sm:col-span-2 sm:col-span-3 sm:col-span-4 sm:col-span-5 sm:col-span-6 sm:col-span-7 sm:col-span-8 sm:col-span-9 sm:col-span-10 sm:col-span-11 sm:col-span-12".split(" "),
  md: "md:col-span-1 md:col-span-2 md:col-span-3 md:col-span-4 md:col-span-5 md:col-span-6 md:col-span-7 md:col-span-8 md:col-span-9 md:col-span-10 md:col-span-11 md:col-span-12".split(" "),
  lg: "lg:col-span-1 lg:col-span-2 lg:col-span-3 lg:col-span-4 lg:col-span-5 lg:col-span-6 lg:col-span-7 lg:col-span-8 lg:col-span-9 lg:col-span-10 lg:col-span-11 lg:col-span-12".split(" "),
  xl: "xl:col-span-1 xl:col-span-2 xl:col-span-3 xl:col-span-4 xl:col-span-5 xl:col-span-6 xl:col-span-7 xl:col-span-8 xl:col-span-9 xl:col-span-10 xl:col-span-11 xl:col-span-12".split(" "),
  xxl: "2xl:col-span-1 2xl:col-span-2 2xl:col-span-3 2xl:col-span-4 2xl:col-span-5 2xl:col-span-6 2xl:col-span-7 2xl:col-span-8 2xl:col-span-9 2xl:col-span-10 2xl:col-span-11 2xl:col-span-12".split(" ")
};
const rowSpans = "row-span-1 row-span-2 row-span-3 row-span-4 row-span-5 row-span-6".split(" ");
function Grid({ gap = "md", className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("grid grid-cols-12", gapClass[gap], className), ...props });
}
function GridItem({ span = 12, sm, md, lg, xl, xxl, rowSpan, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      className: (0, import_cn.cn)(
        "min-w-0",
        spans.base[span - 1],
        sm && spans.sm[sm - 1],
        md && spans.md[md - 1],
        lg && spans.lg[lg - 1],
        xl && spans.xl[xl - 1],
        xxl && spans.xxl[xxl - 1],
        rowSpan && rowSpans[rowSpan - 1],
        className
      ),
      ...props
    }
  );
}
const justify = { start: "justify-start", end: "justify-end", center: "justify-center", between: "justify-between", around: "justify-around", evenly: "justify-evenly" };
const align = { start: "items-start", end: "items-end", center: "items-center", stretch: "items-stretch", baseline: "items-baseline" };
const selfAlign = { start: "self-start", end: "self-end", center: "self-center", stretch: "self-stretch", baseline: "self-baseline" };
const direction = { row: "flex-row", column: "flex-col", "row-reverse": "flex-row-reverse", "column-reverse": "flex-col-reverse" };
function Flex({ direction: dir = "row", justify: j, align: a, gap = "sm", wrap = true, inline, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)(inline ? "inline-flex" : "flex", direction[dir], wrap ? "flex-wrap" : "flex-nowrap", j && justify[j], a && align[a], gapClass[gap], className), ...props });
}
function FlexItem({ grow, shrink = true, align: a, pushEnd, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("min-w-0", grow && "grow", !shrink && "shrink-0", a && selfAlign[a], pushEnd && "ms-auto", className), ...props });
}
function Stack({ gap = "md", className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("flex flex-col", gapClass[gap], className), ...props });
}
function StackItem({ fill, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)(fill && "flex-1", className), ...props });
}
const DlContext = React.createContext({ layout: "vertical", compact: false });
const gridCols = { 1: "grid-cols-1", 2: "grid-cols-1 sm:grid-cols-2", 3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3", 4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" };
function DescriptionList({ layout = "vertical", columns = 2, compact = false, className, ...props }) {
  const ctx = React.useMemo(() => ({ layout, compact }), [layout, compact]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DlContext.Provider, { value: ctx, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { className: (0, import_cn.cn)("m-0 grid", compact ? "gap-x-4 gap-y-2" : "gap-x-6 gap-y-3.5", layout === "grid" ? gridCols[columns] : "grid-cols-1", className), ...props }) });
}
function DescriptionListGroup({ className, ...props }) {
  const { layout } = React.useContext(DlContext);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("min-w-0", layout === "horizontal" && "grid grid-cols-[minmax(6rem,12rem)_1fr] gap-x-4", className), ...props });
}
function DescriptionListTerm({ icon, className, children, ...props }) {
  const { layout, compact } = React.useContext(DlContext);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", { className: (0, import_cn.cn)("flex items-center gap-1.5 text-[0.6875rem] tracking-wider text-subtle uppercase", layout !== "horizontal" && (compact ? "mb-0" : "mb-0.5"), className), ...props, children: [
    icon,
    children
  ] });
}
function DescriptionListDescription({ mono, className, ...props }) {
  const { compact } = React.useContext(DlContext);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { className: (0, import_cn.cn)("m-0 min-w-0 break-words text-fg", compact ? "text-xs" : "text-sm", mono && "font-mono break-all", className), ...props });
}
function nodeText(node) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (React.isValidElement(node)) return nodeText(node.props.children);
  return "";
}
function CodeBlockCode({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function CodeBlock({ code, children, language, lineNumbers, wrap, defaultWrap = false, onWrapChange, wrapToggle, maxHeight, copy = true, actions, label, className, labels }) {
  const { t } = (0, import_i18n.useLafDefaults)(lafDefaults);
  const m = t.components.content.codeBlock;
  const text = code ?? nodeText(children);
  const [wrapped, setWrapped] = (0, import_utils.useControllableState)({ value: wrap, defaultValue: defaultWrap, onChange: onWrapChange });
  const lines = text.replace(/\n$/, "").split("\n");
  const hasHeader = !!language || copy || !!actions || wrapToggle;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("min-w-0 overflow-hidden rounded-md border border-line bg-input", className), children: [
    hasHeader && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1 border-b border-line ps-3 pe-1 py-0.5", children: [
      language && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs tracking-wider text-subtle uppercase", children: language }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ms-auto flex items-center gap-0.5", children: [
        wrapToggle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", size: "sm", "aria-pressed": wrapped, onClick: () => setWrapped(!wrapped), children: labels?.wrap ?? m.wrap }),
        actions,
        copy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.CopyButton, { value: text, label: labels?.copy ?? m.copy, copiedLabel: labels?.copied ?? m.copied })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "pre",
      {
        tabIndex: 0,
        role: "region",
        "aria-label": label ?? language ?? m.label,
        style: maxHeight === void 0 ? void 0 : { maxBlockSize: maxHeight },
        className: (0, import_cn.cn)("m-0 overflow-auto p-3 font-mono text-[0.8125rem] leading-relaxed text-fg [tab-size:4]", wrapped ? "break-words whitespace-pre-wrap" : "whitespace-pre"),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "span",
          {
            "data-n": i + 1,
            className: (0, import_cn.cn)("block", lineNumbers && "before:me-4 before:inline-block before:w-[3ch] before:text-end before:text-subtle before:content-[attr(data-n)] before:select-none"),
            children: line === "" ? " " : line
          },
          i
        )) })
      }
    )
  ] });
}
function ClipboardCopy({
  value,
  defaultValue,
  children,
  onChange,
  variant = "inline",
  readOnly,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  onCopy,
  label,
  hoverTip,
  clickTip,
  className,
  labels
}) {
  const { t } = (0, import_i18n.useLafDefaults)(lafDefaults);
  const m = t.components.content.clipboard;
  const [text, setText] = (0, import_utils.useControllableState)({ value, defaultValue: defaultValue ?? nodeText(children), onChange });
  const [open, setOpen] = (0, import_utils.useControllableState)({ value: expanded, defaultValue: defaultExpanded, onChange: onExpandedChange });
  const id = React.useId();
  const copyProps = { value: text, label: hoverTip ?? m.copy, copiedLabel: clickTip ?? m.copied };
  const report = onCopy ? { onClickCapture: () => onCopy(text) } : {};
  if (variant === "inline-compact") {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: (0, import_cn.cn)("inline-flex max-w-full items-center rounded-sm border border-line bg-muted-bg ps-1.5 align-middle", className), ...report, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: "min-w-0 truncate font-mono text-xs", children: text }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.CopyButton, { ...copyProps })
    ] });
  }
  const fieldLabel = label ?? t.value;
  const expandable = variant === "expandable";
  const toggle = open ? labels?.collapse ?? m.collapse : labels?.expand ?? m.expand;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("min-w-0", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1", ...report, children: [
      expandable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", size: "sm", "aria-expanded": open, "aria-controls": `${id}-full`, "aria-label": toggle, onClick: () => setOpen(!open), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { className: (0, import_cn.cn)("size-4 transition-transform rtl:rotate-180", open && "rotate-90 rtl:rotate-90"), "aria-hidden": true }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Input, { readOnly, "aria-label": fieldLabel, value: expandable && open ? text.split("\n")[0] : text, onChange: (e) => setText(e.target.value), className: "min-w-0 flex-1 font-mono text-[0.8125rem]" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.CopyButton, { ...copyProps })
    ] }),
    expandable && open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Textarea, { id: `${id}-full`, readOnly, "aria-label": fieldLabel, value: text, rows: Math.min(12, text.split("\n").length + 1), onChange: (e) => setText(e.target.value), className: "mt-1 w-full font-mono text-[0.8125rem]" })
  ] });
}
function Form({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", { className: (0, import_cn.cn)("grid gap-4", className), ...props });
}
function FormGroup({ label, fieldId, required, fieldset, labelInfo, className, children, labels }) {
  const { t } = (0, import_i18n.useLafDefaults)(lafDefaults);
  const mark = required && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true", className: "ms-0.5 text-danger", children: "*" }),
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sr-only", children: [
      "(",
      labels?.required ?? t.components.content.form.required,
      ")"
    ] })
  ] });
  const head = label && (fieldset ? (
    // A legend must be a direct child of its fieldset to name it.
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", { className: "form-label flex w-full items-baseline justify-between gap-2 p-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
        label,
        mark
      ] }),
      labelInfo
    ] })
  ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-baseline justify-between gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "form-label", htmlFor: fieldId, children: [
      label,
      mark
    ] }),
    labelInfo
  ] }));
  if (fieldset) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { className: (0, import_cn.cn)("form-group m-0 min-w-0 border-0 p-0", className), children: [
      head,
      children
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("form-group", className), children: [
    head,
    children
  ] });
}
function ActionGroup({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("flex flex-wrap items-center gap-2.5 pt-2", className), ...props });
}
function HelperText({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("flex flex-col gap-0.5", className), ...props });
}
const helperTone = { default: "text-muted", success: "text-ok", warning: "text-warn", error: "text-danger" };
const helperIcon = { default: null, success: import_lucide_react.CheckCircle2, warning: import_lucide_react.TriangleAlert, error: import_lucide_react.AlertCircle };
function HelperTextItem({ variant = "default", icon, className, children, ...props }) {
  const Icon = helperIcon[variant];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { role: variant === "error" ? "alert" : void 0, className: (0, import_cn.cn)("m-0 flex items-center gap-1.5 text-xs", helperTone[variant], className), ...props, children: [
    icon ?? (Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5 shrink-0", "aria-hidden": true })),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children })
  ] });
}
function FormHelperText({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("mt-1", className), ...props });
}
const MenuToggle = React.forwardRef(function MenuToggle2({ variant = "default", hideCaret, expanded, children, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_button.Button, { ref, type: "button", variant: variant === "primary" ? "primary" : variant === "plain" ? "ghost" : "secondary", "aria-expanded": expanded, ...props, children: [
    children,
    !hideCaret && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { className: "size-4", "aria-hidden": true })
  ] });
});
function Dropdown({ toggle, open, defaultOpen, onOpenChange, align: align2 = "start", className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenu, { open, defaultOpen, onOpenChange, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuTrigger, { asChild: true, children: toggle }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuContent, { align: align2, className, children })
  ] });
}
function DropdownList({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function DropdownGroup({ label, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": label, children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuLabel, { children: label }),
    children
  ] });
}
function DropdownItem({ icon, description, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenuItem, { ...props, children: [
    icon,
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "min-w-0 flex-1", children: [
      children,
      description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-xs text-muted", children: description })
    ] })
  ] });
}
const DropdownSeparator = import_overlay.DropdownMenuSeparator;
const ModalContext = React.createContext({ setHasDescription() {
} });
function Modal({ open, defaultOpen, onOpenChange, onClose, trigger, size = "md", "aria-label": ariaLabel, className, children }) {
  const { portalContainer } = (0, import_i18n.useLaf)();
  const [hasDescription, setHasDescription] = React.useState(false);
  const ctx = React.useMemo(() => ({ setHasDescription }), []);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    DialogPrimitive.Root,
    {
      open,
      defaultOpen,
      onOpenChange: (o) => {
        onOpenChange?.(o);
        if (!o) onClose?.();
      },
      children: [
        trigger,
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPrimitive.Portal, { container: portalContainer, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Overlay, { className: "fixed inset-0 z-50 bg-[rgba(5,5,10,0.7)] backdrop-blur-xs" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            DialogPrimitive.Content,
            {
              "aria-label": ariaLabel,
              ...hasDescription ? {} : { "aria-describedby": void 0 },
              className: (0, import_cn.cn)(import_overlay.dialogBase, import_overlay.dialogSizes[size], className),
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalContext.Provider, { value: ctx, children })
            }
          )
        ] })
      ]
    }
  );
}
const ModalTrigger = DialogPrimitive.Trigger;
const ModalClose = DialogPrimitive.Close;
function ModalHeader({ title, description, className, children }) {
  const { t } = (0, import_i18n.useLaf)();
  const { setHasDescription } = React.useContext(ModalContext);
  const has = !!description;
  React.useEffect(() => {
    setHasDescription(has);
    return () => setHasDescription(false);
  }, [has, setHasDescription]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("popup-head shrink-0", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Title, { className: "popup-title", children: title }),
      description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Description, { className: "popup-sub", children: description }),
      children
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Close, { className: "popup-close", "aria-label": t.close, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
  ] });
}
function ModalBody({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("popup-body min-h-0 overflow-auto", className), ...props });
}
function ModalFooter({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("popup-foot shrink-0", className), ...props });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ActionGroup,
  ClipboardCopy,
  CodeBlock,
  CodeBlockCode,
  DescriptionList,
  DescriptionListDescription,
  DescriptionListGroup,
  DescriptionListTerm,
  Divider,
  Dropdown,
  DropdownGroup,
  DropdownItem,
  DropdownList,
  DropdownSeparator,
  Flex,
  FlexItem,
  Form,
  FormGroup,
  FormHelperText,
  Grid,
  GridItem,
  HelperText,
  HelperTextItem,
  MenuToggle,
  Modal,
  ModalBody,
  ModalClose,
  ModalFooter,
  ModalHeader,
  ModalTrigger,
  Stack,
  StackItem,
  TextArea,
  TextInput,
  Title
});
//# sourceMappingURL=content.cjs.map