"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import {
  AppWindow,
  Cable,
  Camera,
  GitBranch,
  Globe,
  Inbox,
  KeyRound,
  ListOrdered,
  Mail,
  ShieldCheck,
  CircleDot,
  CircleX,
  Moon,
  Zap,
  Database,
  Folder,
  FolderKanban,
  Layers,
  Network,
  Package,
  Pause,
  Play,
  Router,
  Square,
  TriangleAlert,
  Unplug,
  User,
  Users,
  Waypoints,
  Wrench,
  HardDrive
} from "lucide-react";
import { cn } from "../cn.js";
import { useLaf } from "../i18n.js";
import { ClusterGlyph, DatacenterGlyph, ServerGlyph, TemplateGlyph, VmGlyph } from "./object-glyphs.js";
import {
  DiskArrayGlyph,
  FirewallGlyph,
  HddGlyph,
  IscsiGlyph,
  LoadBalancerGlyph,
  LunGlyph,
  NasGlyph,
  NvmeGlyph,
  RaidGlyph,
  RouterGlyph,
  SanGlyph,
  SsdGlyph,
  UplinkGlyph,
  VdiskGlyph,
  VlanGlyph,
  VnicGlyph,
  VolumeGlyph,
  VSwitchGlyph
} from "./storage-glyphs.js";
const objectStates = ["running", "paused", "stopped", "crashed", "hibernated", "maintenance", "error", "warning", "disconnected"];
const baseKinds = {
  datacenter: DatacenterGlyph,
  cluster: ClusterGlyph,
  host: ServerGlyph,
  vm: VmGlyph,
  template: TemplateGlyph,
  vapp: Package,
  folder: Folder,
  "resource-pool": Layers,
  datastore: Database,
  "datastore-cluster": HardDrive,
  network: Network,
  dvswitch: Router,
  portgroup: Waypoints,
  snapshot: Camera,
  user: User,
  group: Users,
  client: AppWindow,
  issue: CircleDot,
  project: FolderKanban,
  mailbox: Mail,
  "shared-mailbox": Inbox,
  domain: Globe,
  "mail-queue": ListOrdered,
  repository: GitBranch,
  token: KeyRound,
  policy: ShieldCheck,
  ssd: SsdGlyph,
  hdd: HddGlyph,
  nvme: NvmeGlyph,
  iscsi: IscsiGlyph,
  san: SanGlyph,
  nas: NasGlyph,
  vdisk: VdiskGlyph,
  raid: RaidGlyph,
  "disk-array": DiskArrayGlyph,
  lun: LunGlyph,
  volume: VolumeGlyph,
  vswitch: VSwitchGlyph,
  vnic: VnicGlyph,
  vlan: VlanGlyph,
  firewall: FirewallGlyph,
  "load-balancer": LoadBalancerGlyph,
  router: RouterGlyph,
  uplink: UplinkGlyph
};
const custom = /* @__PURE__ */ new Map();
function registerObjectKind(kind, icon) {
  custom.set(kind, icon);
}
const running = { Icon: Play, tone: "text-ok", fill: "bg-ok", text: "stateRunning", base: "normal" };
const paused = { Icon: Pause, tone: "text-warn", fill: "bg-warn", text: "statePaused", base: "normal" };
const stopped = { Icon: Square, tone: "text-subtle", fill: "bg-muted", text: "stateStopped", base: "dim" };
const objectStateMeta = {
  running,
  on: { ...running, text: "stateOn" },
  paused,
  suspended: { ...paused, text: "stateSuspended" },
  stopped,
  off: { ...stopped, text: "stateOff" },
  crashed: { Icon: Zap, tone: "text-danger", fill: "bg-danger", text: "stateCrashed", base: "danger" },
  hibernated: { Icon: Moon, tone: "text-primary", fill: "bg-primary", text: "stateHibernated", base: "faded" },
  maintenance: { Icon: Wrench, tone: "text-primary", fill: "bg-primary", text: "stateMaintenance", base: "normal" },
  disconnected: { Icon: Unplug, tone: "text-muted", fill: "bg-muted", text: "stateDisconnected", base: "faded" },
  warning: { Icon: TriangleAlert, tone: "text-warn", fill: "bg-warn", text: "stateWarning", base: "normal" },
  error: { Icon: CircleX, tone: "text-danger", fill: "bg-danger", text: "stateError", base: "normal" }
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
  return /* @__PURE__ */ jsx(
    m.Icon,
    {
      "aria-hidden": true,
      "data-badge": state,
      width: size,
      height: size,
      strokeWidth: 2.75,
      fill: filled ? "currentColor" : "none",
      className: cn("absolute", m.tone, className)
    }
  );
}
function ObjectIcon({ kind, state, overlay, size = 16, label, className }) {
  const { t } = useLaf();
  const Icon = custom.get(kind) ?? baseKinds[kind] ?? Cable;
  const meta = state ? objectStateMeta[state] : void 0;
  const stateText = [state, overlay].filter((x) => !!x).map((x) => t[objectStateMeta[x].text]).join(", ");
  const name = [label, stateText].filter(Boolean).join(", ");
  const px = size === 20 ? 20 : 16;
  return /* @__PURE__ */ jsxs(
    "span",
    {
      "data-kind": kind,
      "data-state": state,
      "data-overlay": overlay,
      role: name ? "img" : void 0,
      "aria-label": name || void 0,
      "aria-hidden": name ? void 0 : true,
      className: cn("relative inline-flex shrink-0 items-center justify-center", meta ? baseTone[meta.base] : "text-muted", className),
      style: { width: px, height: px },
      children: [
        /* @__PURE__ */ jsx(Icon, { width: px, height: px, "aria-hidden": true, className: meta?.base === "dim" ? "opacity-70" : meta?.base === "faded" ? "opacity-50" : void 0 }),
        state && /* @__PURE__ */ jsx(StateBadge, { state, px, className: "-end-1 -bottom-1" }),
        overlay && /* @__PURE__ */ jsx(StateBadge, { state: overlay, px, className: "-end-1 -top-1" })
      ]
    }
  );
}
const objectKinds = Object.keys(baseKinds);
export {
  ObjectIcon,
  StateBadge,
  objectKinds,
  objectStateMeta,
  objectStates,
  registerObjectKind
};
//# sourceMappingURL=object-icon.js.map