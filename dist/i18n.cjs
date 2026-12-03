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
var i18n_exports = {};
__export(i18n_exports, {
  LafProvider: () => LafProvider,
  en: () => en,
  useLaf: () => useLaf,
  useLafDefaults: () => useLafDefaults,
  usePortalContainer: () => usePortalContainer
});
module.exports = __toCommonJS(i18n_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_foundation_format = require("./foundation-format.cjs");
const en = {
  components: {},
  close: "Close",
  noResults: "No results",
  loading: "Loading",
  search: "Search",
  commandPalette: "Command palette",
  command: "Command",
  commandPlaceholder: "Type a command\u2026",
  searchUsers: "Search users\u2026",
  users: "Users",
  showPassword: "Show password",
  hidePassword: "Hide password",
  capsLock: "Caps Lock is on",
  copy: "Copy",
  copied: "Copied",
  removeItem: (name) => `Remove ${name}`,
  removeRow: (n) => `Remove row ${n}`,
  previousMonth: "Previous month",
  nextMonth: "Next month",
  pagination: "Pagination",
  previousPage: "Previous page",
  nextPage: "Next page",
  showing: (from, to, total) => `Showing ${from}\u2013${to} of ${total}`,
  pageOf: (page, count) => `Page ${page} of ${count}`,
  selectAllRows: "Select all rows",
  selectRow: "Select row",
  acknowledge: "Acknowledge",
  unsupportedType: (n) => `${n} file(s) have an unsupported type`,
  exceedsSize: (n) => `${n} file(s) exceed the size limit`,
  autoRefresh: "Auto refresh",
  oneTimeCode: "One-time code",
  copyCode: "Copy code",
  language: "Language",
  chooseDate: "Choose date",
  datePlaceholder: "yyyy-mm-dd",
  weekdaysShort: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
  breadcrumb: "Breadcrumb",
  showHiddenLevels: (n) => `Show ${n} hidden levels`,
  dismiss: "Dismiss",
  resizePanels: "Resize panels",
  increase: (l) => `Increase ${l}`,
  decrease: (l) => `Decrease ${l}`,
  unitOf: (l) => `${l} unit`,
  value: "Value",
  add: "Add",
  key: "Key",
  duplicateKey: "Duplicate key",
  timeRange: "Time range",
  off: "off",
  wrap: "Wrap",
  noLines: "No lines",
  tenant: "Tenant",
  permission: "Permission",
  passwordStrength: ["Very weak", "Weak", "Fair", "Good", "Strong"],
  passwordMismatch: "Passwords do not match",
  cancel: "Cancel",
  retry: "Retry",
  typeToConfirm: "Type to confirm",
  nothingHere: "Nothing here",
  noRecentTasks: "No recent tasks",
  recentTasks: "Recent tasks",
  signOut: "Sign out",
  dropFiles: "Drop files here or click to browse",
  noActiveAlarms: "No active alarms",
  vsCollapsePane: "Collapse pane",
  vsExpandPane: "Expand pane",
  vsSummary: "Summary",
  vsMonitor: "Monitor",
  vsConfigure: "Configure",
  vsUsed: "used",
  vsReserved: "reserved",
  vsFree: "free",
  vsCapacity: "capacity",
  vsFilterAll: "All",
  vsFilterMine: "Mine",
  vsStatusFilter: "Status",
  vsDetails: "Details",
  vsResetAlarm: "Reset to green",
  vsSelectAlarm: "Select alarm",
  vsAcknowledgeSelected: "Acknowledge selected",
  vsOpenTarget: "Open target",
  vsInventoryTree: "Inventory",
  vsRecentTasks: "Recent tasks",
  vsSelectAllAlarms: "Select all alarms",
  vsDuration: "Duration",
  fixFollowing: "Fix the following",
  moreTabs: "More tabs",
  next: "Next",
  back: "Back",
  finish: "Finish",
  minimum: "minimum",
  maximum: "maximum",
  edit: "Edit",
  stateOn: "Powered on",
  stateOff: "Powered off",
  stateSuspended: "Suspended",
  stateMaintenance: "In maintenance",
  stateDisconnected: "Disconnected",
  stateWarning: "Warning",
  stateError: "Error",
  stateRunning: "Running",
  statePaused: "Paused",
  stateStopped: "Stopped",
  stateCrashed: "Crashed",
  stateHibernated: "Hibernated",
  mfaMethod: "Choose method",
  mfaScan: "Scan code",
  mfaVerify: "Verify",
  mfaRecovery: "Recovery codes",
  mfaTotp: "Authenticator app",
  mfaPasskey: "Passkey",
  mfaInvalid: "That code is not valid. Try again.",
  mfaPasskeyWaiting: "Waiting for your authenticator\u2026",
  mfaPasskeyFailed: "Passkey registration failed.",
  mfaStored: "I stored these codes",
  manualSecret: "Manual secret",
  addedToApp: "I added it to my app",
  editorWrite: "Write",
  editorPreview: "Preview",
  editorToolbar: "Formatting",
  editorBold: "Bold",
  editorItalic: "Italic",
  editorCode: "Code",
  editorLink: "Link",
  editorList: "Bulleted list",
  editorTaskList: "Task list",
  editorQuote: "Quote",
  editorUploading: "Uploading",
  editorNothingToPreview: "Nothing to preview",
  editorMentions: "Suggestions",
  editorCodeEditor: "Code editor",
  editorMarkdownEditor: "Markdown editor",
  editorProblem: "Problem",
  recent: "Recent",
  shortcuts: "Keyboard shortcuts",
  noShortcuts: "No shortcuts registered",
  dragHandle: (name) => `Drag ${name}`,
  dndInstructions: "Press Space to lift, arrow keys to move, Space to drop, Escape to cancel.",
  dndLifted: (name, pos, total) => `Picked up ${name}, position ${pos} of ${total}.`,
  dndMoved: (name, pos, total) => `${name} moved to position ${pos} of ${total}.`,
  dndMovedTo: (name, column, pos, total) => `${name} moved to ${column}, position ${pos} of ${total}.`,
  dndDropped: (name, pos, total) => `${name} dropped at position ${pos} of ${total}.`,
  dndDroppedTo: (name, column, pos, total) => `${name} dropped in ${column}, position ${pos} of ${total}.`,
  dndCancelled: (name) => `Move of ${name} cancelled.`,
  wipLimit: (count, limit) => `${count} of ${limit} (limit)`,
  emptyColumn: "No cards",
  customRange: "Custom\u2026",
  rangeFrom: "From",
  rangeTo: "To",
  applyRange: "Apply",
  timeOfDay: "Time"
};
const browserTimeZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
};
const defaultValue = { locale: "en", timeZone: /* @__PURE__ */ browserTimeZone(), t: en, format: /* @__PURE__ */ (0, import_foundation_format.createFormatters)({ locale: "en" }) };
const LafContext = React.createContext(defaultValue);
function LafProvider({
  locale = "en",
  messages,
  timeZone,
  portalContainer,
  children
}) {
  const value = React.useMemo(() => {
    const tz = timeZone ?? browserTimeZone();
    return { locale, timeZone: tz, t: { ...en, ...messages }, format: (0, import_foundation_format.createFormatters)({ locale, timeZone: tz }), portalContainer };
  }, [locale, messages, timeZone, portalContainer]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LafContext.Provider, { value, children });
}
function useLaf() {
  return React.useContext(LafContext);
}
function useLafDefaults(defaults) {
  const ctx = useLaf();
  const over = ctx.t.components;
  return React.useMemo(() => {
    const components = {};
    for (const [group, sets] of Object.entries(defaults)) {
      const o = over[group];
      components[group] = Object.fromEntries(Object.entries(sets).map(([k, v]) => [k, v !== null && typeof v === "object" ? { ...v, ...o?.[k] } : o?.[k] ?? v]));
    }
    return { ...ctx, t: { ...ctx.t, components } };
  }, [ctx, over, defaults]);
}
function usePortalContainer() {
  return React.useContext(LafContext).portalContainer;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  LafProvider,
  en,
  useLaf,
  useLafDefaults,
  usePortalContainer
});
//# sourceMappingURL=i18n.cjs.map