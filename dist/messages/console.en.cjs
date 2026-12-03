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
var console_en_exports = {};
__export(console_en_exports, {
  consoleEn: () => consoleEn
});
module.exports = __toCommonJS(console_en_exports);
const consoleEn = {
  terminal: {
    terminal: "Terminal",
    toolbar: "Terminal actions",
    connecting: "Connecting",
    open: "Connected",
    closed: "Disconnected",
    error: "Connection error",
    reconnect: "Reconnect",
    copy: "Copy selection",
    clear: "Clear",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    loading: "Loading terminal"
  },
  vnc: {
    console: "Remote console",
    viewOnly: "View only",
    interactive: "Interactive",
    paste: "Paste to remote",
    pasteDialog: "Paste text to send to the remote clipboard",
    pastePlaceholder: "Text to send",
    send: "Send",
    cancel: "Cancel",
    credentialsRequired: "Credentials required",
    loadError: "Could not load the console",
    extraTools: "Console input tools"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  consoleEn
});
//# sourceMappingURL=console.en.cjs.map