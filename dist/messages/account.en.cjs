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
var account_en_exports = {};
__export(account_en_exports, {
  accountEn: () => accountEn
});
module.exports = __toCommonJS(account_en_exports);
const accountEn = {
  sessions: {
    thisDevice: "This device",
    revoke: "Revoke session",
    revokeOthers: "Sign out other sessions",
    revokeOthersTitle: "Sign out other sessions?",
    revokeOthersBody: "Every session except this device will be signed out.",
    lastActive: "Last active",
    user: "User",
    empty: "No active sessions",
    cancel: "Cancel"
  },
  apiKeys: {
    create: "Create key",
    createTitle: "Create API key",
    name: "Name",
    expiry: "Expiry",
    scopes: "Scopes",
    never: "Never",
    days: (n) => `${n} days`,
    created: "Created",
    expires: "Expires",
    lastUsed: "Last used",
    neverUsed: "Never used",
    revoke: "Revoke",
    revoked: "Revoked",
    rotate: "Rotate",
    secretLabel: "Your new secret",
    secretNotice: "Copy this secret now. It will not be shown again.",
    acknowledge: "I have stored this secret",
    done: "Done",
    cancel: "Cancel",
    empty: "No keys yet",
    revokeTitle: "Revoke key?",
    revokeBody: "Applications using this key will stop working immediately.",
    error: "Something went wrong. Try again."
  },
  factors: {
    password: "Password",
    passwordChanged: "Last changed",
    passwordNever: "Never changed",
    changePassword: "Change password",
    totp: "Authenticator app (TOTP)",
    totpOn: "Enabled",
    totpOff: "Not set up",
    enable: "Enable",
    disable: "Disable",
    passkeys: "Passkeys",
    addPasskey: "Add passkey",
    renamePasskey: "Passkey name",
    removePasskey: "Remove passkey",
    created: "Created",
    lastUsed: "Last used",
    neverUsed: "Never used",
    noPasskeys: "No passkeys registered",
    recovery: "Recovery codes",
    recoveryRemaining: (n) => `${n} remaining`,
    regenerate: "Regenerate",
    recoveryTitle: "New recovery codes",
    recoveryNotice: "Store these codes safely. They will not be shown again.",
    acknowledge: "I have stored these codes",
    done: "Done",
    cancel: "Cancel",
    removeTitle: "Remove second factor?",
    removeBody: "This second factor will no longer protect the account.",
    removeLastWarning: "This is your last second factor. Your account will be protected by the password only.",
    remove: "Remove"
  },
  reauth: {
    title: "Confirm it's you",
    description: "This action requires you to verify your identity.",
    password: "Password",
    confirm: "Confirm",
    usePasskey: "Use a passkey",
    usePassword: "Use password instead",
    cancel: "Cancel",
    failed: "Verification failed. Try again."
  },
  expiry: {
    title: "Your session is about to expire",
    remaining: (t) => `You will be signed out in ${t}.`,
    stay: "Stay signed in",
    signOut: "Sign out",
    announce: (t) => `Session expires in ${t}`
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  accountEn
});
//# sourceMappingURL=account.en.cjs.map