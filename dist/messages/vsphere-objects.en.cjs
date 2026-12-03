"use strict";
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
var vsphere_objects_en_exports = {};
__export(vsphere_objects_en_exports, {
  vsphereObjectsEn: () => vsphereObjectsEn
});
module.exports = __toCommonJS(vsphere_objects_en_exports);
const vsphereObjectsEn = {
  console: {
    console: "Console",
    sendCad: "Send Ctrl+Alt+Del",
    keys: "Send keys",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    fit: "Fit to window",
    actual: "Actual size (1:1)",
    screenshot: "Screenshot",
    disconnect: "Disconnect",
    reconnect: "Reconnect",
    connecting: "Connecting\u2026",
    connected: "Connected",
    disconnected: "Disconnected",
    error: "Connection error",
    releaseHint: "Press Ctrl+Alt to release"
  },
  hardware: {
    title: "Virtual hardware",
    cpu: "CPU",
    memory: "Memory",
    disk: "Hard disk",
    nic: "Network adapter",
    cdrom: "CD/DVD drive",
    cpuCount: "CPU count",
    coresPerSocket: "Cores per socket",
    reservationMhz: "Reservation (MHz)",
    memorySize: "Memory size (MB)",
    reservationMb: "Reservation (MB)",
    diskSize: "Size (GB)",
    provisioning: "Provisioning",
    thin: "Thin",
    thickLazy: "Thick, lazily zeroed",
    thickEager: "Thick, eagerly zeroed",
    controller: "Controller",
    network: "Network",
    adapter: "Adapter type",
    connected: "Connected",
    iso: "ISO image",
    noIso: "Client device",
    chooseIso: "Choose ISO\u2026",
    addDevice: "Add device",
    remove: (n) => `Remove ${n}`,
    hotAddDisabled: "Cannot be changed while the VM is powered on",
    pendingChanges: "Pending changes",
    noChanges: "No pending changes",
    save: "Save",
    discard: "Discard",
    errCpu: "Between 1 and the host maximum",
    errCores: "Must divide the CPU count",
    errMemory: "Multiple of 4 MB, at least 4",
    errDisk: "At least 1 GB",
    errShrink: "A disk cannot be shrunk",
    errNetwork: "Select a network",
    added: "Added",
    removed: "Removed",
    changed: (f, a, b) => `${f}: ${a} \u2192 ${b}`
  },
  datastore: {
    tree: "Folders",
    files: "Files",
    path: "Path",
    name: "Name",
    size: "Size",
    modified: "Modified",
    type: "Type",
    folder: "Folder",
    file: "File",
    root: "Datastore",
    empty: "This folder is empty",
    upload: "Upload",
    download: "Download",
    newFolder: "New folder",
    folderName: "Folder name",
    create: "Create",
    delete: "Delete",
    deleteTitle: "Delete item",
    deleteDescription: (n) => `Permanently delete ${n}?`,
    select: "Select",
    cancel: "Cancel"
  },
  permission: {
    title: "Add permission",
    principal: "User or group",
    role: "Role",
    propagate: "Propagate to children",
    object: "Object",
    assign: "Assign",
    cancel: "Cancel"
  },
  snapshots: {
    tree: "Snapshots",
    take: "Take snapshot",
    revert: "Revert to",
    delete: "Delete",
    deleteChildren: "Delete children",
    youAreHere: "You are here",
    consolidationNeeded: "Disk consolidation is needed",
    consolidate: "Consolidate",
    confirmRevert: (n) => `Revert the VM to snapshot \u201C${n}\u201D? Changes since then are lost.`,
    confirmDelete: (n) => `Delete snapshot \u201C${n}\u201D?`,
    confirmDeleteChildren: (n) => `Delete all snapshots below \u201C${n}\u201D?`,
    cancel: "Cancel"
  },
  events: {
    title: "Events",
    search: "Filter events",
    severity: "Severity",
    all: "All severities",
    info: "Info",
    warning: "Warning",
    error: "Error",
    liveTail: "Live tail",
    time: "Time",
    message: "Message",
    source: "Source",
    user: "User",
    empty: "No events",
    details: "Event details"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  vsphereObjectsEn
});
//# sourceMappingURL=vsphere-objects.en.cjs.map