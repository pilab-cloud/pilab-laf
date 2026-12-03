"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ChevronDown, ChevronUp, Pencil, Plus, Trash2 } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useLaf } from "../i18n.js";
import { settingsEn } from "../messages/settings.en.js";
import { useControllableState } from "../utils.js";
import { Button } from "./button.js";
import { Badge, EmptyState } from "./display.js";
import { Checkbox } from "./form.js";
import { UnsavedChangesDialog, useUnsavedChangesGuard } from "./layout.js";
import { Dialog, DialogContent } from "./overlay.js";
import { StatusDot } from "./primitives.js";
function useSettingsText() {
  const { t } = useLaf();
  const over = t.components.settings;
  return React.useMemo(
    () => Object.fromEntries(
      Object.entries(settingsEn).map(([k, v]) => [k, { ...v, ...over?.[k] }])
    ),
    [over]
  );
}
function SettingsSection({ id, title, description, children, className }) {
  const headId = `${id}-heading`;
  return /* @__PURE__ */ jsxs("section", { id: `${id}-panel`, "aria-labelledby": headId, className: cn("grid min-w-0 content-start gap-3", className), children: [
    /* @__PURE__ */ jsxs("header", { children: [
      /* @__PURE__ */ jsx("h3", { id: headId, className: "text-base font-semibold text-fg", children: title }),
      description && /* @__PURE__ */ jsx("p", { className: "mt-0.5 text-sm text-muted", children: description })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid min-w-0 divide-y divide-line", children })
  ] });
}
function SettingRow({ label, help, htmlFor, error, overridden, onReset, layout = "auto", className, children }) {
  const t = useSettingsText().row;
  const uid = React.useId();
  const labelId = `${uid}-label`;
  const helpId = `${uid}-help`;
  const errId = `${uid}-err`;
  const describedBy = [help ? helpId : null, error ? errId : null].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ jsx("div", { className: cn("@container min-w-0 py-3 first:pt-0 last:pb-0", className), children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn(
        "grid min-w-0 gap-2",
        layout === "inline" && "grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-start gap-x-4",
        layout === "auto" && "@lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] @lg:items-start @lg:gap-x-4"
      ),
      children: [
        /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1", children: [
            /* @__PURE__ */ jsx("label", { id: labelId, htmlFor, className: "text-sm font-medium text-fg", children: label }),
            overridden !== void 0 && /* @__PURE__ */ jsx(Badge, { tone: overridden ? "primary" : "neutral", children: overridden ? t.overridden : t.inherited }),
            overridden && onReset && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", "aria-label": t.resetNamed(label), onClick: onReset, children: t.resetToDefault })
          ] }),
          help && /* @__PURE__ */ jsx("p", { id: helpId, className: "mt-0.5 text-xs text-muted", children: help })
        ] }),
        /* @__PURE__ */ jsxs("div", { role: "group", "aria-labelledby": labelId, "aria-describedby": describedBy, className: "grid min-w-0 gap-1", children: [
          children,
          error && /* @__PURE__ */ jsx("p", { id: errId, className: "field-error", role: "alert", children: error })
        ] })
      ]
    }
  ) });
}
function SettingsDialog({
  title,
  description,
  sections,
  open,
  onOpenChange,
  dirty = false,
  onApply,
  onReset,
  onCancel,
  size = "xl",
  activeSection,
  defaultActiveSection,
  onActiveSectionChange,
  className
}) {
  const t = useSettingsText().dialog;
  const [activeId, setActive] = useControllableState({
    value: activeSection,
    defaultValue: defaultActiveSection ?? sections[0]?.id ?? "",
    onChange: onActiveSectionChange
  });
  const [busy, setBusy] = React.useState(false);
  const guard = useUnsavedChangesGuard(dirty && !!open);
  const active = sections.find((s) => s.id === activeId) ?? sections[0];
  const close = () => {
    onCancel?.();
    onOpenChange?.(false);
  };
  const cancel = () => guard.guard(close);
  const apply = async () => {
    const bad = sections.find((s) => (s.errorCount ?? 0) > 0);
    if (bad) {
      setActive(bad.id);
      return false;
    }
    setBusy(true);
    try {
      await onApply?.();
      return true;
    } catch {
      return false;
    } finally {
      setBusy(false);
    }
  };
  const ok = async () => {
    if (busy) return;
    if (!dirty || await apply()) onOpenChange?.(false);
  };
  const footer = /* @__PURE__ */ jsxs("div", { className: "flex w-full flex-wrap items-center gap-2", children: [
    dirty && /* @__PURE__ */ jsx("span", { role: "status", className: "text-xs text-muted", children: t.unsaved }),
    /* @__PURE__ */ jsxs("div", { className: "ms-auto flex flex-wrap justify-end gap-2", children: [
      onReset && /* @__PURE__ */ jsx(Button, { variant: "ghost", disabled: !dirty || busy, onClick: onReset, children: t.reset }),
      /* @__PURE__ */ jsx(Button, { variant: "secondary", disabled: busy, onClick: cancel, children: t.cancel }),
      /* @__PURE__ */ jsx(Button, { variant: "secondary", disabled: !dirty, loading: busy, onClick: () => void apply(), children: t.apply }),
      /* @__PURE__ */ jsx(Button, { disabled: busy, onClick: () => void ok(), children: t.ok })
    ] })
  ] });
  return /* @__PURE__ */ jsx(Dialog, { open, onOpenChange: (o) => o ? onOpenChange?.(true) : cancel(), children: /* @__PURE__ */ jsxs(DialogContent, { title, description, size, footer, children: [
    /* @__PURE__ */ jsxs("div", { className: cn("@container grid min-w-0 gap-4 @2xl:grid-cols-[13rem_minmax(0,1fr)] @2xl:gap-6", className), children: [
      /* @__PURE__ */ jsx("nav", { "aria-label": t.sections, className: "min-w-0 @2xl:sticky @2xl:top-0 @2xl:self-start", children: /* @__PURE__ */ jsx("ul", { className: "m-0 flex list-none flex-row flex-wrap gap-1 p-0 @2xl:flex-col", children: sections.map((s) => {
        const current = s.id === active?.id;
        const errs = s.errorCount ?? 0;
        return /* @__PURE__ */ jsx("li", { className: "min-w-0", children: /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            "aria-current": current ? "page" : void 0,
            onClick: () => setActive(s.id),
            className: cn(
              "flex w-full min-w-0 items-center gap-2 rounded-sm border border-transparent bg-transparent px-2.5 py-1.5 text-start text-sm text-fg hover:bg-muted-bg focus-visible:outline-2 focus-visible:outline-primary",
              current && "border-line bg-muted-bg font-medium"
            ),
            children: [
              s.icon && /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "inline-flex shrink-0 text-muted", children: s.icon }),
              /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate", children: s.title }),
              errs > 0 && /* @__PURE__ */ jsxs(Badge, { tone: "danger", children: [
                /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: errs }),
                /* @__PURE__ */ jsx("span", { className: "sr-only", children: t.errors(errs) })
              ] })
            ]
          }
        ) }, s.id);
      }) }) }),
      active && /* @__PURE__ */ jsx(SettingsSection, { id: active.id, title: active.title, description: active.description, children: active.children }, active.id)
    ] }),
    /* @__PURE__ */ jsx(UnsavedChangesDialog, { guard })
  ] }) });
}
function DeviceList({
  label,
  value,
  onChange,
  getId,
  getLabel,
  columns,
  status,
  renderEditor,
  onAdd,
  addLabel,
  reorderable = true,
  selectable = true,
  canRemove,
  emptyTitle,
  emptyDescription,
  className
}) {
  const t = useSettingsText().deviceList;
  const [selected, setSelected] = React.useState([]);
  const [expanded, setExpanded] = React.useState(null);
  const nameOf = (item) => getLabel?.(item) ?? getId(item);
  const ids = value.map(getId);
  const live = selected.filter((id) => ids.includes(id));
  const removable = (item) => canRemove?.(item) ?? true;
  const bulkIds = value.filter((i) => live.includes(getId(i)) && removable(i)).map(getId);
  const move = (index, by) => {
    const next = value.slice();
    const [item] = next.splice(index, 1);
    next.splice(index + by, 0, item);
    onChange(next);
  };
  const remove = (removeIds) => {
    onChange(value.filter((i) => !removeIds.includes(getId(i))));
    setSelected((s) => s.filter((id) => !removeIds.includes(id)));
    setExpanded((e) => e && removeIds.includes(e) ? null : e);
  };
  const add = async () => {
    const item = await onAdd?.();
    if (item === void 0) return;
    onChange([...value, item]);
    if (renderEditor) setExpanded(getId(item));
  };
  const colSpan = columns.length + (selectable ? 1 : 0) + (status ? 1 : 0) + 1;
  const addButton = onAdd && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", leftIcon: /* @__PURE__ */ jsx(Plus, { "aria-hidden": true }), onClick: () => void add(), children: addLabel ?? t.add });
  return /* @__PURE__ */ jsxs("div", { className: cn("grid min-w-0 gap-2", className), children: [
    (addButton || selectable && value.length > 0) && /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      addButton,
      selectable && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "danger", disabled: bulkIds.length === 0, leftIcon: /* @__PURE__ */ jsx(Trash2, { "aria-hidden": true }), onClick: () => remove(bulkIds), children: t.removeSelected(bulkIds.length) })
    ] }),
    value.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { title: emptyTitle ?? t.empty, description: emptyDescription ?? t.emptyHint, action: addButton || void 0 }) : /* @__PURE__ */ jsx("div", { className: "relative min-w-0 overflow-x-auto rounded-sm border border-line", children: /* @__PURE__ */ jsxs("table", { className: "w-full border-collapse text-sm", "aria-label": label, children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { className: "border-b border-line text-start text-xs text-muted", children: [
        selectable && /* @__PURE__ */ jsx("th", { scope: "col", className: "w-8 p-2 text-start", children: /* @__PURE__ */ jsx(
          Checkbox,
          {
            "aria-label": t.selectAll,
            checked: live.length === value.length,
            onChange: (e) => setSelected(e.target.checked ? ids : [])
          }
        ) }),
        status && /* @__PURE__ */ jsx("th", { scope: "col", className: "w-8 p-2 text-start", children: /* @__PURE__ */ jsx("span", { className: "sr-only", children: t.status }) }),
        columns.map((c) => /* @__PURE__ */ jsx("th", { scope: "col", className: cn("p-2 text-start font-medium", c.className), children: c.header }, c.id)),
        /* @__PURE__ */ jsx("th", { scope: "col", className: "p-2 text-end", children: /* @__PURE__ */ jsx("span", { className: "sr-only", children: t.actions }) })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: value.map((item, index) => {
        const id = getId(item);
        const name = nameOf(item);
        const open = expanded === id && !!renderEditor;
        const st = status?.(item);
        return /* @__PURE__ */ jsxs(React.Fragment, { children: [
          /* @__PURE__ */ jsxs("tr", { className: "border-b border-line last:border-b-0", children: [
            selectable && /* @__PURE__ */ jsx("td", { className: "p-2", children: /* @__PURE__ */ jsx(
              Checkbox,
              {
                "aria-label": t.selectRow(name),
                checked: live.includes(id),
                onChange: (e) => setSelected((s) => e.target.checked ? [...s, id] : s.filter((x) => x !== id))
              }
            ) }),
            st && /* @__PURE__ */ jsx("td", { className: "p-2", children: /* @__PURE__ */ jsx(StatusDot, { tone: st.tone, label: st.label, srOnly: true }) }),
            columns.map((c) => /* @__PURE__ */ jsx("td", { className: cn("p-2", c.className), children: c.cell(item) }, c.id)),
            /* @__PURE__ */ jsx("td", { className: "p-2", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-nowrap justify-end gap-0.5", children: [
              reorderable && /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: "px-0", "aria-label": t.moveUp(name), disabled: index === 0, onClick: () => move(index, -1), children: /* @__PURE__ */ jsx(ChevronUp, { "aria-hidden": true }) }),
                /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: "px-0", "aria-label": t.moveDown(name), disabled: index === value.length - 1, onClick: () => move(index, 1), children: /* @__PURE__ */ jsx(ChevronDown, { "aria-hidden": true }) })
              ] }),
              renderEditor && /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "px-0",
                  "aria-label": t.editNamed(name),
                  "aria-expanded": open,
                  onClick: () => setExpanded(open ? null : id),
                  children: /* @__PURE__ */ jsx(Pencil, { "aria-hidden": true })
                }
              ),
              /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: "px-0", "aria-label": t.removeNamed(name), disabled: !removable(item), onClick: () => remove([id]), children: /* @__PURE__ */ jsx(Trash2, { "aria-hidden": true }) })
            ] }) })
          ] }),
          open && /* @__PURE__ */ jsx("tr", { className: "border-b border-line bg-muted-bg/40 last:border-b-0", children: /* @__PURE__ */ jsx("td", { colSpan, className: "p-3", children: renderEditor(item, (next) => onChange(value.map((v, i) => i === index ? next : v))) }) })
        ] }, id);
      }) })
    ] }) })
  ] });
}
export {
  DeviceList,
  SettingRow,
  SettingsDialog,
  SettingsSection
};
//# sourceMappingURL=settings.js.map