"use strict";
"use client";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var object_icon_exports = {};
__export(object_icon_exports, {
  ObjectIcon: () => ObjectIcon,
  StateBadge: () => StateBadge,
  objectKinds: () => objectKinds,
  objectStateMeta: () => objectStateMeta,
  objectStates: () => objectStates,
  registerObjectKind: () => registerObjectKind
});
module.exports = __toCommonJS(object_icon_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_object_glyphs = require("./object-glyphs.cjs");
var import_storage_glyphs = require("./storage-glyphs.cjs");
const objectStates = ["running", "paused", "stopped", "crashed", "hibernated", "maintenance", "error", "warning", "disconnected"];
const baseKinds = {
  datacenter: import_object_glyphs.DatacenterGlyph,
  cluster: import_object_glyphs.ClusterGlyph,
  host: import_object_glyphs.ServerGlyph,
  vm: import_object_glyphs.VmGlyph,
  template: import_object_glyphs.TemplateGlyph,
  vapp: import_lucide_react.Package,
  folder: import_lucide_react.Folder,
  "resource-pool": import_lucide_react.Layers,
  datastore: import_lucide_react.Database,
  "datastore-cluster": import_lucide_react.HardDrive,
  network: import_lucide_react.Network,
  dvswitch: import_lucide_react.Router,
  portgroup: import_lucide_react.Waypoints,
  snapshot: import_lucide_react.Camera,
  user: import_lucide_react.User,
  group: import_lucide_react.Users,
  client: import_lucide_react.AppWindow,
  issue: import_lucide_react.CircleDot,
  project: import_lucide_react.FolderKanban,
  mailbox: import_lucide_react.Mail,
  "shared-mailbox": import_lucide_react.Inbox,
  domain: import_lucide_react.Globe,
  "mail-queue": import_lucide_react.ListOrdered,
  repository: import_lucide_react.GitBranch,
  token: import_lucide_react.KeyRound,
  policy: import_lucide_react.ShieldCheck,
  ssd: import_storage_glyphs.SsdGlyph,
  hdd: import_storage_glyphs.HddGlyph,
  nvme: import_storage_glyphs.NvmeGlyph,
  iscsi: import_storage_glyphs.IscsiGlyph,
  san: import_storage_glyphs.SanGlyph,
  nas: import_storage_glyphs.NasGlyph,
  vdisk: import_storage_glyphs.VdiskGlyph,
  raid: import_storage_glyphs.RaidGlyph,
  "disk-array": import_storage_glyphs.DiskArrayGlyph,
  lun: import_storage_glyphs.LunGlyph,
  volume: import_storage_glyphs.VolumeGlyph,
  vswitch: import_storage_glyphs.VSwitchGlyph,
  vnic: import_storage_glyphs.VnicGlyph,
  vlan: import_storage_glyphs.VlanGlyph,
  firewall: import_storage_glyphs.FirewallGlyph,
  "load-balancer": import_storage_glyphs.LoadBalancerGlyph,
  router: import_storage_glyphs.RouterGlyph,
  uplink: import_storage_glyphs.UplinkGlyph
};
const custom = /* @__PURE__ */ new Map();
function registerObjectKind(kind, icon) {
  custom.set(kind, icon);
}
const running = { Icon: import_lucide_react.Play, tone: "text-ok", fill: "bg-ok", text: "stateRunning", base: "normal" };
const paused = { Icon: import_lucide_react.Pause, tone: "text-warn", fill: "bg-warn", text: "statePaused", base: "normal" };
const stopped = { Icon: import_lucide_react.Square, tone: "text-subtle", fill: "bg-muted", text: "stateStopped", base: "dim" };
const objectStateMeta = {
  running,
  on: { ...running, text: "stateOn" },
  paused,
  suspended: { ...paused, text: "stateSuspended" },
  stopped,
  off: { ...stopped, text: "stateOff" },
  crashed: { Icon: import_lucide_react.Zap, tone: "text-danger", fill: "bg-danger", text: "stateCrashed", base: "danger" },
  hibernated: { Icon: import_lucide_react.Moon, tone: "text-primary", fill: "bg-primary", text: "stateHibernated", base: "faded" },
  maintenance: { Icon: import_lucide_react.Wrench, tone: "text-primary", fill: "bg-primary", text: "stateMaintenance", base: "normal" },
  disconnected: { Icon: import_lucide_react.Unplug, tone: "text-muted", fill: "bg-muted", text: "stateDisconnected", base: "faded" },
  warning: { Icon: import_lucide_react.TriangleAlert, tone: "text-warn", fill: "bg-warn", text: "stateWarning", base: "normal" },
  error: { Icon: import_lucide_react.CircleX, tone: "text-danger", fill: "bg-danger", text: "stateError", base: "normal" }
};
const baseTone = {
  normal: "text-muted",
  dim: "text-subtle",
  faded: "text-subtle",
  danger: "text-danger"
};
function StateBadge({ state, px, className }) {
  const m = objectStateMeta[state];
  const size = Math.round(px * 0.8);
  const filled = state === "running" || state === "on" || state === "crashed";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    m.Icon,
    {
      "aria-hidden": true,
      "data-badge": state,
      width: size,
      height: size,
      strokeWidth: 2.75,
      fill: filled ? "currentColor" : "none",
      className: (0, import_cn.cn)("absolute", m.tone, className)
    }
  );
}
function ObjectIcon({ kind, state, overlay, size = 16, label, className }) {
  const { t } = (0, import_i18n.useLaf)();
  const Icon = custom.get(kind) ?? baseKinds[kind] ?? import_lucide_react.Cable;
  const meta = state ? objectStateMeta[state] : void 0;
  const stateText = [state, overlay].filter((x) => !!x).map((x) => t[objectStateMeta[x].text]).join(", ");
  const name = [label, stateText].filter(Boolean).join(", ");
  const px = size === 20 ? 20 : 16;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "span",
    {
      "data-kind": kind,
      "data-state": state,
      "data-overlay": overlay,
      role: name ? "img" : void 0,
      "aria-label": name || void 0,
      "aria-hidden": name ? void 0 : true,
      className: (0, import_cn.cn)("relative inline-flex shrink-0 items-center justify-center", meta ? baseTone[meta.base] : "text-muted", className),
      style: { width: px, height: px },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { width: px, height: px, "aria-hidden": true, className: meta?.base === "dim" ? "opacity-70" : meta?.base === "faded" ? "opacity-50" : void 0 }),
        state && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateBadge, { state, px, className: "-end-1 -bottom-1" }),
        overlay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateBadge, { state: overlay, px, className: "-end-1 -top-1" })
      ]
    }
  );
}
const objectKinds = Object.keys(baseKinds);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ObjectIcon,
  StateBadge,
  objectKinds,
  objectStateMeta,
  objectStates,
  registerObjectKind
});
//# sourceMappingURL=object-icon.cjs.map