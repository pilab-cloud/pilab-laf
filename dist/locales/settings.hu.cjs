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
var settings_hu_exports = {};
__export(settings_hu_exports, {
  settingsHu: () => settingsHu
});
module.exports = __toCommonJS(settings_hu_exports);
const settingsHu = {
  dialog: {
    sections: "Szakaszok",
    apply: "Alkalmaz",
    reset: "Vissza\xE1ll\xEDt\xE1s",
    cancel: "M\xE9gse",
    ok: "OK",
    errors: (n) => n === 1 ? "1 hiba" : `${n} hiba`,
    unsaved: "Nem mentett m\xF3dos\xEDt\xE1sok"
  },
  row: {
    overridden: "Fel\xFCl\xEDrva",
    inherited: "\xD6r\xF6k\xF6lt",
    resetToDefault: "Alap\xE9rtelmez\xE9s vissza\xE1ll\xEDt\xE1sa",
    resetNamed: (name) => `${name} vissza\xE1ll\xEDt\xE1sa alap\xE9rtelmezettre`
  },
  deviceList: {
    add: "Hozz\xE1ad\xE1s",
    edit: "Szerkeszt\xE9s",
    editNamed: (name) => `${name} szerkeszt\xE9se`,
    done: "K\xE9sz",
    remove: "Elt\xE1vol\xEDt\xE1s",
    removeNamed: (name) => `${name} elt\xE1vol\xEDt\xE1sa`,
    removeSelected: (n) => `Kijel\xF6ltek elt\xE1vol\xEDt\xE1sa (${n})`,
    moveUp: (name) => `${name} feljebb`,
    moveDown: (name) => `${name} lejjebb`,
    selectRow: (name) => `${name} kijel\xF6l\xE9se`,
    selectAll: "\xD6sszes kijel\xF6l\xE9se",
    actions: "M\u0171veletek",
    status: "\xC1llapot",
    empty: "Nincs eszk\xF6z",
    emptyHint: "Adjon hozz\xE1 egy eszk\xF6zt a kezd\xE9shez."
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  settingsHu
});
//# sourceMappingURL=settings.hu.cjs.map