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
var account_hu_exports = {};
__export(account_hu_exports, {
  accountHu: () => accountHu
});
module.exports = __toCommonJS(account_hu_exports);
const accountHu = {
  sessions: {
    thisDevice: "Ez az eszk\xF6z",
    revoke: "Munkamenet visszavon\xE1sa",
    revokeOthers: "Kijelentkez\xE9s a t\xF6bbi munkamenetb\u0151l",
    revokeOthersTitle: "Kijelentkezik a t\xF6bbi munkamenetb\u0151l?",
    revokeOthersBody: "Az ezen az eszk\xF6z\xF6n k\xEDv\xFCl minden munkamenet kijelentkeztet\xE9sre ker\xFCl.",
    lastActive: "Utols\xF3 aktivit\xE1s",
    user: "Felhaszn\xE1l\xF3",
    empty: "Nincs akt\xEDv munkamenet",
    cancel: "M\xE9gse"
  },
  apiKeys: {
    create: "Kulcs l\xE9trehoz\xE1sa",
    createTitle: "API-kulcs l\xE9trehoz\xE1sa",
    name: "N\xE9v",
    expiry: "Lej\xE1rat",
    scopes: "Hat\xF3k\xF6r\xF6k",
    never: "Soha",
    days: (n) => `${n} nap`,
    created: "L\xE9trehozva",
    expires: "Lej\xE1r",
    lastUsed: "Utolj\xE1ra haszn\xE1lva",
    neverUsed: "M\xE9g nem haszn\xE1lt",
    revoke: "Visszavon\xE1s",
    revoked: "Visszavonva",
    rotate: "Csere",
    secretLabel: "Az \xFAj titkos kulcs",
    secretNotice: "M\xE1solja ki most a titkos kulcsot. K\xE9s\u0151bb nem jelenik meg \xFAjra.",
    acknowledge: "Elt\xE1roltam a titkos kulcsot",
    done: "K\xE9sz",
    cancel: "M\xE9gse",
    empty: "M\xE9g nincs kulcs",
    revokeTitle: "Visszavonja a kulcsot?",
    revokeBody: "A kulcsot haszn\xE1l\xF3 alkalmaz\xE1sok azonnal le\xE1llnak.",
    error: "Hiba t\xF6rt\xE9nt. Pr\xF3b\xE1lja \xFAjra."
  },
  factors: {
    password: "Jelsz\xF3",
    passwordChanged: "Utolj\xE1ra m\xF3dos\xEDtva",
    passwordNever: "Soha nem m\xF3dos\xEDtva",
    changePassword: "Jelsz\xF3 m\xF3dos\xEDt\xE1sa",
    totp: "Hiteles\xEDt\u0151 alkalmaz\xE1s (TOTP)",
    totpOn: "Enged\xE9lyezve",
    totpOff: "Nincs be\xE1ll\xEDtva",
    enable: "Enged\xE9lyez\xE9s",
    disable: "Letilt\xE1s",
    passkeys: "Hozz\xE1f\xE9r\xE9si kulcsok",
    addPasskey: "Hozz\xE1f\xE9r\xE9si kulcs hozz\xE1ad\xE1sa",
    renamePasskey: "Hozz\xE1f\xE9r\xE9si kulcs neve",
    removePasskey: "Hozz\xE1f\xE9r\xE9si kulcs elt\xE1vol\xEDt\xE1sa",
    created: "L\xE9trehozva",
    lastUsed: "Utolj\xE1ra haszn\xE1lva",
    neverUsed: "M\xE9g nem haszn\xE1lt",
    noPasskeys: "Nincs regisztr\xE1lt hozz\xE1f\xE9r\xE9si kulcs",
    recovery: "Helyre\xE1ll\xEDt\xE1si k\xF3dok",
    recoveryRemaining: (n) => `${n} maradt`,
    regenerate: "\xDAjragener\xE1l\xE1s",
    recoveryTitle: "\xDAj helyre\xE1ll\xEDt\xE1si k\xF3dok",
    recoveryNotice: "T\xE1rolja biztons\xE1gosan ezeket a k\xF3dokat. K\xE9s\u0151bb nem jelennek meg \xFAjra.",
    acknowledge: "Elt\xE1roltam a k\xF3dokat",
    done: "K\xE9sz",
    cancel: "M\xE9gse",
    removeTitle: "Elt\xE1vol\xEDtja a m\xE1sodik faktort?",
    removeBody: "Ez a m\xE1sodik faktor t\xF6bb\xE9 nem v\xE9di a fi\xF3kot.",
    removeLastWarning: "Ez az utols\xF3 m\xE1sodik faktor. A fi\xF3kj\xE1t ezut\xE1n csak a jelsz\xF3 v\xE9di.",
    remove: "Elt\xE1vol\xEDt\xE1s"
  },
  reauth: {
    title: "Er\u0151s\xEDtse meg szem\xE9lyazonoss\xE1g\xE1t",
    description: "Ehhez a m\u0171velethez ellen\u0151riznie kell a szem\xE9lyazonoss\xE1g\xE1t.",
    password: "Jelsz\xF3",
    confirm: "Meger\u0151s\xEDt\xE9s",
    usePasskey: "Hozz\xE1f\xE9r\xE9si kulcs haszn\xE1lata",
    usePassword: "Ink\xE1bb jelsz\xF3t haszn\xE1lok",
    cancel: "M\xE9gse",
    failed: "Az ellen\u0151rz\xE9s sikertelen. Pr\xF3b\xE1lja \xFAjra."
  },
  expiry: {
    title: "A munkamenet hamarosan lej\xE1r",
    remaining: (t) => `${t} m\xFAlva kijelentkeztetj\xFCk.`,
    stay: "Maradok bejelentkezve",
    signOut: "Kijelentkez\xE9s",
    announce: (t) => `A munkamenet ${t} m\xFAlva lej\xE1r`
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  accountHu
});
//# sourceMappingURL=account.hu.cjs.map