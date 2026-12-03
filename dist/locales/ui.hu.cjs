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
var ui_hu_exports = {};
__export(ui_hu_exports, {
  uiHu: () => uiHu
});
module.exports = __toCommonJS(ui_hu_exports);
const uiHu = {
  combobox: { clear: "T\xF6rl\xE9s", create: (q) => `\u201E${q}\u201D l\xE9trehoz\xE1sa` },
  errors: { requestId: "K\xE9r\xE9sazonos\xEDt\xF3", copyRequestId: (label) => `${label} m\xE1sol\xE1sa`, tryAgain: "\xDAjrapr\xF3b\xE1l\xE1s" },
  error403: { title: "Hozz\xE1f\xE9r\xE9s megtagadva", description: "Nincs jogosults\xE1ga az oldal megtekint\xE9s\xE9hez." },
  error404: { title: "Az oldal nem tal\xE1lhat\xF3", description: "A keresett oldal nem l\xE9tezik, vagy \xE1thelyezt\xE9k." },
  error500: { title: "Valami elromlott", description: "V\xE1ratlan hiba t\xF6rt\xE9nt. Pr\xF3b\xE1lja \xFAjra egy pillanat m\xFAlva." },
  errorOffline: { title: "Nincs internetkapcsolat", description: "Ellen\u0151rizze a kapcsolatot, majd pr\xF3b\xE1lja \xFAjra." },
  errorSessionExpired: { title: "A munkamenet lej\xE1rt", description: "A folytat\xE1shoz jelentkezzen be \xFAjra." },
  unsavedChanges: {
    title: "Elveti a nem mentett m\xF3dos\xEDt\xE1sokat?",
    description: "Nem mentett m\xF3dos\xEDt\xE1sai vannak. Ha most elhagyja az oldalt, elvesznek.",
    confirm: "M\xF3dos\xEDt\xE1sok elvet\xE9se",
    cancel: "Szerkeszt\xE9s folytat\xE1sa"
  },
  formFooter: { save: "Ment\xE9s", cancel: "M\xE9gse" },
  subNav: { label: "Szakaszok navig\xE1ci\xF3ja" },
  mobileNav: { title: "Navig\xE1ci\xF3", trigger: "Navig\xE1ci\xF3 megnyit\xE1sa" },
  splitButton: { more: "Tov\xE1bbi m\u0171veletek" },
  appFrame: {
    skipToContent: "Ugr\xE1s a f\u0151 tartalomra",
    openNavigation: "Navig\xE1ci\xF3 megnyit\xE1sa",
    closeNavigation: "Navig\xE1ci\xF3 bez\xE1r\xE1sa",
    collapseSidebar: "Oldals\xE1v \xF6sszecsuk\xE1sa",
    expandSidebar: "Oldals\xE1v kibont\xE1sa",
    mainNavigation: "F\u0151navig\xE1ci\xF3",
    sidebarView: "Oldals\xE1v n\xE9zet",
    navigationView: "Navig\xE1ci\xF3",
    treeView: "Objektumok",
    theme: "T\xE9ma",
    themeLight: "Vil\xE1gos",
    themeDark: "S\xF6t\xE9t",
    themeSystem: "Rendszer",
    themeCurrent: (mode) => `T\xE9ma: ${mode}`,
    panel: "Oldalpanel",
    closePanel: "Panel bez\xE1r\xE1sa",
    collapsePanel: "Panel \xF6sszecsuk\xE1sa",
    expandPanel: "Panel kibont\xE1sa",
    resizePanel: "Panel \xE1tm\xE9retez\xE9se",
    version: "Verzi\xF3",
    build: "Build",
    opensInNewTab: "\xFAj lapon ny\xEDlik meg",
    help: "S\xFAg\xF3"
  },
  wizard: {
    title: "Var\xE1zsl\xF3",
    back: "Vissza",
    next: "Tov\xE1bb",
    finish: "Befejez\xE9s",
    skip: "Kihagy\xE1s",
    cancel: "M\xE9gse",
    optional: "nem k\xF6telez\u0151",
    steps: "L\xE9p\xE9sek"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  uiHu
});
//# sourceMappingURL=ui.hu.cjs.map