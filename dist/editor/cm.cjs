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
var cm_exports = {};
__export(cm_exports, {
  CmHost: () => CmHost,
  lafTheme: () => lafTheme
});
module.exports = __toCommonJS(cm_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_state = require("@codemirror/state");
var import_view = require("@codemirror/view");
const lafTheme = import_view.EditorView.theme({
  "&": { color: "var(--text)", backgroundColor: "var(--bg-input)", fontSize: "0.875rem" },
  "&.cm-focused": { outline: "none" },
  ".cm-content": { fontFamily: "var(--font-mono, ui-monospace, monospace)", caretColor: "var(--text)", padding: "0.5rem 0" },
  ".cm-scroller": { fontFamily: "inherit", lineHeight: "1.25rem" },
  ".cm-cursor": { borderInlineStartColor: "var(--text)" },
  "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": { backgroundColor: "var(--primary-light)" },
  ".cm-gutters": { backgroundColor: "var(--bg-muted)", color: "var(--text-subtle)", border: "none", borderInlineEnd: "1px solid var(--border)" },
  ".cm-activeLine": { backgroundColor: "transparent" },
  ".cm-activeLineGutter": { backgroundColor: "var(--bg-card-hover)" },
  ".cm-tooltip": { backgroundColor: "var(--bg-menu)", color: "var(--text)", border: "1px solid var(--border)", borderRadius: "4px" },
  ".cm-tooltip-autocomplete ul li[aria-selected]": { backgroundColor: "var(--primary-light)", color: "var(--text)" },
  ".cm-placeholder": { color: "var(--text-subtle)" }
});
const build = (ro, label, exts) => [
  import_state.EditorState.readOnly.of(!!ro),
  import_view.EditorView.editable.of(!ro),
  import_view.EditorView.contentAttributes.of({ "aria-label": label, ...ro ? { "aria-readonly": "true" } : {} }),
  ...exts
];
function CmHost({ value, onChange, extensions, readOnly, label, minHeight, className, onReady }) {
  const host = React.useRef(null);
  const viewRef = React.useRef(null);
  const onChangeRef = React.useRef(onChange);
  onChangeRef.current = onChange;
  const onReadyRef = React.useRef(onReady);
  onReadyRef.current = onReady;
  const dynamic = React.useRef(new import_state.Compartment());
  const initial = React.useRef({ value, extensions, readOnly, label, minHeight });
  React.useEffect(() => {
    const init = initial.current;
    const view = new import_view.EditorView({
      parent: host.current,
      state: import_state.EditorState.create({
        doc: init.value,
        extensions: [
          lafTheme,
          import_view.EditorView.theme({ "&": { minHeight: init.minHeight } }),
          import_view.EditorView.updateListener.of((u) => {
            if (u.docChanged) onChangeRef.current?.(u.state.doc.toString());
          }),
          dynamic.current.of(build(init.readOnly, init.label, init.extensions))
        ]
      })
    });
    viewRef.current = view;
    onReadyRef.current?.(view);
    return () => {
      onReadyRef.current?.(null);
      view.destroy();
      viewRef.current = null;
    };
  }, []);
  React.useEffect(() => {
    viewRef.current?.dispatch({ effects: dynamic.current.reconfigure(build(readOnly, label, extensions)) });
  }, [extensions, readOnly, label]);
  React.useEffect(() => {
    const view = viewRef.current;
    if (view && view.state.doc.toString() !== value) {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } });
    }
  }, [value]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: host, className });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CmHost,
  lafTheme
});
//# sourceMappingURL=cm.cjs.map