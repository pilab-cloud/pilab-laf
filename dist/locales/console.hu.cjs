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
var console_hu_exports = {};
__export(console_hu_exports, {
  consoleHu: () => consoleHu
});
module.exports = __toCommonJS(console_hu_exports);
const consoleHu = {
  terminal: {
    terminal: "Termin\xE1l",
    toolbar: "Termin\xE1lm\u0171veletek",
    connecting: "Csatlakoz\xE1s",
    open: "Csatlakoztatva",
    closed: "Lecsatlakozva",
    error: "Kapcsolati hiba",
    reconnect: "\xDAjracsatlakoz\xE1s",
    copy: "Kijel\xF6l\xE9s m\xE1sol\xE1sa",
    clear: "T\xF6rl\xE9s",
    fullscreen: "Teljes k\xE9perny\u0151",
    exitFullscreen: "Kil\xE9p\xE9s a teljes k\xE9perny\u0151b\u0151l",
    loading: "Termin\xE1l bet\xF6lt\xE9se"
  },
  vnc: {
    console: "T\xE1voli konzol",
    viewOnly: "Csak megtekint\xE9s",
    interactive: "Interakt\xEDv",
    paste: "Beilleszt\xE9s a t\xE1voli g\xE9pre",
    pasteDialog: "A t\xE1voli v\xE1g\xF3lapra k\xFCldend\u0151 sz\xF6veg",
    pastePlaceholder: "K\xFCldend\u0151 sz\xF6veg",
    send: "K\xFCld\xE9s",
    cancel: "M\xE9gse",
    credentialsRequired: "Hiteles\xEDt\u0151 adatok sz\xFCks\xE9gesek",
    loadError: "A konzol nem t\xF6lthet\u0151 be",
    extraTools: "Konzol beviteli eszk\xF6z\xF6k"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  consoleHu
});
//# sourceMappingURL=console.hu.cjs.map