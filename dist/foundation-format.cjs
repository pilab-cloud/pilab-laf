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
var foundation_format_exports = {};
__export(foundation_format_exports, {
  createFormatters: () => createFormatters
});
module.exports = __toCommonJS(foundation_format_exports);
const LEGACY = ["B", "KB", "MB", "GB", "TB", "PB"];
const IEC = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"];
const SI = ["B", "kB", "MB", "GB", "TB", "PB"];
function scale(n, base, units) {
  let i = 0;
  let v = n;
  while (Math.abs(v) >= base && i < units.length - 1) {
    v /= base;
    i++;
  }
  return { v, unit: units[i], i };
}
const toDate = (d) => d instanceof Date ? d : new Date(d);
function createFormatters(defaults = {}) {
  const num = (locale, o) => new Intl.NumberFormat(locale ?? defaults.locale, o);
  const pick = (v, i, locale, max) => num(locale, { maximumFractionDigits: max ?? (i === 0 ? 0 : Math.abs(v) < 10 ? 1 : 0) }).format(v);
  return {
    bytes(n, opts) {
      const o = typeof opts === "string" ? { locale: opts } : opts ?? {};
      const base = o.base ?? 1024;
      const { v, unit, i } = scale(n, base, o.base === 1024 ? IEC : o.base === 1e3 ? SI : LEGACY);
      const max = o.maximumFractionDigits ?? (o.base === 1e3 && i > 0 && Math.abs(v) < 10 ? 2 : void 0);
      return `${pick(v, i, o.locale, max)} ${unit}`;
    },
    bitrate(n, o) {
      const { v, unit, i } = scale(n, 1e3, ["bit/s", "kbit/s", "Mbit/s", "Gbit/s", "Tbit/s"]);
      return `${pick(v, i, o?.locale)} ${unit}`;
    },
    frequency(hz, o) {
      const { v, unit, i } = scale(hz, 1e3, ["Hz", "kHz", "MHz", "GHz", "THz"]);
      return `${pick(v, i, o?.locale)} ${unit}`;
    },
    duration(ms, o) {
      const total = Math.max(0, Math.round(ms / 1e3));
      const d = Math.floor(total / 86400);
      const h = Math.floor(total % 86400 / 3600);
      const m = Math.floor(total % 3600 / 60);
      const s = total % 60;
      if (o?.style === "clock") {
        const p = (x) => String(x).padStart(2, "0");
        return `${p(d * 24 + h)}:${p(m)}:${p(s)}`;
      }
      if (ms > 0 && ms < 1e3) return `${num(o?.locale).format(Math.round(ms))} ms`;
      const f = num(o?.locale);
      const parts = [[d, "d"], [h, "h"], [m, "min"], [s, "s"]].filter(([x]) => x > 0).slice(0, 2);
      return parts.length ? parts.map(([x, u]) => `${f.format(x)} ${u}`).join(" ") : `${f.format(0)} s`;
    },
    percent(ratio, o) {
      return num(o?.locale, { style: "percent", maximumFractionDigits: o?.fractionDigits ?? 0 }).format(ratio);
    },
    relative(date, o) {
      const now = o?.now === void 0 ? Date.now() : +toDate(o.now);
      const diff = (+toDate(date) - now) / 1e3;
      const steps = [["year", 31536e3], ["month", 2592e3], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
      const rtf = new Intl.RelativeTimeFormat(o?.locale ?? defaults.locale, { numeric: "auto" });
      for (const [unit, secs] of steps) if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
      return rtf.format(Math.round(diff), "second");
    },
    dateTime(date, o) {
      return new Intl.DateTimeFormat(o?.locale ?? defaults.locale, {
        dateStyle: o?.dateStyle ?? "medium",
        timeStyle: o?.timeStyle ?? "medium",
        timeZone: o?.utc ? "UTC" : o?.timeZone ?? defaults.timeZone
      }).format(toDate(date));
    }
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createFormatters
});
//# sourceMappingURL=foundation-format.cjs.map