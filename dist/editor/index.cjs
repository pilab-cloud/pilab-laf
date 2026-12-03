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
var editor_exports = {};
__export(editor_exports, {
  CodeEditor: () => import_code_editor.CodeEditor,
  Markdown: () => import_markdown.Markdown,
  MarkdownEditor: () => import_markdown_editor.MarkdownEditor,
  createMentionCompletion: () => import_mentions.createMentionCompletion,
  jsonDiagnostics: () => import_code_editor.jsonDiagnostics,
  markdownSchema: () => import_sanitize.markdownSchema,
  safeUrl: () => import_sanitize.safeUrl
});
module.exports = __toCommonJS(editor_exports);
var import_code_editor = require("./code-editor.cjs");
var import_markdown = require("./markdown.cjs");
var import_markdown_editor = require("./markdown-editor.cjs");
var import_sanitize = require("./sanitize.cjs");
var import_mentions = require("./mentions.cjs");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CodeEditor,
  Markdown,
  MarkdownEditor,
  createMentionCompletion,
  jsonDiagnostics,
  markdownSchema,
  safeUrl
});
//# sourceMappingURL=index.cjs.map