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
var ui_en_exports = {};
__export(ui_en_exports, {
  uiEn: () => uiEn
});
module.exports = __toCommonJS(ui_en_exports);
const uiEn = {
  combobox: { clear: "Clear", create: (q) => `Create \u201C${q}\u201D` },
  errors: { requestId: "Request ID", copyRequestId: (label) => `Copy ${label}`, tryAgain: "Try again" },
  error403: { title: "Access denied", description: "You don't have permission to view this page." },
  error404: { title: "Page not found", description: "The page you are looking for doesn't exist or was moved." },
  error500: { title: "Something went wrong", description: "An unexpected error occurred. Try again in a moment." },
  errorOffline: { title: "You are offline", description: "Check your connection and try again." },
  errorSessionExpired: { title: "Session expired", description: "Sign in again to continue." },
  unsavedChanges: {
    title: "Discard unsaved changes?",
    description: "You have changes that have not been saved. If you leave now they will be lost.",
    confirm: "Discard changes",
    cancel: "Keep editing"
  },
  formFooter: { save: "Save", cancel: "Cancel" },
  subNav: { label: "Section navigation" },
  mobileNav: { title: "Navigation", trigger: "Open navigation" },
  splitButton: { more: "More actions" },
  appFrame: {
    skipToContent: "Skip to main content",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    collapseSidebar: "Collapse sidebar",
    expandSidebar: "Expand sidebar",
    mainNavigation: "Main navigation",
    sidebarView: "Sidebar view",
    navigationView: "Navigation",
    treeView: "Objects",
    theme: "Theme",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    themeCurrent: (mode) => `Theme: ${mode}`,
    panel: "Side panel",
    closePanel: "Close panel",
    collapsePanel: "Collapse panel",
    expandPanel: "Expand panel",
    resizePanel: "Resize panel",
    version: "Version",
    build: "Build",
    opensInNewTab: "opens in a new tab",
    help: "Help"
  },
  wizard: {
    title: "Wizard",
    back: "Back",
    next: "Next",
    finish: "Finish",
    skip: "Skip",
    cancel: "Cancel",
    optional: "optional",
    steps: "Steps"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  uiEn
});
//# sourceMappingURL=ui.en.cjs.map