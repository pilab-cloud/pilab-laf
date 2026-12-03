"use strict";
"use client";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var markdown_editor_exports = {};
__export(markdown_editor_exports, {
  MarkdownEditor: () => MarkdownEditor
});
module.exports = __toCommonJS(markdown_editor_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_autocomplete = require("@codemirror/autocomplete");
var import_commands = require("@codemirror/commands");
var import_lang_markdown = require("@codemirror/lang-markdown");
var import_state = require("@codemirror/state");
var import_view = require("@codemirror/view");
var import_cn = require("../cn.cjs");
var import_utils = require("../utils.cjs");
var import_i18n = require("../i18n.cjs");
var import_cm = require("./cm.cjs");
var import_code_editor = require("./code-editor.cjs");
var import_markdown = require("./markdown.cjs");
var import_mentions = require("./mentions.cjs");
function wrap(view, before, after, fallback) {
  const sel = view.state.selection.main;
  const text = sel.empty ? fallback : view.state.sliceDoc(sel.from, sel.to);
  view.dispatch({
    changes: { from: sel.from, to: sel.to, insert: before + text + after },
    selection: { anchor: sel.from + before.length, head: sel.from + before.length + text.length }
  });
  view.focus();
}
function prefixLines(view, prefix) {
  const { from, to } = view.state.selection.main;
  const first = view.state.doc.lineAt(from);
  const last = view.state.doc.lineAt(to);
  const changes = [];
  for (let n = first.number; n <= last.number; n++) {
    const line = view.state.doc.line(n);
    if (!line.text.startsWith(prefix)) changes.push({ from: line.from, insert: prefix });
  }
  view.dispatch({ changes });
  view.focus();
}
function run(view, action) {
  switch (action) {
    case "bold":
      return wrap(view, "**", "**", "bold");
    case "italic":
      return wrap(view, "_", "_", "italic");
    case "code": {
      const multi = view.state.sliceDoc(view.state.selection.main.from, view.state.selection.main.to).includes("\n");
      return multi ? wrap(view, "```\n", "\n```", "") : wrap(view, "`", "`", "code");
    }
    case "link": {
      const sel = view.state.selection.main;
      const text = sel.empty ? "text" : view.state.sliceDoc(sel.from, sel.to);
      const url = "https://";
      view.dispatch({
        changes: { from: sel.from, to: sel.to, insert: `[${text}](${url})` },
        selection: { anchor: sel.from + text.length + 3, head: sel.from + text.length + 3 + url.length }
      });
      return view.focus();
    }
    case "list":
      return prefixLines(view, "- ");
    case "taskList":
      return prefixLines(view, "- [ ] ");
    case "quote":
      return prefixLines(view, "> ");
  }
}
const TOOLS = [
  { action: "bold", key: "bold", glyph: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "B" }), hint: "Mod-b" },
  { action: "italic", key: "italic", glyph: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "I" }), hint: "Mod-i" },
  { action: "code", key: "code", glyph: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono", children: "</>" }) },
  { action: "link", key: "link", glyph: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, children: "\u{1F517}\uFE0E" }), hint: "Mod-k" },
  { action: "list", key: "list", glyph: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u2022\u2261" }) },
  { action: "taskList", key: "taskList", glyph: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u2611" }) },
  { action: "quote", key: "quote", glyph: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u275D" }) }
];
let uploadSeq = 0;
function MarkdownEditor({
  value,
  defaultValue = "",
  onChange,
  onSubmit,
  onUpload,
  uploadAccept = (f) => f.type.startsWith("image/"),
  mentions,
  references,
  resolveLink,
  renderReference,
  placeholder,
  rows = 8,
  readOnly,
  split = true,
  labels,
  className
}) {
  const { t } = (0, import_i18n.useLaf)();
  const L = {
    write: t.editorWrite,
    preview: t.editorPreview,
    toolbar: t.editorToolbar,
    bold: t.editorBold,
    italic: t.editorItalic,
    code: t.editorCode,
    link: t.editorLink,
    list: t.editorList,
    taskList: t.editorTaskList,
    quote: t.editorQuote,
    uploading: t.editorUploading,
    nothingToPreview: t.editorNothingToPreview,
    suggestions: t.editorMentions,
    editor: t.editorMarkdownEditor,
    ...labels
  };
  const [text, setText] = (0, import_utils.useControllableState)({ value, defaultValue, onChange });
  const [tab, setTab] = React.useState("write");
  const view = React.useRef(null);
  const textRef = React.useRef(text);
  textRef.current = text;
  const live = React.useRef({ onSubmit, onUpload, uploadAccept, mentions, references, uploading: L.uploading, setText });
  live.current = { onSubmit, onUpload, uploadAccept, mentions, references, uploading: L.uploading, setText };
  const upload = React.useCallback((files, at) => {
    const v = view.current;
    const { onUpload: up, uploadAccept: ok, uploading } = live.current;
    if (!v || !up) return false;
    const accepted = files.filter(ok);
    if (!accepted.length) return false;
    let pos = at ?? v.state.selection.main.head;
    for (const file of accepted) {
      const id2 = ++uploadSeq;
      const marker = (pct) => `![${uploading}${pct == null ? "\u2026" : ` ${pct}%`} ${file.name}](upload:${id2})`;
      let current = marker();
      v.dispatch({ changes: { from: pos, insert: current + "\n" } });
      pos += current.length + 1;
      const replace = (next) => {
        const doc = v.state.doc.toString();
        const i = doc.indexOf(current);
        if (i < 0) return;
        v.dispatch({ changes: { from: i, to: i + current.length + (next ? 0 : 1), insert: next } });
        current = next;
      };
      up(file, (p) => replace(marker(Math.round(p)))).then((url) => replace(`![${file.name}](${url})`)).catch(() => replace(""));
    }
    return true;
  }, []);
  const extensions = React.useMemo(() => {
    const complete = (0, import_mentions.createMentionCompletion)(() => ({ mentions: live.current.mentions, references: live.current.references }));
    return [
      (0, import_commands.history)(),
      (0, import_view.drawSelection)(),
      (0, import_autocomplete.closeBrackets)(),
      import_view.EditorView.lineWrapping,
      (0, import_lang_markdown.markdown)(),
      (0, import_autocomplete.autocompletion)({ override: [complete], icons: false }),
      (0, import_code_editor.tabKeymap)(),
      import_state.Prec.highest(
        import_view.keymap.of([
          { key: "Mod-Enter", run: (v) => (live.current.onSubmit?.(v.state.doc.toString()), true) },
          { key: "Mod-b", run: (v) => (run(v, "bold"), true) },
          { key: "Mod-i", run: (v) => (run(v, "italic"), true) },
          { key: "Mod-k", run: (v) => (run(v, "link"), true) }
        ])
      ),
      import_view.keymap.of([...import_commands.defaultKeymap, ...import_commands.historyKeymap]),
      import_view.EditorView.domEventHandlers({
        paste(e) {
          const files = Array.from(e.clipboardData?.files ?? []);
          if (files.length && upload(files)) {
            e.preventDefault();
            return true;
          }
          return false;
        },
        drop(e, v) {
          const files = Array.from(e.dataTransfer?.files ?? []);
          if (files.length && upload(files, v.posAtCoords({ x: e.clientX, y: e.clientY }) ?? void 0)) {
            e.preventDefault();
            return true;
          }
          return false;
        }
      }),
      ...placeholder ? [(0, import_view.placeholder)(placeholder)] : []
    ];
  }, [placeholder, upload]);
  const onReady = React.useCallback((v) => {
    view.current = v;
  }, []);
  const id = React.useId();
  const tabId = (n) => `${id}-${n}`;
  const onTabKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const next = tab === "write" ? "preview" : "write";
      setTab(next);
      document.getElementById(tabId(next))?.focus();
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("rounded-md border border-line bg-surface focus-within:border-primary", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-line px-2 py-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "tablist", "aria-label": L.editor, className: (0, import_cn.cn)("flex gap-1", split && "lg:invisible"), onKeyDown: onTabKey, children: ["write", "preview"].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          id: tabId(n),
          type: "button",
          role: "tab",
          "aria-selected": tab === n,
          "aria-controls": tabId(`${n}-panel`),
          tabIndex: tab === n ? 0 : -1,
          onClick: () => setTab(n),
          className: (0, import_cn.cn)("rounded-sm px-2 py-1 text-sm focus-visible:outline-2 focus-visible:outline-primary", tab === n ? "bg-primary-light font-medium text-primary" : "text-muted hover:bg-surface-hover"),
          children: L[n]
        },
        n
      )) }),
      !readOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "toolbar", "aria-label": L.toolbar, className: (0, import_cn.cn)("flex gap-0.5", tab === "preview" && "invisible lg:visible"), children: TOOLS.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          "aria-label": L[tool.key],
          title: L[tool.key],
          tabIndex: tab === "preview" ? -1 : 0,
          onMouseDown: (e) => e.preventDefault(),
          onClick: () => view.current && run(view.current, tool.action),
          className: "inline-flex size-7 items-center justify-center rounded-sm text-sm text-muted hover:bg-surface-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-primary",
          children: tool.glyph
        },
        tool.action
      )) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)(split && "lg:grid lg:grid-cols-2 lg:divide-x lg:divide-line rtl:lg:divide-x-reverse"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: tabId("write-panel"), role: "tabpanel", "aria-labelledby": tabId("write"), className: (0, import_cn.cn)(tab === "write" ? "block" : split ? "hidden lg:block" : "hidden", "min-w-0"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_cm.CmHost, { value: text, onChange: setText, extensions, readOnly, label: L.editor, minHeight: `${rows * 1.25 + 1}rem`, onReady }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: tabId("preview-panel"), role: "tabpanel", "aria-labelledby": tabId("preview"), className: (0, import_cn.cn)("min-w-0 p-3", tab === "preview" ? "block" : split ? "hidden lg:block" : "hidden"), children: text.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_markdown.Markdown, { resolveLink, renderReference, children: text }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 text-sm text-subtle", children: L.nothingToPreview }) })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MarkdownEditor
});
//# sourceMappingURL=markdown-editor.cjs.map