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
var console_exports = {};
__export(console_exports, {
  Terminal: () => import_terminal.Terminal,
  VncConsole: () => import_vnc.VncConsole
});
module.exports = __toCommonJS(console_exports);
var import_terminal = require("./terminal.cjs");
var import_vnc = require("./vnc.cjs");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Terminal,
  VncConsole
});
//# sourceMappingURL=index.cjs.map