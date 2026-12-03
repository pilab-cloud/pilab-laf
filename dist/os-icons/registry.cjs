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
var registry_exports = {};
__export(registry_exports, {
  osIcons: () => osIcons,
  osIds: () => osIds,
  osList: () => osList
});
module.exports = __toCommonJS(registry_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_simple_icons = require("simple-icons");
var import_object_glyphs = require("../components/object-glyphs.cjs");
const WindowsGlyph = (0, import_object_glyphs.glyph)(
  "WindowsGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "3.5", width: "8", height: "8", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "13", y: "3.5", width: "8", height: "8", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "13.5", width: "8", height: "7", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "13", y: "13.5", width: "8", height: "7", rx: "1" })
  ] })
);
const OracleLinuxGlyph = (0, import_object_glyphs.glyph)(
  "OracleLinuxGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "7", width: "18", height: "10", rx: "5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 9.5v5h4.5" })
  ] })
);
const AmazonLinuxGlyph = (0, import_object_glyphs.glyph)("AmazonLinuxGlyph", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3 20 7.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" }));
const SolarisGlyph = (0, import_object_glyphs.glyph)(
  "SolarisGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "4" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" })
  ] })
);
const OvirtGlyph = (0, import_object_glyphs.glyph)(
  "OvirtGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "4", width: "18", height: "7", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "13", width: "18", height: "7", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 7.5h.01M7 16.5h.01M12 7.5h5M12 16.5h5" })
  ] })
);
const UnknownOsGlyph = (0, import_object_glyphs.glyph)(
  "UnknownOsGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "3.5", width: "19", height: "17", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.5 8.5h19M9.5 12.8a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.7M12 18.5h.01" })
  ] })
);
const osIds = [
  "ubuntu",
  "debian",
  "arch",
  "freebsd",
  "kali",
  "rhel",
  "centos",
  "almalinux",
  "rocky",
  "fedora",
  "mint",
  "opensuse",
  "suse",
  "alpine",
  "gentoo",
  "nixos",
  "manjaro",
  "oracle-linux",
  "amazon-linux",
  "linux",
  "windows",
  "macos",
  "android",
  "openbsd",
  "netbsd",
  "solaris",
  "esxi",
  "photon",
  "proxmox",
  "ovirt",
  "docker",
  "kubernetes",
  "unknown"
];
const brand = (i) => ({ path: i.path, hex: i.hex });
const generic = (g) => ({ glyph: g });
const osIcons = {
  ubuntu: { id: "ubuntu", name: "Ubuntu", family: "linux", aliases: ["canonical"], art: brand(import_simple_icons.siUbuntu) },
  debian: { id: "debian", name: "Debian", family: "linux", aliases: ["debian gnu/linux"], art: brand(import_simple_icons.siDebian) },
  arch: { id: "arch", name: "Arch Linux", family: "linux", aliases: ["archlinux"], art: brand(import_simple_icons.siArchlinux) },
  freebsd: { id: "freebsd", name: "FreeBSD", family: "bsd", aliases: [], art: brand(import_simple_icons.siFreebsd) },
  kali: { id: "kali", name: "Kali Linux", family: "linux", aliases: ["kalilinux"], art: brand(import_simple_icons.siKalilinux) },
  rhel: { id: "rhel", name: "Red Hat Enterprise Linux", family: "linux", aliases: ["rhel", "red hat", "redhat"], art: brand(import_simple_icons.siRedhat) },
  centos: { id: "centos", name: "CentOS", family: "linux", aliases: ["centos stream"], art: brand(import_simple_icons.siCentos) },
  almalinux: { id: "almalinux", name: "AlmaLinux", family: "linux", aliases: ["alma"], art: brand(import_simple_icons.siAlmalinux) },
  rocky: { id: "rocky", name: "Rocky Linux", family: "linux", aliases: ["rockylinux"], art: brand(import_simple_icons.siRockylinux) },
  fedora: { id: "fedora", name: "Fedora", family: "linux", aliases: [], art: brand(import_simple_icons.siFedora) },
  mint: { id: "mint", name: "Linux Mint", family: "linux", aliases: ["linuxmint"], art: brand(import_simple_icons.siLinuxmint) },
  opensuse: { id: "opensuse", name: "openSUSE", family: "linux", aliases: ["leap", "tumbleweed"], art: brand(import_simple_icons.siOpensuse) },
  suse: { id: "suse", name: "SUSE Linux Enterprise", family: "linux", aliases: ["sles", "sled"], art: brand(import_simple_icons.siSuse) },
  alpine: { id: "alpine", name: "Alpine Linux", family: "linux", aliases: ["alpinelinux"], art: brand(import_simple_icons.siAlpinelinux) },
  gentoo: { id: "gentoo", name: "Gentoo", family: "linux", aliases: [], art: brand(import_simple_icons.siGentoo) },
  nixos: { id: "nixos", name: "NixOS", family: "linux", aliases: ["nix"], art: brand(import_simple_icons.siNixos) },
  manjaro: { id: "manjaro", name: "Manjaro", family: "linux", aliases: [], art: brand(import_simple_icons.siManjaro) },
  "oracle-linux": { id: "oracle-linux", name: "Oracle Linux", family: "linux", aliases: ["oraclelinux", "ol"], art: generic(OracleLinuxGlyph) },
  "amazon-linux": { id: "amazon-linux", name: "Amazon Linux", family: "linux", aliases: ["amazonlinux", "amzn"], art: generic(AmazonLinuxGlyph) },
  linux: { id: "linux", name: "Linux", family: "linux", aliases: ["gnu/linux", "tux"], art: brand(import_simple_icons.siLinux) },
  windows: { id: "windows", name: "Windows", family: "windows", aliases: ["microsoft windows", "win"], art: generic(WindowsGlyph) },
  macos: { id: "macos", name: "macOS", family: "apple", aliases: ["mac os x", "os x", "darwin", "apple"], art: brand(import_simple_icons.siApple) },
  android: { id: "android", name: "Android", family: "mobile", aliases: [], art: brand(import_simple_icons.siAndroid) },
  openbsd: { id: "openbsd", name: "OpenBSD", family: "bsd", aliases: [], art: brand(import_simple_icons.siOpenbsd) },
  netbsd: { id: "netbsd", name: "NetBSD", family: "bsd", aliases: [], art: brand(import_simple_icons.siNetbsd) },
  solaris: { id: "solaris", name: "Solaris", family: "unix", aliases: ["sunos", "illumos"], art: generic(SolarisGlyph) },
  esxi: { id: "esxi", name: "VMware ESXi", family: "hypervisor", aliases: ["esx", "vmkernel", "vmware"], art: brand(import_simple_icons.siVmware) },
  photon: { id: "photon", name: "VMware Photon OS", family: "linux", aliases: ["photon os"], art: brand(import_simple_icons.siVmware) },
  proxmox: { id: "proxmox", name: "Proxmox VE", family: "hypervisor", aliases: ["pve"], art: brand(import_simple_icons.siProxmox) },
  ovirt: { id: "ovirt", name: "oVirt", family: "hypervisor", aliases: ["rhv"], art: generic(OvirtGlyph) },
  docker: { id: "docker", name: "Docker", family: "container", aliases: ["container"], art: brand(import_simple_icons.siDocker) },
  kubernetes: { id: "kubernetes", name: "Kubernetes", family: "container", aliases: ["k8s"], art: brand(import_simple_icons.siKubernetes) },
  unknown: { id: "unknown", name: "Unknown OS", family: "other", aliases: ["other"], art: generic(UnknownOsGlyph) }
};
const osList = osIds.map((id) => ({ id, name: osIcons[id].name, family: osIcons[id].family, aliases: osIcons[id].aliases }));
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  osIcons,
  osIds,
  osList
});
//# sourceMappingURL=registry.cjs.map