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
var sanitize_exports = {};
__export(sanitize_exports, {
  SAFE_HREF_PROTOCOLS: () => SAFE_HREF_PROTOCOLS,
  SAFE_SRC_PROTOCOLS: () => SAFE_SRC_PROTOCOLS,
  markdownSchema: () => markdownSchema,
  safeUrl: () => safeUrl
});
module.exports = __toCommonJS(sanitize_exports);
var import_rehype_sanitize = require("rehype-sanitize");
const SAFE_HREF_PROTOCOLS = ["http", "https", "mailto", "mention", "issue"];
const SAFE_SRC_PROTOCOLS = ["http", "https"];
const markdownSchema = {
  ...import_rehype_sanitize.defaultSchema,
  tagNames: [
    "p",
    "br",
    "hr",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "blockquote",
    "pre",
    "code",
    "em",
    "strong",
    "del",
    "ul",
    "ol",
    "li",
    "a",
    "img",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "input",
    "span"
  ],
  protocols: { href: SAFE_HREF_PROTOCOLS, src: SAFE_SRC_PROTOCOLS },
  attributes: {
    a: ["href", "title", "dataLafKind", "dataLafRef"],
    span: ["dataLafKind", "dataLafRef"],
    img: ["src", "alt", "title", "width", "height"],
    code: [["className", /^language-[\w+#.-]+$/]],
    li: [["className", "task-list-item"], "dataLafTask"],
    ul: [["className", "contains-task-list"]],
    ol: [["className", "contains-task-list"]],
    input: [["type", "checkbox"], "checked", "disabled"],
    th: [["align", /^(left|right|center)$/]],
    td: [["align", /^(left|right|center)$/]]
  },
  strip: ["script", "style", "iframe", "object", "embed", "svg", "math", "form", "textarea", "select", "button"]
};
function safeUrl(url, allowed = SAFE_HREF_PROTOCOLS) {
  const trimmed = url.trim();
  const compact = trimmed.replace(/[\u0000-\u0020\u007f-\u009f]/g, "");
  const m = /^([a-z][a-z0-9+.-]*):/i.exec(compact);
  if (!m) return compact.startsWith("//") ? "" : trimmed;
  return allowed.includes(m[1].toLowerCase()) ? trimmed : "";
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SAFE_HREF_PROTOCOLS,
  SAFE_SRC_PROTOCOLS,
  markdownSchema,
  safeUrl
});
//# sourceMappingURL=sanitize.cjs.map