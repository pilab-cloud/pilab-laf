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
var tracker_exports = {};
__export(tracker_exports, {
  ActivityTimeline: () => ActivityTimeline,
  HoverCard: () => HoverCard,
  IssueCard: () => IssueCard,
  IssueRow: () => IssueRow,
  Label: () => Label,
  LabelPicker: () => LabelPicker,
  LabelSwatch: () => LabelSwatch,
  OptionPicker: () => OptionPicker,
  ProgressSummary: () => ProgressSummary,
  PropertiesPane: () => PropertiesPane,
  Reactions: () => Reactions
});
module.exports = __toCommonJS(tracker_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_cmdk = require("cmdk");
var HoverCardPrimitive = __toESM(require("@radix-ui/react-hover-card"), 1);
var PopoverPrimitive = __toESM(require("@radix-ui/react-popover"), 1);
var TooltipPrimitive = __toESM(require("@radix-ui/react-tooltip"), 1);
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_tracker = require("../messages/tracker.en.cjs");
var import_display = require("./display.cjs");
var import_extras = require("./extras.cjs");
var import_combobox = require("./combobox.cjs");
var import_menu = require("./menu.cjs");
var import_primitives = require("./primitives.cjs");
var import_label_slot = require("./label-slot.cjs");
const lafDefaults = { tracker: import_tracker.trackerEn };
const useLaf = () => (0, import_i18n.useLafDefaults)(lafDefaults);
function Tip({ content, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPrimitive.Provider, { delayDuration: 300, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipPrimitive.Root, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPrimitive.Trigger, { asChild: true, children }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPrimitive.Content, { sideOffset: 6, className: "z-60 rounded-md border border-line-strong bg-menu px-2 py-1 text-xs text-fg", children: content }) })
  ] }) });
}
const withLabels = (defaults, labels) => ({ ...defaults, ...labels });
function Label({ slot, description, onRemove, removeLabel, children }) {
  const chip = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.Chip, { color: slot, onRemove, removeLabel, children });
  return description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tip, { content: description, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-flex", children: chip }) }) : chip;
}
function LabelSwatch({ slot, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: (0, import_cn.cn)("inline-block size-3 shrink-0 rounded-xs", className), style: { backgroundColor: `var(--label-${slot})` } });
}
function LabelPicker({
  labels,
  value,
  onChange,
  onCreate,
  text,
  disabled
}) {
  const l = withLabels(useLaf().t.components.tracker.labelPicker, text);
  const [slot, setSlot] = React.useState(1);
  const byId = React.useMemo(() => new Map(labels.map((x) => [x.id, x])), [labels]);
  const options = labels.map((x) => ({ value: x.id, label: x.name, description: x.description }));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_combobox.Combobox,
      {
        multiple: true,
        label: l.label,
        placeholder: l.placeholder,
        options,
        value: options.filter((o) => value.includes(o.value)),
        onChange: (v) => onChange(v.map((o) => o.value)),
        disabled,
        onCreate: onCreate ? (name) => onCreate({ name, slot }) : void 0,
        createLabel: l.create,
        renderOption: (o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelSwatch, { slot: byId.get(o.value)?.slot ?? 1 }),
          o.label
        ] })
      }
    ),
    onCreate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "radiogroup", "aria-label": l.newColour, className: "flex flex-wrap gap-1", children: import_label_slot.LABEL_SLOTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": slot === s,
        "aria-label": l.colour(s),
        disabled,
        onClick: () => setSlot(s),
        className: (0, import_cn.cn)("grid size-6 place-items-center rounded-sm border bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-primary", slot === s ? "border-fg" : "border-transparent"),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelSwatch, { slot: s, className: "size-4" })
      },
      s
    )) })
  ] });
}
const DEFAULT_EMOJI = ["\u{1F44D}", "\u{1F44E}", "\u{1F604}", "\u{1F389}", "\u2764\uFE0F", "\u{1F440}"];
function Reactions({
  reactions,
  onToggle,
  palette = DEFAULT_EMOJI,
  readOnly,
  text
}) {
  const l = withLabels(useLaf().t.components.tracker.reaction, text);
  const [open, setOpen] = React.useState(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-1", children: [
    reactions.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tip, { content: l.reactedBy(r.emoji, r.users), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        "aria-pressed": !!r.reacted,
        "aria-label": l.toggle(r.emoji, r.users.length),
        disabled: readOnly,
        onClick: () => onToggle(r.emoji),
        className: (0, import_cn.cn)(
          "inline-flex h-6 items-center gap-1 rounded-sm border px-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-primary",
          r.reacted ? "border-primary/35 bg-primary-light text-primary" : "border-line bg-muted-bg text-fg"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, children: r.emoji }),
          r.users.length
        ]
      }
    ) }, r.emoji)),
    !readOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverPrimitive.Root, { open, onOpenChange: setOpen, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        PopoverPrimitive.Trigger,
        {
          "aria-label": l.add,
          className: "inline-flex size-6 items-center justify-center rounded-sm border border-line bg-transparent text-muted outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-primary",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.SmilePlus, { className: "size-3.5", "aria-hidden": true })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Content, { sideOffset: 4, align: "start", className: "z-50 flex gap-1 rounded-md border border-line-strong bg-menu p-1", children: palette.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          "aria-label": e,
          className: "size-7 rounded-sm border-0 bg-transparent hover:bg-surface-hover",
          onClick: () => {
            onToggle(e);
            setOpen(false);
          },
          children: e
        },
        e
      )) }) })
    ] })
  ] });
}
function ActivityTimeline({
  items,
  composer,
  collapseAfter = 3,
  text
}) {
  const l = withLabels(useLaf().t.components.tracker.timeline, text);
  const [expanded, setExpanded] = React.useState(/* @__PURE__ */ new Set());
  const rows = React.useMemo(() => {
    const out = [];
    let run = [];
    const flush = () => {
      if (run.length > collapseAfter) out.push({ type: "run", id: `run-${run[0].id}`, events: run });
      else out.push(...run);
      run = [];
    };
    for (const it of items) {
      if (it.type === "event") run.push(it);
      else {
        flush();
        out.push(it);
      }
    }
    flush();
    return out;
  }, [items, collapseAfter]);
  const eventRow = (e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-2 ps-1 text-xs text-muted", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "grid size-5 shrink-0 place-items-center text-subtle", children: e.icon }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0", children: e.summary }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.RelativeTime, { value: e.at, className: "ms-auto shrink-0 text-subtle" })
  ] }, e.id);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { "aria-label": l.timeline, className: "m-0 grid list-none gap-3 p-0", children: rows.map((r) => {
      if (r.type === "event") return eventRow(r);
      if (r.type === "run") {
        const open = expanded.has(r.id);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(React.Fragment, { children: [
          open && r.events.map(eventRow),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              "aria-expanded": open,
              className: "border-0 bg-transparent p-0 text-xs text-primary hover:underline",
              onClick: () => setExpanded((s) => {
                const n = new Set(s);
                if (!n.delete(r.id)) n.add(r.id);
                return n;
              }),
              children: open ? l.fewer : l.more(r.events.length)
            }
          ) })
        ] }, r.id);
      }
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Avatar, { name: r.author.name, src: r.author.src }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 flex-1 rounded-md border border-line bg-surface", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 border-b border-line px-3 py-1.5 text-xs", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { className: "text-fg", children: r.author.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.RelativeTime, { value: r.at, className: "text-muted" }),
            r.edited && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-subtle", children: [
              "(",
              l.edited,
              ")"
            ] }),
            r.actions && r.actions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              import_menu.Menu,
              {
                items: r.actions,
                trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": l.actions, className: "grid size-6 place-items-center rounded-sm border-0 bg-transparent text-muted hover:text-fg", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.MoreHorizontal, { className: "size-4", "aria-hidden": true }) })
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-3 py-2 text-sm whitespace-pre-wrap text-fg", children: r.body }),
          r.reactions && r.onToggleReaction && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-3 pb-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reactions, { reactions: r.reactions, onToggle: r.onToggleReaction }) })
        ] })
      ] }, r.id);
    }) }),
    composer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: composer })
  ] });
}
function OptionPicker({ options, value, onChange, multiple, label, compact, searchable = true, shortcut, disabled, text, className }) {
  const l = withLabels(useLaf().t.components.tracker.optionPicker, text);
  const [open, setOpen] = React.useState(false);
  const trigger = React.useRef(null);
  const selected = options.filter((o) => value.includes(o.value));
  React.useEffect(() => {
    if (!shortcut || disabled) return;
    const onKey = (e) => {
      if (e.key !== shortcut || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      setOpen(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shortcut, disabled]);
  const pick = (o) => {
    if (multiple) onChange(value.includes(o.value) ? value.filter((v) => v !== o.value) : [...value, o.value]);
    else {
      onChange([o.value]);
      setOpen(false);
    }
  };
  const text1 = selected.length ? selected.map((o) => o.label).join(", ") : l.none;
  const iconOf = selected[0]?.icon;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverPrimitive.Root, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      PopoverPrimitive.Trigger,
      {
        ref: trigger,
        disabled,
        "aria-label": compact ? `${label}: ${text1}` : void 0,
        "aria-haspopup": "listbox",
        className: (0, import_cn.cn)(
          "inline-flex items-center gap-1.5 rounded-sm border border-transparent bg-transparent text-sm text-fg outline-none hover:border-line focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50",
          compact ? "size-7 justify-center" : "h-8 w-full px-2",
          className
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "grid size-4 shrink-0 place-items-center", children: iconOf }),
          !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 flex-1 truncate text-start", children: text1 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { className: "size-3.5 text-muted", "aria-hidden": true })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Content, { sideOffset: 4, align: "start", collisionPadding: 8, className: "z-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_cmdk.Command, { label, loop: true, className: "dropdown-menu min-w-52", children: [
      searchable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_cmdk.Command.Input, { "aria-label": l.search, placeholder: l.search, className: "w-full border-0 border-b border-line bg-transparent px-3 py-2 text-sm text-fg outline-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_cmdk.Command.List, { className: "max-h-64 overflow-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_cmdk.Command.Empty, { className: "px-3 py-2 text-sm text-muted", children: l.empty }),
        options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          import_cmdk.Command.Item,
          {
            value: o.value,
            keywords: [o.label, o.description ?? ""],
            onSelect: () => pick(o),
            className: "dropdown-item cursor-pointer data-[selected=true]:bg-surface-hover data-[selected=true]:text-fg",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "grid size-4 place-items-center", children: o.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: o.label }),
              o.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-2 text-xs text-subtle", children: o.description }),
              value.includes(o.value) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { "aria-hidden": true, className: "ms-auto size-3.5 text-primary" })
            ]
          },
          o.value
        ))
      ] })
    ] }) }) })
  ] });
}
function DueDate({ due, now, text }) {
  const d = new Date(due);
  const overdue = d.getTime() < (now ? new Date(now).getTime() : Date.now());
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("time", { dateTime: d.toISOString(), className: (0, import_cn.cn)("text-xs", overdue ? "text-danger" : "text-muted"), children: [
    overdue && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sr-only", children: [
      text.overdue,
      ": "
    ] }),
    d.toLocaleDateString()
  ] });
}
function IssueLabels({ labels }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: labels.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { slot: x.slot, description: x.description, children: x.name }, x.name)) });
}
function IssueTitle({ issue }) {
  return issue.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: issue.href, className: "truncate text-fg no-underline hover:underline", children: issue.title }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate", children: issue.title });
}
function IssueRow({
  issue,
  density = "comfortable",
  selected,
  onSelectedChange,
  now,
  text
}) {
  const l = withLabels(useLaf().t.components.tracker.issue, text);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex items-center gap-3 border-b border-line px-3 text-sm", density === "compact" ? "py-1" : "py-2.5", selected && "bg-surface-hover"), children: [
    onSelectedChange && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", "aria-label": l.select(issue.key), checked: !!selected, onChange: (e) => onSelectedChange(e.target.checked) }),
    issue.priority && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "grid size-4 shrink-0 place-items-center", children: issue.priority }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "shrink-0 font-mono text-xs text-muted", children: issue.key }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IssueTitle, { issue }),
      issue.labels && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IssueLabels, { labels: issue.labels })
    ] }),
    issue.assignees && issue.assignees.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.AvatarGroup, { users: issue.assignees, size: "sm", max: 3 }),
    issue.due && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DueDate, { due: issue.due, now, text: l }),
    !!issue.comments && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-1 text-xs text-muted", "aria-label": l.comments(issue.comments), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.MessageSquare, { className: "size-3.5", "aria-hidden": true }),
      issue.comments
    ] }),
    issue.updated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.RelativeTime, { value: issue.updated, className: "text-xs text-subtle" })
  ] });
}
function IssueCard({ issue, density = "comfortable", now, text }) {
  const l = withLabels(useLaf().t.components.tracker.issue, text);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: (0, import_cn.cn)("grid rounded-md border border-line bg-surface text-sm", density === "compact" ? "gap-1 p-2" : "gap-2 p-3"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
      issue.priority && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "grid size-4 place-items-center", children: issue.priority }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono text-xs text-muted", children: issue.key }),
      issue.status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-auto", children: issue.status })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IssueTitle, { issue }) }),
    issue.labels && issue.labels.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IssueLabels, { labels: issue.labels }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
      issue.assignees && issue.assignees.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.AvatarGroup, { users: issue.assignees, size: "sm", max: 3 }),
      issue.due && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DueDate, { due: issue.due, now, text: l }),
      !!issue.comments && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-1 text-xs text-muted", "aria-label": l.comments(issue.comments), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.MessageSquare, { className: "size-3.5", "aria-hidden": true }),
        issue.comments
      ] }),
      issue.updated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.RelativeTime, { value: issue.updated, className: "ms-auto text-xs text-subtle" })
    ] })
  ] });
}
function PropertiesPane({ groups, readOnly, label, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { "aria-label": label, className: (0, import_cn.cn)("grid gap-4 text-sm", className), children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": g.title, className: "grid gap-2", children: [
    g.title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "m-0 text-[0.6875rem] font-normal tracking-wider text-subtle uppercase", children: g.title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { className: "m-0 grid gap-2", children: g.fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-[7rem_1fr] items-start gap-2", "aria-busy": f.pending || void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { className: "pt-1 text-muted", children: f.label }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { className: (0, import_cn.cn)("m-0 grid min-w-0 gap-1", f.pending && "opacity-60"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-0 pt-1", children: !readOnly && f.editor ? f.editor : f.value ?? "\u2014" }),
        f.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "field-error", role: "alert", children: f.error })
      ] })
    ] }, f.id)) })
  ] }, g.id)) });
}
function HoverCard({
  trigger,
  children,
  openDelay = 300,
  closeDelay = 150,
  side = "bottom",
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(HoverCardPrimitive.Root, { openDelay, closeDelay, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoverCardPrimitive.Trigger, { asChild: true, children: trigger }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoverCardPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoverCardPrimitive.Content, { side, sideOffset: 6, collisionPadding: 8, className: (0, import_cn.cn)("z-50 w-72 rounded-md border border-line-strong bg-menu p-3 text-sm text-fg", className), children }) })
  ] });
}
function ProgressSummary({
  todo,
  doing,
  done,
  burndown,
  title,
  text
}) {
  const l = withLabels(useLaf().t.components.tracker.progress, text);
  const total = todo + doing + done;
  const pct = total ? Math.round(done / total * 100) : 0;
  const seg = (n, cls) => n > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cls, style: { width: `${n / total * 100}%` } }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-baseline justify-between gap-2 text-sm", children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { className: "text-fg", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-auto text-muted", children: l.summary(pct) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "progressbar", "aria-label": title ?? l.summary(pct), "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": pct, "aria-valuetext": l.summary(pct), className: "flex h-2 overflow-hidden rounded-xs bg-muted-bg", children: [
      seg(done, "bg-ok"),
      seg(doing, "bg-primary")
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "m-0 flex list-none gap-4 p-0 text-xs text-muted", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
        l.done,
        ": ",
        done
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
        l.doing,
        ": ",
        doing
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
        l.todo,
        ": ",
        todo
      ] })
    ] }),
    burndown
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ActivityTimeline,
  HoverCard,
  IssueCard,
  IssueRow,
  Label,
  LabelPicker,
  LabelSwatch,
  OptionPicker,
  ProgressSummary,
  PropertiesPane,
  Reactions
});
//# sourceMappingURL=tracker.cjs.map