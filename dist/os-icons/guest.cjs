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
var guest_exports = {};
__export(guest_exports, {
  guestOsToId: () => guestOsToId
});
module.exports = __toCommonJS(guest_exports);
const RULES = [
  [/freebsd/, "freebsd"],
  [/openbsd/, "openbsd"],
  [/netbsd/, "netbsd"],
  [/solaris|sunos|illumos/, "solaris"],
  [/darwin|mac ?os|\bos ?x\b|\bapple\b/, "macos"],
  [/^win|windows/, "windows"],
  [/android/, "android"],
  [/photon/, "photon"],
  [/vmkernel|\besxi?\b|vmware/, "esxi"],
  [/proxmox|\bpve\b/, "proxmox"],
  [/ovirt|\brhv\b/, "ovirt"],
  [/docker/, "docker"],
  [/kubernetes|\bk8s\b/, "kubernetes"],
  [/ubuntu/, "ubuntu"],
  [/kali/, "kali"],
  [/debian/, "debian"],
  [/linux ?mint|\bmint\b/, "mint"],
  [/manjaro/, "manjaro"],
  [/\barch(?: ?linux)?\b|archlinux/, "arch"],
  [/alpine/, "alpine"],
  [/gentoo/, "gentoo"],
  [/nixos/, "nixos"],
  [/oracle ?linux|\bol\d/, "oracle-linux"],
  [/amazon ?linux|amzn/, "amazon-linux"],
  [/rocky/, "rocky"],
  [/alma/, "almalinux"],
  [/centos/, "centos"],
  [/fedora/, "fedora"],
  [/opensuse/, "opensuse"],
  [/sles|sled|suse/, "suse"],
  [/rhel|red ?hat/, "rhel"],
  [/linux|coreos|asianux|mandriva|turbolinux/, "linux"]
];
function guestOsToId(guestId) {
  const s = (guestId ?? "").trim().toLowerCase();
  if (!s) return "unknown";
  for (const [re, id] of RULES) if (re.test(s)) return id;
  return "unknown";
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  guestOsToId
});
//# sourceMappingURL=guest.cjs.map