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
var vsphere_objects_hu_exports = {};
__export(vsphere_objects_hu_exports, {
  vsphereObjectsHu: () => vsphereObjectsHu
});
module.exports = __toCommonJS(vsphere_objects_hu_exports);
const vsphereObjectsHu = {
  console: {
    console: "Konzol",
    sendCad: "Ctrl+Alt+Del k\xFCld\xE9se",
    keys: "Billenty\u0171k k\xFCld\xE9se",
    fullscreen: "Teljes k\xE9perny\u0151",
    exitFullscreen: "Kil\xE9p\xE9s a teljes k\xE9perny\u0151b\u0151l",
    fit: "Ablakhoz igaz\xEDt\xE1s",
    actual: "Val\xF3s m\xE9ret (1:1)",
    screenshot: "K\xE9perny\u0151k\xE9p",
    disconnect: "Kapcsolat bont\xE1sa",
    reconnect: "\xDAjracsatlakoz\xE1s",
    connecting: "Csatlakoz\xE1s\u2026",
    connected: "Csatlakozva",
    disconnected: "Sz\xE9tkapcsolva",
    error: "Kapcsol\xF3d\xE1si hiba",
    releaseHint: "Az elenged\xE9shez nyomja meg a Ctrl+Alt billenty\u0171ket"
  },
  hardware: {
    title: "Virtu\xE1lis hardver",
    cpu: "CPU",
    memory: "Mem\xF3ria",
    disk: "Merevlemez",
    nic: "H\xE1l\xF3zati adapter",
    cdrom: "CD/DVD-meghajt\xF3",
    cpuCount: "CPU-k sz\xE1ma",
    coresPerSocket: "Magok foglalatonk\xE9nt",
    reservationMhz: "Foglal\xE1s (MHz)",
    memorySize: "Mem\xF3ria m\xE9rete (MB)",
    reservationMb: "Foglal\xE1s (MB)",
    diskSize: "M\xE9ret (GB)",
    provisioning: "Kioszt\xE1s",
    thin: "V\xE9kony",
    thickLazy: "Vastag, k\xE9sleltetett null\xE1z\xE1s\xFA",
    thickEager: "Vastag, azonnali null\xE1z\xE1s\xFA",
    controller: "Vez\xE9rl\u0151",
    network: "H\xE1l\xF3zat",
    adapter: "Adapter t\xEDpusa",
    connected: "Csatlakoztatva",
    iso: "ISO-lemezk\xE9p",
    noIso: "Kliens eszk\xF6z",
    chooseIso: "ISO kiv\xE1laszt\xE1sa\u2026",
    addDevice: "Eszk\xF6z hozz\xE1ad\xE1sa",
    remove: (n) => `${n} elt\xE1vol\xEDt\xE1sa`,
    hotAddDisabled: "Bekapcsolt virtu\xE1lis g\xE9pen nem m\xF3dos\xEDthat\xF3",
    pendingChanges: "F\xFCgg\u0151 m\xF3dos\xEDt\xE1sok",
    noChanges: "Nincs f\xFCgg\u0151 m\xF3dos\xEDt\xE1s",
    save: "Ment\xE9s",
    discard: "Elvet\xE9s",
    errCpu: "1 \xE9s a gazdag\xE9p maximuma k\xF6z\xF6tt",
    errCores: "Oszt\xF3ja kell legyen a CPU-k sz\xE1m\xE1nak",
    errMemory: "A 4 MB t\xF6bbsz\xF6r\xF6se, legal\xE1bb 4",
    errDisk: "Legal\xE1bb 1 GB",
    errShrink: "A lemez nem zsugor\xEDthat\xF3",
    errNetwork: "V\xE1lasszon h\xE1l\xF3zatot",
    added: "Hozz\xE1adva",
    removed: "Elt\xE1vol\xEDtva",
    changed: (f, a, b) => `${f}: ${a} \u2192 ${b}`
  },
  datastore: {
    tree: "Mapp\xE1k",
    files: "F\xE1jlok",
    path: "\xDAtvonal",
    name: "N\xE9v",
    size: "M\xE9ret",
    modified: "M\xF3dos\xEDtva",
    type: "T\xEDpus",
    folder: "Mappa",
    file: "F\xE1jl",
    root: "Adatt\xE1r",
    empty: "A mappa \xFCres",
    upload: "Felt\xF6lt\xE9s",
    download: "Let\xF6lt\xE9s",
    newFolder: "\xDAj mappa",
    folderName: "Mappa neve",
    create: "L\xE9trehoz\xE1s",
    delete: "T\xF6rl\xE9s",
    deleteTitle: "Elem t\xF6rl\xE9se",
    deleteDescription: (n) => `V\xE9glegesen t\xF6rli a k\xF6vetkez\u0151t: ${n}?`,
    select: "Kiv\xE1laszt\xE1s",
    cancel: "M\xE9gse"
  },
  permission: {
    title: "Jogosults\xE1g hozz\xE1ad\xE1sa",
    principal: "Felhaszn\xE1l\xF3 vagy csoport",
    role: "Szerepk\xF6r",
    propagate: "\xC1t\xF6r\xF6k\xEDt\xE9s a gyermekelemekre",
    object: "Objektum",
    assign: "Hozz\xE1rendel\xE9s",
    cancel: "M\xE9gse"
  },
  snapshots: {
    tree: "Pillanatk\xE9pek",
    take: "Pillanatk\xE9p k\xE9sz\xEDt\xE9se",
    revert: "Vissza\xE1ll\xEDt\xE1s erre:",
    delete: "T\xF6rl\xE9s",
    deleteChildren: "Gyermekek t\xF6rl\xE9se",
    youAreHere: "Itt tart",
    consolidationNeeded: "Lemezkonszolid\xE1ci\xF3 sz\xFCks\xE9ges",
    consolidate: "Konszolid\xE1l\xE1s",
    confirmRevert: (n) => `Vissza\xE1ll\xEDtja a virtu\xE1lis g\xE9pet a(z) \u201E${n}\u201D pillanatk\xE9pre? Az az\xF3ta t\xF6rt\xE9nt m\xF3dos\xEDt\xE1sok elvesznek.`,
    confirmDelete: (n) => `T\xF6rli a(z) \u201E${n}\u201D pillanatk\xE9pet?`,
    confirmDeleteChildren: (n) => `T\xF6rli a(z) \u201E${n}\u201D alatti \xF6sszes pillanatk\xE9pet?`,
    cancel: "M\xE9gse"
  },
  events: {
    title: "Esem\xE9nyek",
    search: "Esem\xE9nyek sz\u0171r\xE9se",
    severity: "S\xFAlyoss\xE1g",
    all: "Minden s\xFAlyoss\xE1g",
    info: "Inform\xE1ci\xF3",
    warning: "Figyelmeztet\xE9s",
    error: "Hiba",
    liveTail: "\xC9l\u0151 k\xF6vet\xE9s",
    time: "Id\u0151",
    message: "\xDCzenet",
    source: "Forr\xE1s",
    user: "Felhaszn\xE1l\xF3",
    empty: "Nincs esem\xE9ny",
    details: "Esem\xE9ny r\xE9szletei"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  vsphereObjectsHu
});
//# sourceMappingURL=vsphere-objects.hu.cjs.map