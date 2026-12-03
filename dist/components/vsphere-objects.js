"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ChevronRight, Download, FolderPlus, Maximize2, Minimize2, Plus, Trash2 } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useLafDefaults } from "../i18n.js";
import { vsphereObjectsEn } from "../messages/vsphere-objects.en.js";
import { useControllableState } from "../utils.js";
import { Button } from "./button.js";
import { Combobox } from "./combobox.js";
import { StatusDot, RelativeTime } from "./primitives.js";
import { Badge } from "./display.js";
import { Banner, Drawer, DrawerContent } from "./extras.js";
import { Field, Input, Switch } from "./form.js";
import { ConfirmDialog } from "./helpers.js";
import { FileDropzone } from "./more.js";
import { Dialog, DialogContent, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./overlay.js";
import { ObjectIcon } from "./object-icon.js";
import { TreeView } from "./tree.js";
const lafDefaults = { vsphereObjects: vsphereObjectsEn };
const useLaf = () => useLafDefaults(lafDefaults);
const statusTone = { connecting: "warn", connected: "ok", disconnected: "neutral", error: "danger" };
function ConsoleFrame({
  children,
  status,
  errorMessage,
  onSendKeys,
  keyCombos,
  scale: scaleProp,
  onScaleChange,
  onScreenshot,
  onDisconnect,
  onReconnect,
  keyboardGrabbed,
  labels,
  className
}) {
  const { t: laf } = useLaf();
  const l = { ...laf.components.vsphereObjects.console, ...labels };
  const root = React.useRef(null);
  const [full, setFull] = React.useState(false);
  const [scale, setScale] = useControllableState({ value: scaleProp, defaultValue: "fit", onChange: onScaleChange });
  React.useEffect(() => {
    const on = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);
  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.current?.requestFullscreen?.();
  };
  const live = status === "connected";
  return /* @__PURE__ */ jsxs("div", { ref: root, className: cn("flex flex-col overflow-hidden rounded-lg border border-line bg-surface", className), children: [
    /* @__PURE__ */ jsxs("div", { role: "toolbar", "aria-label": l.console, className: "flex flex-wrap items-center gap-2 border-b border-line px-3 py-2", children: [
      /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", disabled: !live, onClick: () => onSendKeys?.("ctrl-alt-del"), children: l.sendCad }),
      keyCombos && keyCombos.length > 0 && /* @__PURE__ */ jsxs(DropdownMenu, { children: [
        /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", disabled: !live, children: l.keys }) }),
        /* @__PURE__ */ jsx(DropdownMenuContent, { align: "start", children: keyCombos.map((k) => /* @__PURE__ */ jsx(DropdownMenuItem, { onSelect: () => onSendKeys?.(k.id), children: k.label }, k.id)) })
      ] }),
      /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", "aria-pressed": scale === "actual", onClick: () => setScale(scale === "fit" ? "actual" : "fit"), children: scale === "fit" ? l.actual : l.fit }),
      onScreenshot && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", disabled: !live, onClick: onScreenshot, children: l.screenshot }),
      /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", "aria-pressed": full, leftIcon: full ? /* @__PURE__ */ jsx(Minimize2, { "aria-hidden": true }) : /* @__PURE__ */ jsx(Maximize2, { "aria-hidden": true }), onClick: toggleFull, children: full ? l.exitFullscreen : l.fullscreen }),
      /* @__PURE__ */ jsxs("div", { className: "ms-auto flex items-center gap-3", children: [
        keyboardGrabbed && live && /* @__PURE__ */ jsx("span", { className: "text-xs text-muted", children: l.releaseHint }),
        /* @__PURE__ */ jsx("span", { role: "status", children: /* @__PURE__ */ jsx(StatusDot, { tone: statusTone[status], pulse: status === "connecting", label: l[status] }) }),
        live && onDisconnect && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", onClick: onDisconnect, children: l.disconnect }),
        (status === "disconnected" || status === "error") && onReconnect && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", onClick: onReconnect, children: l.reconnect })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: cn("relative grid min-h-48 flex-1 place-items-center bg-black/60", scale === "actual" ? "overflow-auto" : "overflow-hidden [&>*]:max-h-full [&>*]:max-w-full"), children: [
      children,
      !live && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid place-items-center bg-black/50 text-sm text-fg", children: /* @__PURE__ */ jsxs("div", { className: "grid gap-1 text-center", children: [
        /* @__PURE__ */ jsx("span", { children: l[status] }),
        status === "error" && errorMessage && /* @__PURE__ */ jsx("span", { className: "text-danger", children: errorMessage })
      ] }) })
    ] })
  ] });
}
const nameOf = (d, l) => d.kind === "cpu" || d.kind === "memory" ? l[d.kind] : d.name;
function validateDevice(d, base, cap, l) {
  const e = {};
  if (d.kind === "cpu") {
    if (!Number.isInteger(d.count) || d.count < 1 || d.count > (cap.maxCpu ?? Infinity)) e.count = l.errCpu;
    if (d.coresPerSocket < 1 || d.count % d.coresPerSocket !== 0) e.coresPerSocket = l.errCores;
  } else if (d.kind === "memory") {
    if (d.sizeMb < 4 || d.sizeMb % 4 !== 0 || d.sizeMb > (cap.maxMemoryMb ?? Infinity)) e.sizeMb = l.errMemory;
  } else if (d.kind === "disk") {
    if (!(d.sizeGb >= 1)) e.sizeGb = l.errDisk;
    else if (base?.kind === "disk" && d.sizeGb < base.sizeGb) e.sizeGb = l.errShrink;
  } else if (d.kind === "nic" && !d.network) e.network = l.errNetwork;
  return e;
}
function describeDiff(devices, base, l) {
  const out = [];
  const byId = new Map(base.map((d) => [d.id, d]));
  for (const d of devices) {
    const b = byId.get(d.id);
    if (!b) {
      out.push(`${l.added}: ${nameOf(d, l)}`);
      continue;
    }
    for (const k of Object.keys(d)) {
      if (k === "id" || k === "kind") continue;
      const from = b[k];
      const to = d[k];
      if (from !== to) out.push(`${nameOf(d, l)} \u2014 ${l.changed(String(k), String(from ?? "\u2014"), String(to ?? "\u2014"))}`);
    }
  }
  for (const b of base) if (!devices.some((d) => d.id === b.id)) out.push(`${l.removed}: ${nameOf(b, l)}`);
  return out;
}
function HardwareEditor({ devices: devicesProp, defaultDevices = [], onChange, baseline, capabilities: cap, onSave, renderIsoPicker, labels, className }) {
  const { t: laf } = useLaf();
  const l = { ...laf.components.vsphereObjects.hardware, ...labels };
  const initial = React.useRef(devicesProp ?? defaultDevices);
  const base = baseline ?? initial.current;
  const [devices, setDevices] = useControllableState({ value: devicesProp, defaultValue: defaultDevices, onChange });
  const [pickFor, setPickFor] = React.useState(null);
  const counter = React.useRef(0);
  const update = (id, patch) => setDevices(devices.map((d) => d.id === id ? { ...d, ...patch } : d));
  const locked = (kind) => !!cap.poweredOn && !cap.hotAdd?.[kind];
  const add = (kind) => {
    const id = `new-${kind}-${++counter.current}`;
    const n = devices.filter((d) => d.kind === kind).length + 1;
    const dev = kind === "disk" ? { id, kind, name: `${l.disk} ${n}`, sizeGb: 16, provisioning: "thin", controller: cap.controllers?.[0] ?? "" } : kind === "nic" ? { id, kind, name: `${l.nic} ${n}`, network: cap.networks[0] ?? "", adapter: cap.adapters?.[0] ?? "", connected: true } : { id, kind, name: `${l.cdrom} ${n}`, connected: false };
    setDevices([...devices, dev]);
  };
  const errors = devices.map((d) => validateDevice(d, base.find((b) => b.id === d.id), cap, l));
  const invalid = errors.some((e) => Object.keys(e).length > 0);
  const diff = describeDiff(devices, base, l);
  const num = (d, field, text, value, err, disabled) => /* @__PURE__ */ jsx(Field, { label: text, error: err, htmlFor: `${d.id}-${field}`, children: /* @__PURE__ */ jsx(
    Input,
    {
      id: `${d.id}-${field}`,
      type: "number",
      value: Number.isNaN(value) ? "" : value,
      invalid: !!err,
      disabled,
      title: disabled ? l.hotAddDisabled : void 0,
      onChange: (e) => update(d.id, { [field]: e.target.valueAsNumber })
    }
  ) });
  const body = (d, e) => {
    switch (d.kind) {
      case "cpu":
        return /* @__PURE__ */ jsxs("div", { className: "grid gap-3 sm:grid-cols-3", children: [
          num(d, "count", l.cpuCount, d.count, e.count, locked("cpu")),
          num(d, "coresPerSocket", l.coresPerSocket, d.coresPerSocket, e.coresPerSocket, locked("cpu")),
          num(d, "reservationMhz", l.reservationMhz, d.reservationMhz, void 0)
        ] });
      case "memory":
        return /* @__PURE__ */ jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
          num(d, "sizeMb", l.memorySize, d.sizeMb, e.sizeMb, locked("memory")),
          num(d, "reservationMb", l.reservationMb, d.reservationMb, void 0)
        ] });
      case "disk":
        return /* @__PURE__ */ jsxs("div", { className: "grid gap-3 sm:grid-cols-3", children: [
          num(d, "sizeGb", l.diskSize, d.sizeGb, e.sizeGb),
          /* @__PURE__ */ jsx(Field, { label: l.provisioning, htmlFor: `${d.id}-prov`, children: /* @__PURE__ */ jsxs("select", { id: `${d.id}-prov`, className: "form-select", value: d.provisioning, onChange: (ev) => update(d.id, { provisioning: ev.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "thin", children: l.thin }),
            /* @__PURE__ */ jsx("option", { value: "thick-lazy", children: l.thickLazy }),
            /* @__PURE__ */ jsx("option", { value: "thick-eager", children: l.thickEager })
          ] }) }),
          /* @__PURE__ */ jsx(Field, { label: l.controller, htmlFor: `${d.id}-ctl`, children: /* @__PURE__ */ jsx("select", { id: `${d.id}-ctl`, className: "form-select", value: d.controller, onChange: (ev) => update(d.id, { controller: ev.target.value }), children: (cap.controllers ?? [d.controller]).map((c) => /* @__PURE__ */ jsx("option", { children: c }, c)) }) })
        ] });
      case "nic":
        return /* @__PURE__ */ jsxs("div", { className: "grid gap-3 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsx(Field, { label: l.network, error: e.network, htmlFor: `${d.id}-net`, children: /* @__PURE__ */ jsxs("select", { id: `${d.id}-net`, className: "form-select", "aria-invalid": !!e.network || void 0, value: d.network, onChange: (ev) => update(d.id, { network: ev.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "" }),
            cap.networks.map((n) => /* @__PURE__ */ jsx("option", { children: n }, n))
          ] }) }),
          /* @__PURE__ */ jsx(Field, { label: l.adapter, htmlFor: `${d.id}-ad`, children: /* @__PURE__ */ jsx("select", { id: `${d.id}-ad`, className: "form-select", value: d.adapter, onChange: (ev) => update(d.id, { adapter: ev.target.value }), children: (cap.adapters ?? [d.adapter]).map((a) => /* @__PURE__ */ jsx("option", { children: a }, a)) }) }),
          /* @__PURE__ */ jsx(Switch, { checked: d.connected, onChange: (ev) => update(d.id, { connected: ev.target.checked }), children: l.connected })
        ] });
      case "cdrom":
        return /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
          /* @__PURE__ */ jsxs("span", { className: "text-sm text-muted", children: [
            l.iso,
            ": ",
            /* @__PURE__ */ jsx("span", { className: "text-fg", children: d.iso ?? l.noIso })
          ] }),
          renderIsoPicker && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", onClick: () => setPickFor(d.id), children: l.chooseIso }),
          /* @__PURE__ */ jsx(Switch, { checked: d.connected, onChange: (ev) => update(d.id, { connected: ev.target.checked }), children: l.connected })
        ] });
    }
  };
  const addable = ["disk", "nic", "cdrom"];
  return /* @__PURE__ */ jsxs("section", { "aria-label": l.title, className: cn("grid gap-3", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("h3", { className: "text-sm font-semibold", children: l.title }),
      /* @__PURE__ */ jsxs(DropdownMenu, { children: [
        /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", leftIcon: /* @__PURE__ */ jsx(Plus, { "aria-hidden": true }), children: l.addDevice }) }),
        /* @__PURE__ */ jsx(DropdownMenuContent, { children: addable.map((k) => /* @__PURE__ */ jsx(DropdownMenuItem, { disabled: locked(k), title: locked(k) ? l.hotAddDisabled : void 0, onSelect: () => add(k), children: l[k] }, k)) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("ul", { className: "grid gap-2", children: devices.map((d, i) => /* @__PURE__ */ jsxs("li", { className: "relative rounded-md border border-line bg-surface", children: [
      /* @__PURE__ */ jsxs("details", { open: d.kind === "cpu" || d.kind === "memory" || d.id.startsWith("new-"), className: "group", children: [
        /* @__PURE__ */ jsxs("summary", { className: "flex cursor-pointer items-center gap-2 px-3 py-2 text-sm font-medium", children: [
          /* @__PURE__ */ jsx(ChevronRight, { className: "size-4 transition-transform group-open:rotate-90 rtl:-scale-x-100", "aria-hidden": true }),
          /* @__PURE__ */ jsx("span", { children: nameOf(d, l) }),
          Object.keys(errors[i]).length > 0 && /* @__PURE__ */ jsx(Badge, { tone: "danger", children: "!" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "border-t border-line p-3", children: body(d, errors[i]) })
      ] }),
      d.kind !== "cpu" && d.kind !== "memory" && /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          "aria-label": l.remove(nameOf(d, l)),
          disabled: locked(d.kind),
          title: locked(d.kind) ? l.hotAddDisabled : void 0,
          className: "absolute end-3 top-2 text-muted hover:text-danger disabled:opacity-40",
          onClick: () => setDevices(devices.filter((x) => x.id !== d.id)),
          children: /* @__PURE__ */ jsx(Trash2, { className: "size-4", "aria-hidden": true })
        }
      )
    ] }, d.id)) }),
    /* @__PURE__ */ jsxs("div", { className: "rounded-md border border-line bg-surface p-3", children: [
      /* @__PURE__ */ jsx("h4", { className: "mb-1 text-xs font-semibold text-muted uppercase", children: l.pendingChanges }),
      diff.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-subtle", children: l.noChanges }) : /* @__PURE__ */ jsx("ul", { "aria-label": l.pendingChanges, className: "list-disc ps-5 text-sm", children: diff.map((x) => /* @__PURE__ */ jsx("li", { children: x }, x)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
      /* @__PURE__ */ jsx(Button, { variant: "ghost", disabled: diff.length === 0, onClick: () => setDevices(base), children: l.discard }),
      /* @__PURE__ */ jsx(Button, { disabled: diff.length === 0 || invalid, onClick: () => onSave?.(devices), children: l.save })
    ] }),
    renderIsoPicker && /* @__PURE__ */ jsx(Dialog, { open: pickFor !== null, onOpenChange: (o) => !o && setPickFor(null), children: /* @__PURE__ */ jsx(DialogContent, { title: l.chooseIso, className: "w-[min(56rem,95vw)]", children: renderIsoPicker(
      (iso) => {
        if (pickFor) update(pickFor, { iso });
        setPickFor(null);
      },
      () => setPickFor(null)
    ) }) })
  ] });
}
const parentOf = (p) => p.lastIndexOf("/") <= 0 ? "/" : p.slice(0, p.lastIndexOf("/"));
const baseName = (p) => p.slice(p.lastIndexOf("/") + 1);
function DatastoreBrowser({
  entries,
  path: pathProp,
  defaultPath = "/",
  onPathChange,
  onLoadFolder,
  uploads = [],
  onUpload,
  onDownload,
  onCreateFolder,
  onDelete,
  select,
  accept,
  onSelect,
  onCancel,
  labels,
  className
}) {
  const { format, t: laf } = useLaf();
  const l = { ...laf.components.vsphereObjects.datastore, ...labels };
  const [path, setPath] = useControllableState({ value: pathProp, defaultValue: defaultPath, onChange: onPathChange });
  const [chosen, setChosen] = React.useState(null);
  const [toDelete, setToDelete] = React.useState(null);
  const [naming, setNaming] = React.useState(false);
  const [folderName, setFolderName] = React.useState("");
  const loaded = React.useRef(/* @__PURE__ */ new Set());
  const matches = (e) => e.type === "folder" || !accept || accept.some((a) => e.path.toLowerCase().endsWith(a.toLowerCase()));
  const children = React.useMemo(
    () => entries.filter((e) => parentOf(e.path) === path && e.path !== "/").sort((a, b) => a.type === b.type ? baseName(a.path).localeCompare(baseName(b.path)) : a.type === "folder" ? -1 : 1),
    [entries, path]
  );
  const nodes = React.useMemo(() => {
    const build = (parent) => entries.filter((e) => e.type === "folder" && parentOf(e.path) === parent && e.path !== "/").map((e) => {
      const kids = build(e.path);
      return { id: e.path, label: baseName(e.path), icon: /* @__PURE__ */ jsx(ObjectIcon, { kind: "folder" }), children: kids, hasChildren: !!onLoadFolder && kids.length === 0 };
    });
    return [{ id: "/", label: l.root, icon: /* @__PURE__ */ jsx(ObjectIcon, { kind: "datastore" }), children: build("/") }];
  }, [entries, onLoadFolder, l.root]);
  const load = async (p) => {
    if (!onLoadFolder || loaded.current.has(p)) return;
    loaded.current.add(p);
    await onLoadFolder(p);
  };
  const open = (p) => {
    setPath(p);
    setChosen(null);
    void load(p);
  };
  const crumbs = path === "/" ? [] : path.split("/").filter(Boolean);
  const chosenEntry = entries.find((e) => e.path === chosen);
  const canPick = select === "folder" ? true : !!chosenEntry && chosenEntry.type === "file";
  return /* @__PURE__ */ jsxs("div", { className: cn("grid gap-3", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxs("nav", { "aria-label": l.path, className: "flex min-w-0 flex-1 items-center gap-1 text-sm", children: [
        /* @__PURE__ */ jsx("button", { type: "button", className: "text-primary hover:underline", onClick: () => open("/"), children: l.root }),
        crumbs.map((c, i) => {
          const p = `/${crumbs.slice(0, i + 1).join("/")}`;
          return /* @__PURE__ */ jsxs(React.Fragment, { children: [
            /* @__PURE__ */ jsx(ChevronRight, { className: "size-3 text-subtle rtl:-scale-x-100", "aria-hidden": true }),
            /* @__PURE__ */ jsx("button", { type: "button", "aria-current": p === path ? "location" : void 0, className: cn("hover:underline", p === path ? "text-fg" : "text-primary"), onClick: () => open(p), children: c })
          ] }, p);
        })
      ] }),
      onCreateFolder && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", leftIcon: /* @__PURE__ */ jsx(FolderPlus, { "aria-hidden": true }), onClick: () => setNaming(true), children: l.newFolder })
    ] }),
    naming && /* @__PURE__ */ jsx(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          const n = folderName.trim();
          if (!n) return;
          onCreateFolder?.(n, path);
          setFolderName("");
          setNaming(false);
        },
        children: /* @__PURE__ */ jsx(
          Field,
          {
            label: l.folderName,
            htmlFor: "ds-new-folder",
            className: "mb-0",
            actions: /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(Button, { type: "submit", size: "sm", children: l.create }),
              /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", onClick: () => setNaming(false), children: l.cancel })
            ] }),
            children: /* @__PURE__ */ jsx(Input, { id: "ds-new-folder", autoFocus: true, value: folderName, onChange: (e) => setFolderName(e.target.value) })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-3 md:grid-cols-[14rem_1fr]", children: [
      /* @__PURE__ */ jsx("div", { className: "rounded-md border border-line bg-surface p-1", children: /* @__PURE__ */ jsx(
        TreeView,
        {
          label: l.tree,
          nodes,
          defaultExpanded: ["/"],
          selected: path,
          onSelect: (id) => open(id),
          loadChildren: onLoadFolder ? async (id) => load(id) : void 0,
          virtual: false
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "min-w-0 rounded-md border border-line bg-surface", children: [
        /* @__PURE__ */ jsxs("table", { role: "grid", "aria-label": l.files, className: "w-full text-sm", children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { className: "border-b border-line text-start text-xs text-muted", children: [
            /* @__PURE__ */ jsx("th", { scope: "col", className: "px-3 py-2 text-start font-medium", children: l.name }),
            /* @__PURE__ */ jsx("th", { scope: "col", className: "px-3 py-2 text-start font-medium", children: l.size }),
            /* @__PURE__ */ jsx("th", { scope: "col", className: "px-3 py-2 text-start font-medium", children: l.modified }),
            /* @__PURE__ */ jsx("th", { scope: "col", className: "w-20", children: /* @__PURE__ */ jsxs("span", { className: "sr-only", children: [
              l.download,
              " / ",
              l.delete
            ] }) })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: children.map((e) => {
            const ok = matches(e);
            const selectable = select === "folder" ? e.type === "folder" : select === "file" ? e.type === "file" && ok : false;
            return /* @__PURE__ */ jsxs(
              "tr",
              {
                tabIndex: 0,
                "aria-selected": select ? chosen === e.path : void 0,
                "aria-disabled": select && e.type === "file" && !ok ? true : void 0,
                className: cn("cursor-default border-b border-line outline-none last:border-0 hover:bg-surface-hover focus-visible:bg-surface-hover", chosen === e.path && "bg-primary-light", select && e.type === "file" && !ok && "opacity-40"),
                onClick: () => selectable && setChosen(e.path),
                onDoubleClick: () => e.type === "folder" ? open(e.path) : selectable && onSelect?.(e),
                onKeyDown: (ev) => {
                  if (ev.key === "Enter") {
                    if (e.type === "folder") open(e.path);
                    else if (selectable) onSelect?.(e);
                  } else if (ev.key === " " && selectable) {
                    ev.preventDefault();
                    setChosen(e.path);
                  }
                },
                children: [
                  /* @__PURE__ */ jsx("td", { role: "gridcell", className: "px-3 py-1.5", children: /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2", children: [
                    /* @__PURE__ */ jsx(ObjectIcon, { kind: e.type === "folder" ? "folder" : "template", label: e.type === "folder" ? l.folder : l.file }),
                    baseName(e.path)
                  ] }) }),
                  /* @__PURE__ */ jsx("td", { role: "gridcell", className: "px-3 py-1.5 text-muted tabular-nums", children: e.type === "file" && e.size !== void 0 ? format.bytes(e.size, { base: 1024 }) : "" }),
                  /* @__PURE__ */ jsx("td", { role: "gridcell", className: "px-3 py-1.5 text-muted", children: e.modified !== void 0 ? /* @__PURE__ */ jsx(RelativeTime, { value: e.modified }) : "" }),
                  /* @__PURE__ */ jsxs("td", { role: "gridcell", className: "px-3 py-1.5 text-end", children: [
                    !select && e.type === "file" && onDownload && /* @__PURE__ */ jsx("button", { type: "button", "aria-label": `${l.download}: ${baseName(e.path)}`, className: "me-2 text-muted hover:text-fg", onClick: (ev) => (ev.stopPropagation(), onDownload(e)), children: /* @__PURE__ */ jsx(Download, { className: "size-4", "aria-hidden": true }) }),
                    !select && onDelete && /* @__PURE__ */ jsx("button", { type: "button", "aria-label": `${l.delete}: ${baseName(e.path)}`, className: "text-muted hover:text-danger", onClick: (ev) => (ev.stopPropagation(), setToDelete(e)), children: /* @__PURE__ */ jsx(Trash2, { className: "size-4", "aria-hidden": true }) })
                  ] })
                ]
              },
              e.path
            );
          }) })
        ] }),
        children.length === 0 && /* @__PURE__ */ jsx("p", { className: "p-4 text-center text-sm text-subtle", children: l.empty })
      ] })
    ] }),
    onUpload && !select && /* @__PURE__ */ jsx(FileDropzone, { files: uploads, onFiles: (f) => onUpload(f, path), label: l.upload }),
    select && /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
      onCancel && /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: onCancel, children: l.cancel }),
      /* @__PURE__ */ jsx(
        Button,
        {
          disabled: !canPick,
          onClick: () => {
            const target = select === "folder" ? chosenEntry ?? entries.find((e) => e.path === path) ?? { path, type: "folder" } : chosenEntry;
            if (target) onSelect?.(target);
          },
          children: l.select
        }
      )
    ] }),
    /* @__PURE__ */ jsx(
      ConfirmDialog,
      {
        open: toDelete !== null,
        onOpenChange: (o) => !o && setToDelete(null),
        title: l.deleteTitle,
        description: toDelete ? l.deleteDescription(baseName(toDelete.path)) : "",
        confirmLabel: l.delete,
        onConfirm: () => {
          if (toDelete) onDelete?.(toDelete);
          setToDelete(null);
        }
      }
    )
  ] });
}
function PermissionAssignDialog({ open, onOpenChange, principals, roles, objectPath, defaultRoleId, defaultPropagate = true, onAssign, labels }) {
  const { t: laf } = useLaf();
  const l = { ...laf.components.vsphereObjects.permission, ...labels };
  const [principal, setPrincipal] = React.useState([]);
  const [roleId, setRoleId] = React.useState(defaultRoleId ?? roles[0]?.id ?? "");
  const [propagate, setPropagate] = React.useState(defaultPropagate);
  const [pending, setPending] = React.useState(false);
  React.useEffect(() => {
    if (open) {
      setPrincipal([]);
      setRoleId(defaultRoleId ?? roles[0]?.id ?? "");
      setPropagate(defaultPropagate);
    }
  }, [open, defaultRoleId, defaultPropagate, roles]);
  const role = roles.find((r) => r.id === roleId);
  const submit = async () => {
    if (!principal[0] || !roleId) return;
    setPending(true);
    try {
      await onAssign({ principal: principal[0], roleId, propagate });
      onOpenChange(false);
    } finally {
      setPending(false);
    }
  };
  return /* @__PURE__ */ jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsx(
    DialogContent,
    {
      title: l.title,
      footer: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: () => onOpenChange(false), children: l.cancel }),
        /* @__PURE__ */ jsx(Button, { loading: pending, disabled: !principal[0] || !roleId, onClick: submit, children: l.assign })
      ] }),
      children: /* @__PURE__ */ jsxs("div", { className: "grid gap-4", children: [
        /* @__PURE__ */ jsx(Field, { label: l.object, htmlFor: "perm-object", children: /* @__PURE__ */ jsx(Input, { id: "perm-object", readOnly: true, value: objectPath }) }),
        /* @__PURE__ */ jsxs("div", { className: "grid gap-1", children: [
          /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: l.principal }),
          /* @__PURE__ */ jsx(Combobox, { label: l.principal, options: principals, value: principal, onChange: setPrincipal })
        ] }),
        /* @__PURE__ */ jsx(Field, { label: l.role, htmlFor: "perm-role", hint: role?.description, children: /* @__PURE__ */ jsx("select", { id: "perm-role", className: "form-select", value: roleId, onChange: (e) => setRoleId(e.target.value), children: roles.map((r) => /* @__PURE__ */ jsx("option", { value: r.id, children: r.name }, r.id)) }) }),
        /* @__PURE__ */ jsx(Switch, { checked: propagate, onChange: (e) => setPropagate(e.target.checked), children: l.propagate })
      ] })
    }
  ) });
}
function SnapshotTree({ snapshots, currentId, onTake, onRevert, onDelete, onDeleteChildren, needsConsolidation, onConsolidate, labels, className }) {
  const { format, t: laf } = useLaf();
  const l = { ...laf.components.vsphereObjects.snapshots, ...labels };
  const [selected, setSelected] = React.useState();
  const [confirm, setConfirm] = React.useState(null);
  const index = React.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    const walk = (n) => (m.set(n.id, n), n.children?.forEach(walk));
    snapshots.forEach(walk);
    return m;
  }, [snapshots]);
  const toNode = (s) => ({
    id: s.id,
    textValue: s.name,
    icon: /* @__PURE__ */ jsx(ObjectIcon, { kind: "snapshot" }),
    label: /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("span", { children: s.name }),
      /* @__PURE__ */ jsx("span", { className: "text-xs text-muted", children: /* @__PURE__ */ jsx(RelativeTime, { value: s.createdAt }) }),
      s.sizeBytes !== void 0 && /* @__PURE__ */ jsx("span", { className: "text-xs text-muted", children: format.bytes(s.sizeBytes, { base: 1024 }) }),
      s.id === currentId && /* @__PURE__ */ jsx(Badge, { tone: "primary", children: l.youAreHere })
    ] }),
    children: s.children?.map(toNode)
  });
  const nodes = React.useMemo(() => snapshots.map(toNode), [snapshots, currentId, format]);
  const allIds = React.useMemo(() => [...index.keys()], [index]);
  const sel = selected ? index.get(selected) : void 0;
  const confirmText = confirm ? (confirm.kind === "revert" ? l.confirmRevert : confirm.kind === "delete" ? l.confirmDelete : l.confirmDeleteChildren)(confirm.node.name) : "";
  return /* @__PURE__ */ jsxs("div", { className: cn("grid gap-3", className), children: [
    needsConsolidation && /* @__PURE__ */ jsx(Banner, { tone: "warn", action: onConsolidate && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", onClick: onConsolidate, children: l.consolidate }), children: l.consolidationNeeded }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2", children: [
      onTake && /* @__PURE__ */ jsx(Button, { size: "sm", onClick: onTake, children: l.take }),
      /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", disabled: !sel, onClick: () => sel && setConfirm({ kind: "revert", node: sel }), children: l.revert }),
      /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", disabled: !sel, onClick: () => sel && setConfirm({ kind: "delete", node: sel }), children: l.delete }),
      /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", disabled: !sel?.children?.length, onClick: () => sel && setConfirm({ kind: "children", node: sel }), children: l.deleteChildren })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "rounded-md border border-line bg-surface p-1", children: /* @__PURE__ */ jsx(TreeView, { label: l.tree, nodes, defaultExpanded: allIds, selected, onSelectedChange: (ids) => setSelected(ids[0]), virtual: false }) }),
    /* @__PURE__ */ jsx(
      ConfirmDialog,
      {
        open: confirm !== null,
        onOpenChange: (o) => !o && setConfirm(null),
        title: confirm ? l[confirm.kind === "children" ? "deleteChildren" : confirm.kind] : "",
        description: confirmText,
        confirmLabel: confirm ? l[confirm.kind === "children" ? "deleteChildren" : confirm.kind] : "",
        cancelLabel: l.cancel,
        onConfirm: () => {
          if (confirm?.kind === "revert") onRevert?.(confirm.node.id);
          else if (confirm?.kind === "delete") onDelete?.(confirm.node.id);
          else if (confirm) onDeleteChildren?.(confirm.node.id);
          setConfirm(null);
        }
      }
    )
  ] });
}
const sevTone = { info: "primary", warning: "warn", error: "danger" };
function EventConsole({ events, liveTail: liveProp, onLiveTailChange, labels, className }) {
  const { t: laf } = useLaf();
  const l = { ...laf.components.vsphereObjects.events, ...labels };
  const [live, setLive] = useControllableState({ value: liveProp, defaultValue: false, onChange: onLiveTailChange });
  const [query, setQuery] = React.useState("");
  const [sev, setSev] = React.useState("all");
  const [open, setOpen] = React.useState(null);
  const rows = React.useMemo(() => {
    const q = query.toLowerCase();
    return events.filter((e) => (sev === "all" || e.severity === sev) && (!q || [e.message, e.source, e.user].some((v) => v?.toLowerCase().includes(q)))).sort((a, b) => +new Date(b.time) - +new Date(a.time));
  }, [events, query, sev]);
  return /* @__PURE__ */ jsxs("section", { "aria-label": l.title, className: cn("grid gap-3", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsx(Input, { type: "search", className: "max-w-xs", "aria-label": l.search, placeholder: `${l.search}\u2026`, value: query, onChange: (e) => setQuery(e.target.value) }),
      /* @__PURE__ */ jsxs("select", { "aria-label": l.severity, className: "form-select w-auto", value: sev, onChange: (e) => setSev(e.target.value), children: [
        /* @__PURE__ */ jsx("option", { value: "all", children: l.all }),
        /* @__PURE__ */ jsx("option", { value: "info", children: l.info }),
        /* @__PURE__ */ jsx("option", { value: "warning", children: l.warning }),
        /* @__PURE__ */ jsx("option", { value: "error", children: l.error })
      ] }),
      /* @__PURE__ */ jsx(Switch, { className: "ms-auto", checked: live, onChange: (e) => setLive(e.target.checked), children: l.liveTail })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "overflow-auto rounded-md border border-line bg-surface", children: [
      /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { className: "border-b border-line text-xs text-muted", children: [
          /* @__PURE__ */ jsx("th", { scope: "col", className: "px-3 py-2 text-start font-medium", children: l.severity }),
          /* @__PURE__ */ jsx("th", { scope: "col", className: "px-3 py-2 text-start font-medium", children: l.time }),
          /* @__PURE__ */ jsx("th", { scope: "col", className: "px-3 py-2 text-start font-medium", children: l.message }),
          /* @__PURE__ */ jsx("th", { scope: "col", className: "px-3 py-2 text-start font-medium", children: l.source }),
          /* @__PURE__ */ jsx("th", { scope: "col", className: "px-3 py-2 text-start font-medium", children: l.user })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { "aria-live": live ? "polite" : "off", children: rows.map((e) => /* @__PURE__ */ jsxs(
          "tr",
          {
            tabIndex: 0,
            className: "cursor-pointer border-b border-line outline-none last:border-0 hover:bg-surface-hover focus-visible:bg-surface-hover",
            onClick: () => setOpen(e),
            onKeyDown: (ev) => ev.key === "Enter" && setOpen(e),
            children: [
              /* @__PURE__ */ jsx("td", { className: "px-3 py-1.5", children: /* @__PURE__ */ jsx(StatusDot, { tone: sevTone[e.severity], label: l[e.severity] }) }),
              /* @__PURE__ */ jsx("td", { className: "px-3 py-1.5 whitespace-nowrap text-muted", children: /* @__PURE__ */ jsx(RelativeTime, { value: e.time }) }),
              /* @__PURE__ */ jsx("td", { className: "px-3 py-1.5", children: e.message }),
              /* @__PURE__ */ jsx("td", { className: "px-3 py-1.5 text-muted", children: e.source }),
              /* @__PURE__ */ jsx("td", { className: "px-3 py-1.5 text-muted", children: e.user })
            ]
          },
          e.id
        )) })
      ] }),
      rows.length === 0 && /* @__PURE__ */ jsx("p", { className: "p-4 text-center text-sm text-subtle", children: l.empty })
    ] }),
    /* @__PURE__ */ jsx(Drawer, { open: open !== null, onOpenChange: (o) => !o && setOpen(null), children: /* @__PURE__ */ jsx(DrawerContent, { title: l.details, description: open?.message, children: open && /* @__PURE__ */ jsxs("dl", { className: "grid gap-2 text-sm", children: [
      /* @__PURE__ */ jsx("dt", { className: "text-muted", children: l.severity }),
      /* @__PURE__ */ jsx("dd", { children: l[open.severity] }),
      /* @__PURE__ */ jsx("dt", { className: "text-muted", children: l.time }),
      /* @__PURE__ */ jsx("dd", { children: new Date(open.time).toISOString() }),
      open.source && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("dt", { className: "text-muted", children: l.source }),
        /* @__PURE__ */ jsx("dd", { children: open.source })
      ] }),
      open.user && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("dt", { className: "text-muted", children: l.user }),
        /* @__PURE__ */ jsx("dd", { children: open.user })
      ] }),
      open.details && /* @__PURE__ */ jsx("pre", { className: "overflow-auto rounded-sm bg-black/30 p-2 font-mono text-xs", children: open.details })
    ] }) }) })
  ] });
}
export {
  ConsoleFrame,
  DatastoreBrowser,
  EventConsole,
  HardwareEditor,
  PermissionAssignDialog,
  SnapshotTree
};
//# sourceMappingURL=vsphere-objects.js.map