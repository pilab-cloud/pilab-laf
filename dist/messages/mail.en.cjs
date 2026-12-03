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
var mail_en_exports = {};
__export(mail_en_exports, {
  mailEn: () => mailEn
});
module.exports = __toCommonJS(mail_en_exports);
const mailEn = {
  queueStatus: { PENDING: "Pending", DELIVERED: "Delivered", TRANSIENT_FAILURE: "Retrying", PERMANENT_FAILURE: "Failed", UNKNOWN: "Unknown" },
  quota: {
    label: "Storage quota",
    usage: (used, total, pct) => `${used} of ${total} (${pct})`,
    unlimited: (used) => `${used} used, no quota`
  },
  health: {
    label: "Service health",
    status: { up: "Operational", degraded: "Degraded", down: "Down", unknown: "Unknown" }
  },
  dns: {
    label: "DNS records",
    type: "Type",
    host: "Host",
    value: "Value",
    purpose: "Purpose",
    status: "Status",
    copy: (host) => `Copy value of ${host}`,
    copied: "Copied",
    empty: "No DNS records",
    state: { verified: "Verified", missing: "Missing", mismatch: "Mismatch", optional: "Optional", unknown: "Not checked" }
  },
  timeline: { label: "Delivery timeline", elapsed: (ms) => `+${ms}`, empty: "No hops recorded" }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  mailEn
});
//# sourceMappingURL=mail.en.cjs.map