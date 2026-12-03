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
var code_editor_exports = {};
__export(code_editor_exports, {
  CodeEditor: () => CodeEditor,
  jsonDiagnostics: () => jsonDiagnostics,
  tabKeymap: () => tabKeymap
});
module.exports = __toCommonJS(code_editor_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_commands = require("@codemirror/commands");
var import_lang_json = require("@codemirror/lang-json");
var import_lang_yaml = require("@codemirror/lang-yaml");
var import_language = require("@codemirror/language");
var import_state = require("@codemirror/state");
var import_view = require("@codemirror/view");
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_cm = require("./cm.cjs");
const setDiagnostics = import_state.StateEffect.define();
const diagnosticField = import_state.StateField.define({
  create: () => [],
  update: (v, tr) => {
    for (const e of tr.effects) if (e.is(setDiagnostics)) return e.value;
    return v;
  }
});
class ErrorMarker extends import_view.GutterMarker {
  constructor(message) {
    super();
    this.message = message;
  }
  message;
  eq(o) {
    return o.message === this.message;
  }
  toDOM() {
    const el = document.createElement("span");
    el.textContent = "\u25CF";
    el.title = this.message;
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", this.message);
    el.style.color = "var(--error)";
    return el;
  }
}
const errorLines = import_view.EditorView.decorations.compute([diagnosticField], (state) => {
  const ranges = state.field(diagnosticField).flatMap((d) => {
    if (d.line < 1 || d.line > state.doc.lines) return [];
    return [import_view.Decoration.line({ attributes: { style: "background-color: var(--error-bg)" } }).range(state.doc.line(d.line).from)];
  });
  return import_view.Decoration.set(ranges, true);
});
const errorGutter = (0, import_view.gutter)({
  class: "cm-laf-errors",
  lineMarker(view, line) {
    const n = view.state.doc.lineAt(line.from).number;
    const d = view.state.field(diagnosticField).find((x) => x.line === n);
    return d ? new ErrorMarker(d.message) : null;
  },
  lineMarkerChange: (u) => u.transactions.some((t) => t.effects.some((e) => e.is(setDiagnostics))),
  initialSpacer: () => new ErrorMarker("")
});
function jsonDiagnostics(text) {
  if (!text.trim()) return [];
  try {
    JSON.parse(text);
    return [];
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    const pos = /position (\d+)/.exec(message)?.[1];
    const line = pos ? text.slice(0, Number(pos)).split("\n").length : Number(/line (\d+)/.exec(message)?.[1] ?? 1);
    return [{ line, message }];
  }
}
function tabKeymap() {
  let escaped = false;
  const leave = () => {
    if (!escaped) return false;
    escaped = false;
    return true;
  };
  return [
    import_view.EditorView.domEventHandlers({ blur: () => void (escaped = false) }),
    import_view.keymap.of([
      {
        key: "Escape",
        run: () => {
          escaped = true;
          return false;
        }
      },
      { key: "Tab", run: (v) => leave() ? false : (0, import_commands.indentMore)(v), shift: (v) => leave() ? false : (0, import_commands.indentLess)(v) }
    ])
  ];
}
const languages = { json: () => (0, import_lang_json.json)(), yaml: () => (0, import_lang_yaml.yaml)(), text: () => [] };
function CodeEditor({ value, onChange, language = "json", label, rows = 10, readOnly, diagnostics, className }) {
  const { t } = (0, import_i18n.useLaf)();
  const view = React.useRef(null);
  const diagRef = React.useRef(diagnostics);
  diagRef.current = diagnostics;
  const extensions = React.useMemo(
    () => [
      (0, import_view.lineNumbers)(),
      diagnosticField,
      errorGutter,
      errorLines,
      (0, import_commands.history)(),
      (0, import_view.drawSelection)(),
      (0, import_language.indentOnInput)(),
      (0, import_language.bracketMatching)(),
      (0, import_view.highlightActiveLine)(),
      (0, import_language.syntaxHighlighting)(import_language.defaultHighlightStyle, { fallback: true }),
      tabKeymap(),
      import_view.keymap.of([...import_commands.defaultKeymap, ...import_commands.historyKeymap]),
      languages[language]()
    ],
    [language]
  );
  const onReady = React.useCallback((v) => {
    view.current = v;
    v?.dispatch({ effects: setDiagnostics.of(diagRef.current ?? []) });
  }, []);
  React.useEffect(() => {
    view.current?.dispatch({ effects: setDiagnostics.of(diagnostics ?? []) });
  }, [diagnostics, extensions]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("overflow-hidden rounded-md border border-line bg-input focus-within:border-primary", className), "data-language": language, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_cm.CmHost, { value, onChange, extensions, readOnly, label: label || t.editorCodeEditor, minHeight: `${rows * 1.25 + 1}rem`, onReady }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CodeEditor,
  jsonDiagnostics,
  tabKeymap
});
//# sourceMappingURL=code-editor.cjs.map