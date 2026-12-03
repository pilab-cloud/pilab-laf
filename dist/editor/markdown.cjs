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
var markdown_exports = {};
__export(markdown_exports, {
  Markdown: () => Markdown
});
module.exports = __toCommonJS(markdown_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_react_markdown = __toESM(require("react-markdown"), 1);
var import_remark_gfm = __toESM(require("remark-gfm"), 1);
var import_rehype_sanitize = __toESM(require("rehype-sanitize"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_sanitize = require("./sanitize.cjs");
var import_mentions = require("./mentions.cjs");
const slug = (text) => text.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
const textOf = (node) => typeof node === "string" || typeof node === "number" ? String(node) : Array.isArray(node) ? node.map(textOf).join("") : React.isValidElement(node) ? textOf(node.props.children) : "";
const TOKEN = /(\/\/[^\n]*|#[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\b-?\d+(?:\.\d+)?\b|\b(?:true|false|null|const|let|var|function|return|if|else|for|while|import|export|from|class|new|async|await|def|fi|then|do|done|echo)\b)/g;
function highlightCode(code) {
  const out = [];
  let at = 0;
  let k = 0;
  for (const m of code.matchAll(TOKEN)) {
    const tok = m[0];
    if (m.index > at) out.push(code.slice(at, m.index));
    const cls = /^(\/\/|#)/.test(tok) ? "text-subtle" : /^["']/.test(tok) ? "text-ok" : /^-?\d/.test(tok) ? "text-warn" : "text-primary";
    out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cls, children: tok }, k++));
    at = m.index + tok.length;
  }
  if (at < code.length) out.push(code.slice(at));
  return out;
}
function CodeBlock({ language, code }) {
  const { t } = (0, import_i18n.useLaf)();
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef(void 0);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const copy = () => {
    void navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "my-3 overflow-hidden rounded-md border border-line bg-muted-bg", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between border-b border-line px-3 py-1 text-xs text-muted", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: language ?? "" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", onClick: copy, className: "rounded-sm px-1.5 py-0.5 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-primary", children: copied ? t.copied : t.copy })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "m-0 overflow-x-auto p-3 font-mono text-sm leading-5", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: highlightCode(code) }) })
  ] });
}
const TaskContext = React.createContext(void 0);
function heading(Tag, cls, anchors, label) {
  return function Heading({ children, node: _node, ...rest }) {
    const id = slug(textOf(children));
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, { ...rest, id: id || void 0, className: (0, import_cn.cn)("group mb-2 mt-5 font-semibold text-fg", cls), children: [
      children,
      anchors && id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: `#${id}`, "aria-label": label, className: "ms-1.5 text-subtle no-underline opacity-0 focus-visible:opacity-100 group-hover:opacity-100", children: "#" })
    ] });
  };
}
function Markdown({ children, className, resolveLink, renderReference, onTaskToggle, headingAnchors = true }) {
  const { t } = (0, import_i18n.useLaf)();
  const resolveRef = React.useRef(resolveLink);
  resolveRef.current = resolveLink;
  const toggleRef = React.useRef(onTaskToggle);
  toggleRef.current = onTaskToggle;
  const wrapRef = React.useRef(renderReference);
  wrapRef.current = renderReference;
  const components = React.useMemo(() => {
    const h = (tag, cls) => heading(tag, cls, headingAnchors, t.editorLink);
    return {
      h1: h("h1", "text-2xl"),
      h2: h("h2", "text-xl border-b border-line pb-1"),
      h3: h("h3", "text-lg"),
      h4: h("h4", "text-base"),
      h5: h("h5", "text-sm"),
      h6: h("h6", "text-sm text-muted"),
      p: ({ node: _n, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { ...p, className: "my-2 leading-6" }),
      ul: ({ node: _n, className: c, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { ...p, className: (0, import_cn.cn)("my-2 ps-6", c?.includes("contains-task-list") ? "list-none ps-1" : "list-disc") }),
      ol: ({ node: _n, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { ...p, className: "my-2 list-decimal ps-6" }),
      li: ({ node: _n, ...p }) => {
        const idx = p["data-laf-task"];
        const { ["data-laf-task"]: _t, ...rest } = p;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskContext.Provider, { value: idx === void 0 ? void 0 : { index: Number(idx), label: textOf(p.children).trim() }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { ...rest, className: (0, import_cn.cn)("my-0.5", idx !== void 0 && "flex items-start gap-2") }) });
      },
      input: function TaskInput({ node: _n, checked }) {
        const task = React.useContext(TaskContext);
        const idx = task?.index;
        const interactive = !!toggleRef.current && idx !== void 0;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "checkbox",
            "aria-label": task?.label || t.editorTaskList,
            checked: !!checked,
            disabled: !interactive,
            readOnly: !interactive,
            onChange: (e) => idx !== void 0 && toggleRef.current?.(idx, e.target.checked),
            className: "mt-1.5 accent-primary"
          }
        );
      },
      blockquote: ({ node: _n, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { ...p, className: "my-3 border-s-4 border-line-strong ps-3 text-muted" }),
      hr: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-4 border-line" }),
      table: ({ node: _n, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-3 overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", { ...p, className: "w-full border-collapse text-sm" }) }),
      th: ({ node: _n, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { ...p, className: "border border-line bg-muted-bg px-2 py-1 text-start font-semibold" }),
      td: ({ node: _n, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { ...p, className: "border border-line px-2 py-1" }),
      img: ({ node: _n, src, alt, title }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: typeof src === "string" ? src : void 0, alt: alt ?? "", title, loading: "lazy", decoding: "async", className: "my-2 h-auto max-w-full" }),
      pre: ({ node: _n, children: kids }) => {
        const code = React.Children.toArray(kids)[0];
        const props = React.isValidElement(code) ? code.props : {};
        const language = /language-([\w+#.-]+)/.exec(props.className ?? "")?.[1];
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, { language, code: textOf(props.children).replace(/\n$/, "") });
      },
      code: ({ node: _n, className: c, children: kids }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: (0, import_cn.cn)(c, "rounded-sm bg-muted-bg px-1 py-0.5 font-mono text-[0.9em]"), children: kids }),
      a: ({ node: _n, href, children: kids, ...p }) => {
        const props = p;
        const kind = props["data-laf-kind"];
        const internal = href && /^(mention|issue):/.exec(href);
        if (internal || kind) {
          const ref = { kind: internal ? internal[1] : kind, id: href ? href.slice(href.indexOf(":") + 1) : String(props["data-laf-ref"] ?? "") };
          const target = resolveRef.current?.(ref);
          const chip = "rounded-sm bg-primary-light px-1 font-medium text-primary";
          const el = target ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: (0, import_sanitize.safeUrl)(target, ["http", "https", "mailto"]), className: (0, import_cn.cn)(chip, "no-underline hover:underline"), "data-kind": ref.kind, children: kids }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: chip, "data-kind": ref.kind, children: kids });
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: wrapRef.current ? wrapRef.current(ref, el) : el });
        }
        const external = !!href && /^(https?:)?\/\//i.test(href);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "a",
          {
            href,
            title: typeof props.title === "string" ? props.title : void 0,
            className: "text-primary underline",
            ...external ? { target: "_blank" } : {},
            rel: "noopener noreferrer nofollow ugc",
            children: kids
          }
        );
      }
    };
  }, [headingAnchors, t.editorLink]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("text-sm text-fg [overflow-wrap:anywhere]", className), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_react_markdown.default,
    {
      remarkPlugins: [import_remark_gfm.default, import_mentions.remarkReferences, import_mentions.remarkTaskIndex],
      rehypePlugins: [[import_rehype_sanitize.default, import_sanitize.markdownSchema]],
      urlTransform: (url, key) => (0, import_sanitize.safeUrl)(url, key === "src" ? ["http", "https"] : void 0),
      components,
      skipHtml: true,
      children
    }
  ) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Markdown
});
//# sourceMappingURL=markdown.cjs.map