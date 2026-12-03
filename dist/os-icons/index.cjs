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
var os_icons_exports = {};
__export(os_icons_exports, {
  OsIcon: () => import_os_icon.OsIcon,
  VmOsIcon: () => import_os_icon.VmOsIcon,
  guestOsToId: () => import_guest.guestOsToId,
  osIcons: () => import_registry.osIcons,
  osIds: () => import_registry.osIds,
  osList: () => import_registry.osList,
  resolveOsId: () => import_os_icon.resolveOsId
});
module.exports = __toCommonJS(os_icons_exports);
var import_os_icon = require("./os-icon.cjs");
var import_guest = require("./guest.cjs");
var import_registry = require("./registry.cjs");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  OsIcon,
  VmOsIcon,
  guestOsToId,
  osIcons,
  osIds,
  osList,
  resolveOsId
});
//# sourceMappingURL=index.cjs.map