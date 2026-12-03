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
var hu_exports = {};
__export(hu_exports, {
  hu: () => hu
});
module.exports = __toCommonJS(hu_exports);
var import_account = require("./account.hu.cjs");
var import_admin = require("./admin.hu.cjs");
var import_charts = require("./charts.hu.cjs");
var import_content = require("./content.hu.cjs");
var import_dashboard = require("./dashboard.hu.cjs");
var import_mail = require("./mail.hu.cjs");
var import_autocomplete = require("./autocomplete.hu.cjs");
var import_realtime = require("./realtime.hu.cjs");
var import_simple_table = require("./simple-table.hu.cjs");
var import_console = require("./console.hu.cjs");
var import_settings = require("./settings.hu.cjs");
var import_overview = require("./overview.hu.cjs");
var import_portal = require("./portal.hu.cjs");
var import_tracker = require("./tracker.hu.cjs");
var import_ui = require("./ui.hu.cjs");
var import_vsphere_objects = require("./vsphere-objects.hu.cjs");
const hu = {
  components: { account: import_account.accountHu, admin: import_admin.adminHu, tracker: import_tracker.trackerHu, vsphereObjects: import_vsphere_objects.vsphereObjectsHu, charts: import_charts.chartsHu, ui: import_ui.uiHu, content: import_content.contentHu, dashboard: import_dashboard.dashboardHu, portal: import_portal.portalHu, mail: import_mail.mailHu, console: import_console.consoleHu, autocomplete: import_autocomplete.autocompleteHu, realtime: import_realtime.realtimeHu, simpleTable: import_simple_table.simpleTableHu, settings: import_settings.settingsHu, overview: import_overview.overviewHu },
  close: "Bez\xE1r\xE1s",
  noResults: "Nincs tal\xE1lat",
  loading: "Bet\xF6lt\xE9s",
  search: "Keres\xE9s",
  commandPalette: "Parancspaletta",
  command: "Parancs",
  commandPlaceholder: "\xCDrjon be egy parancsot\u2026",
  searchUsers: "Felhaszn\xE1l\xF3k keres\xE9se\u2026",
  users: "Felhaszn\xE1l\xF3k",
  showPassword: "Jelsz\xF3 megjelen\xEDt\xE9se",
  hidePassword: "Jelsz\xF3 elrejt\xE9se",
  capsLock: "A Caps Lock be van kapcsolva",
  copy: "M\xE1sol\xE1s",
  copied: "M\xE1solva",
  removeItem: (name) => `${name} elt\xE1vol\xEDt\xE1sa`,
  removeRow: (n) => `${n}. sor elt\xE1vol\xEDt\xE1sa`,
  previousMonth: "El\u0151z\u0151 h\xF3nap",
  nextMonth: "K\xF6vetkez\u0151 h\xF3nap",
  pagination: "Lapoz\xE1s",
  previousPage: "El\u0151z\u0151 oldal",
  nextPage: "K\xF6vetkez\u0151 oldal",
  showing: (from, to, total) => `${from}\u2013${to} / ${total}`,
  pageOf: (page, count) => `${page}. oldal / ${count}`,
  selectAllRows: "\xD6sszes sor kijel\xF6l\xE9se",
  selectRow: "Sor kijel\xF6l\xE9se",
  acknowledge: "Tudom\xE1sul v\xE9tel",
  unsupportedType: (n) => `${n} f\xE1jl t\xEDpusa nem t\xE1mogatott`,
  exceedsSize: (n) => `${n} f\xE1jl meghaladja a m\xE9retkorl\xE1tot`,
  autoRefresh: "Automatikus friss\xEDt\xE9s",
  oneTimeCode: "Egyszer haszn\xE1latos k\xF3d",
  copyCode: "K\xF3d m\xE1sol\xE1sa",
  language: "Nyelv",
  chooseDate: "D\xE1tum kiv\xE1laszt\xE1sa",
  datePlaceholder: "\xE9\xE9\xE9\xE9-hh-nn",
  weekdaysShort: ["H", "K", "Sze", "Cs", "P", "Szo", "V"],
  breadcrumb: "Navig\xE1ci\xF3s \xFAtvonal",
  showHiddenLevels: (n) => `${n} rejtett szint megjelen\xEDt\xE9se`,
  dismiss: "Elvet\xE9s",
  resizePanels: "Panelek \xE1tm\xE9retez\xE9se",
  increase: (l) => `${l} n\xF6vel\xE9se`,
  decrease: (l) => `${l} cs\xF6kkent\xE9se`,
  unitOf: (l) => `${l} m\xE9rt\xE9kegys\xE9ge`,
  value: "\xC9rt\xE9k",
  add: "Hozz\xE1ad\xE1s",
  key: "Kulcs",
  duplicateKey: "Ism\xE9tl\u0151d\u0151 kulcs",
  timeRange: "Id\u0151tartom\xE1ny",
  off: "ki",
  wrap: "Sort\xF6r\xE9s",
  noLines: "Nincs sor",
  tenant: "B\xE9rl\u0151",
  permission: "Jogosults\xE1g",
  passwordStrength: ["Nagyon gyenge", "Gyenge", "Elfogadhat\xF3", "J\xF3", "Er\u0151s"],
  passwordMismatch: "A jelszavak nem egyeznek",
  cancel: "M\xE9gse",
  retry: "\xDAjra",
  typeToConfirm: "\xCDrja be a meger\u0151s\xEDt\xE9shez",
  nothingHere: "Itt nincs semmi",
  noRecentTasks: "Nincsenek legut\xF3bbi feladatok",
  recentTasks: "Legut\xF3bbi feladatok",
  signOut: "Kijelentkez\xE9s",
  dropFiles: "H\xFAzza ide a f\xE1jlokat, vagy kattintson a tall\xF3z\xE1shoz",
  noActiveAlarms: "Nincs akt\xEDv riaszt\xE1s",
  vsCollapsePane: "Panel \xF6sszecsuk\xE1sa",
  vsExpandPane: "Panel kinyit\xE1sa",
  vsSummary: "\xD6sszegz\xE9s",
  vsMonitor: "Megfigyel\xE9s",
  vsConfigure: "Konfigur\xE1l\xE1s",
  vsUsed: "haszn\xE1lt",
  vsReserved: "fenntartott",
  vsFree: "szabad",
  vsCapacity: "kapacit\xE1s",
  vsFilterAll: "Mind",
  vsFilterMine: "Saj\xE1t",
  vsStatusFilter: "\xC1llapot",
  vsDetails: "R\xE9szletek",
  vsResetAlarm: "Vissza\xE1ll\xEDt\xE1s",
  vsSelectAlarm: "Riaszt\xE1s kijel\xF6l\xE9se",
  vsAcknowledgeSelected: "Kijel\xF6ltek tudom\xE1sul v\xE9tele",
  vsOpenTarget: "C\xE9l megnyit\xE1sa",
  vsInventoryTree: "Lelt\xE1r",
  vsRecentTasks: "Legut\xF3bbi feladatok",
  vsSelectAllAlarms: "\xD6sszes riaszt\xE1s kijel\xF6l\xE9se",
  vsDuration: "Id\u0151tartam",
  fixFollowing: "Jav\xEDtsa a k\xF6vetkez\u0151ket",
  moreTabs: "Tov\xE1bbi lapok",
  next: "Tov\xE1bb",
  back: "Vissza",
  finish: "Befejez\xE9s",
  minimum: "minimum",
  maximum: "maximum",
  edit: "Szerkeszt\xE9s",
  stateOn: "Bekapcsolva",
  stateOff: "Kikapcsolva",
  stateSuspended: "Felf\xFCggesztve",
  stateMaintenance: "Karbantart\xE1sban",
  stateDisconnected: "Sz\xE9tkapcsolva",
  stateWarning: "Figyelmeztet\xE9s",
  stateError: "Hiba",
  stateRunning: "Fut",
  statePaused: "Sz\xFCneteltetve",
  stateStopped: "Le\xE1ll\xEDtva",
  stateCrashed: "\xD6sszeomlott",
  stateHibernated: "Hibern\xE1lva",
  mfaMethod: "M\xF3dszer kiv\xE1laszt\xE1sa",
  mfaScan: "K\xF3d beolvas\xE1sa",
  mfaVerify: "Ellen\u0151rz\xE9s",
  mfaRecovery: "Helyre\xE1ll\xEDt\xE1si k\xF3dok",
  mfaTotp: "Hiteles\xEDt\u0151 alkalmaz\xE1s",
  mfaPasskey: "Hozz\xE1f\xE9r\xE9si kulcs",
  mfaInvalid: "A k\xF3d \xE9rv\xE9nytelen. Pr\xF3b\xE1lja \xFAjra.",
  mfaPasskeyWaiting: "V\xE1rakoz\xE1s a hiteles\xEDt\u0151re\u2026",
  mfaPasskeyFailed: "A hozz\xE1f\xE9r\xE9si kulcs regisztr\xE1l\xE1sa sikertelen.",
  mfaStored: "Elmentettem a k\xF3dokat",
  manualSecret: "K\xE9zi titkos kulcs",
  addedToApp: "Hozz\xE1adtam az alkalmaz\xE1somhoz",
  editorWrite: "\xCDr\xE1s",
  editorPreview: "El\u0151n\xE9zet",
  editorToolbar: "Form\xE1z\xE1s",
  editorBold: "F\xE9lk\xF6v\xE9r",
  editorItalic: "D\u0151lt",
  editorCode: "K\xF3d",
  editorLink: "Hivatkoz\xE1s",
  editorList: "Felsorol\xE1s",
  editorTaskList: "Feladatlista",
  editorQuote: "Id\xE9zet",
  editorUploading: "Felt\xF6lt\xE9s",
  editorNothingToPreview: "Nincs mit el\u0151n\xE9zni",
  editorMentions: "Javaslatok",
  editorCodeEditor: "K\xF3dszerkeszt\u0151",
  editorMarkdownEditor: "Markdown szerkeszt\u0151",
  editorProblem: "Hiba",
  recent: "Legut\xF3bbi",
  shortcuts: "Billenty\u0171parancsok",
  noShortcuts: "Nincs regisztr\xE1lt billenty\u0171parancs",
  dragHandle: (name) => `${name} h\xFAz\xE1sa`,
  dndInstructions: "Sz\xF3k\xF6zzel felvehet\u0151, nyilakkal mozgathat\xF3, sz\xF3k\xF6zzel letehet\u0151, Escape-pel megszak\xEDthat\xF3.",
  dndLifted: (name, pos, total) => `${name} felv\xE9ve, ${pos}. poz\xEDci\xF3 / ${total}.`,
  dndMoved: (name, pos, total) => `${name} \xE1thelyezve: ${pos}. poz\xEDci\xF3 / ${total}.`,
  dndMovedTo: (name, column, pos, total) => `${name} \xE1thelyezve ide: ${column}, ${pos}. poz\xEDci\xF3 / ${total}.`,
  dndDropped: (name, pos, total) => `${name} let\xE9ve: ${pos}. poz\xEDci\xF3 / ${total}.`,
  dndDroppedTo: (name, column, pos, total) => `${name} let\xE9ve ide: ${column}, ${pos}. poz\xEDci\xF3 / ${total}.`,
  dndCancelled: (name) => `${name} mozgat\xE1sa megszak\xEDtva.`,
  wipLimit: (count, limit) => `${count} / ${limit} (korl\xE1t)`,
  emptyColumn: "Nincs k\xE1rtya",
  customRange: "Egy\xE9ni\u2026",
  rangeFrom: "Kezdet",
  rangeTo: "V\xE9g",
  applyRange: "Alkalmaz",
  timeOfDay: "Id\u0151"
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  hu
});
//# sourceMappingURL=hu.cjs.map