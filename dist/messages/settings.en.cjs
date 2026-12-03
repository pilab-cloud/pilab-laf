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
var settings_en_exports = {};
__export(settings_en_exports, {
  settingsEn: () => settingsEn
});
module.exports = __toCommonJS(settings_en_exports);
const settingsEn = {
  dialog: {
    sections: "Sections",
    apply: "Apply",
    reset: "Reset",
    cancel: "Cancel",
    ok: "OK",
    errors: (n) => n === 1 ? "1 error" : `${n} errors`,
    unsaved: "Unsaved changes"
  },
  row: {
    overridden: "Overridden",
    inherited: "Inherited",
    resetToDefault: "Reset to default",
    resetNamed: (name) => `Reset ${name} to default`
  },
  deviceList: {
    add: "Add",
    edit: "Edit",
    editNamed: (name) => `Edit ${name}`,
    done: "Done",
    remove: "Remove",
    removeNamed: (name) => `Remove ${name}`,
    removeSelected: (n) => `Remove selected (${n})`,
    moveUp: (name) => `Move ${name} up`,
    moveDown: (name) => `Move ${name} down`,
    selectRow: (name) => `Select ${name}`,
    selectAll: "Select all",
    actions: "Actions",
    status: "Status",
    empty: "No devices",
    emptyHint: "Add a device to get started."
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  settingsEn
});
//# sourceMappingURL=settings.en.cjs.map