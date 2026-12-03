const MENTION = /(^|[\s(])@([A-Za-z0-9][A-Za-z0-9_.-]*)/g;
const ISSUE = /(^|[\s(])#([A-Z][A-Z0-9]*-\d+|\d+)\b/g;
function splitText(value) {
  const hits = [];
  for (const [re, kind] of [[MENTION, "mention"], [ISSUE, "issue"]]) {
    re.lastIndex = 0;
    for (let m = re.exec(value); m; m = re.exec(value)) {
      const start = m.index + m[1].length;
      hits.push({ start, end: m.index + m[0].length, kind, id: m[2] });
    }
  }
  if (!hits.length) return null;
  hits.sort((a, b) => a.start - b.start);
  const out = [];
  let at = 0;
  for (const h of hits) {
    if (h.start < at) continue;
    if (h.start > at) out.push({ type: "text", value: value.slice(at, h.start) });
    const text = value.slice(h.start, h.end);
    out.push({
      type: "link",
      url: `${h.kind}:${h.id}`,
      children: [{ type: "text", value: text }],
      data: { hProperties: { dataLafKind: h.kind, dataLafRef: h.id } }
    });
    at = h.end;
  }
  if (at < value.length) out.push({ type: "text", value: value.slice(at) });
  return out;
}
function walk(node) {
  if (!node.children || node.type === "link" || node.type === "linkReference" || node.type === "inlineCode" || node.type === "code") return;
  const next = [];
  for (const child of node.children) {
    if (child.type === "text" && child.value) {
      const parts = splitText(child.value);
      if (parts) next.push(...parts);
      else next.push(child);
    } else {
      walk(child);
      next.push(child);
    }
  }
  node.children = next;
}
function remarkReferences() {
  return (tree) => walk(tree);
}
function remarkTaskIndex() {
  return (tree) => {
    let n = 0;
    const visit = (node) => {
      if (node.type === "listItem" && node.checked != null) {
        node.data = { ...node.data, hProperties: { ...node.data?.hProperties, dataLafTask: n++ } };
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
const MENTION_RE = /(?:^|[\s(])@([A-Za-z0-9_.-]*)$/;
function createMentionCompletion(get) {
  return async (ctx) => {
    const line = ctx.state.doc.lineAt(ctx.pos);
    const before = line.text.slice(0, ctx.pos - line.from);
    const { mentions, references } = get();
    const at = mentions ? MENTION_RE.exec(before) : null;
    if (at && mentions) {
      const query = at[1];
      const items = await mentions(query);
      if (ctx.aborted) return null;
      const from = ctx.pos - query.length - 1;
      const options = items.map((i) => ({
        label: `@${i.label}`,
        detail: i.id === i.label ? void 0 : i.id,
        type: "text",
        apply: `[@${i.label}](mention:${i.id})`
      }));
      return { from, options, filter: false };
    }
    const hash = references ? /(?:\s)#([A-Za-z0-9-]*)$/.exec(before) : null;
    if (hash && references) {
      const query = hash[1];
      const items = await references(query);
      if (ctx.aborted) return null;
      const from = ctx.pos - query.length - 1;
      const options = items.map((i) => ({
        label: `#${i.key}`,
        detail: i.title,
        info: i.status,
        type: "text",
        apply: `[#${i.key}](issue:${i.key})`
      }));
      return { from, options, filter: false };
    }
    return null;
  };
}
export {
  createMentionCompletion,
  remarkReferences,
  remarkTaskIndex
};
//# sourceMappingURL=mentions.js.map