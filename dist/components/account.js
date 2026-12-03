"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Fingerprint, KeyRound, Laptop, LogOut, ShieldCheck, Smartphone, Tablet, Trash2, RefreshCw, Plus } from "lucide-react";
import * as React from "react";
import { useLafDefaults } from "../i18n.js";
import { accountEn } from "../messages/account.en.js";
import { Button } from "./button.js";
import { Badge, Alert } from "./display.js";
import { Checkbox, Field, Input } from "./form.js";
import { ConfirmDialog, SecretDisplay } from "./helpers.js";
import { InlineEdit } from "./more.js";
import { Dialog, DialogContent, DialogClose } from "./overlay.js";
import { IconButton, RelativeTime } from "./primitives.js";
const lafDefaults = { account: accountEn };
const useLaf = () => useLafDefaults(lafDefaults);
const deviceIcon = { phone: Smartphone, laptop: Laptop, tablet: Tablet, key: KeyRound };
function SessionList({ sessions, onRevoke, onRevokeOthers, showUser, labels }) {
  const l = { ...useLaf().t.components.account.sessions, ...labels };
  const [confirm, setConfirm] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const others = sessions.filter((s) => !s.current).length;
  return /* @__PURE__ */ jsxs("div", { className: "grid gap-3", children: [
    onRevokeOthers && /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", leftIcon: /* @__PURE__ */ jsx(LogOut, {}), disabled: others === 0, onClick: () => setConfirm(true), children: l.revokeOthers }) }),
    sessions.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-muted", children: l.empty }) : /* @__PURE__ */ jsx("ul", { className: "m-0 grid list-none gap-2 p-0", children: sessions.map((s) => {
      const Icon = deviceIcon[s.device];
      const title = [s.browser, s.os].filter(Boolean).join(" \xB7 ");
      return /* @__PURE__ */ jsxs("li", { className: "card flex items-center gap-3", children: [
        /* @__PURE__ */ jsx(Icon, { className: "size-5 shrink-0 text-muted", "aria-hidden": true }),
        /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2 text-fg", children: [
            /* @__PURE__ */ jsx("span", { children: title }),
            s.current && /* @__PURE__ */ jsx(Badge, { tone: "primary", children: l.thisDevice })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted", children: [
            showUser && s.user && /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsxs("span", { className: "sr-only", children: [
                l.user,
                ": "
              ] }),
              s.user,
              " \xB7",
              " "
            ] }),
            [s.ip, s.location].filter(Boolean).join(" \xB7 "),
            (s.ip || s.location) && " \xB7 ",
            /* @__PURE__ */ jsxs("span", { className: "sr-only", children: [
              l.lastActive,
              ": "
            ] }),
            /* @__PURE__ */ jsx(RelativeTime, { value: s.lastActive })
          ] })
        ] }),
        !s.current && /* @__PURE__ */ jsx(
          IconButton,
          {
            label: `${l.revoke}: ${title}`,
            size: "sm",
            icon: /* @__PURE__ */ jsx(Trash2, { className: "size-4" }),
            onClick: () => void onRevoke(s.id)
          }
        )
      ] }, s.id);
    }) }),
    /* @__PURE__ */ jsx(
      ConfirmDialog,
      {
        open: confirm,
        onOpenChange: setConfirm,
        title: l.revokeOthersTitle,
        description: l.revokeOthersBody,
        confirmLabel: l.revokeOthers,
        cancelLabel: l.cancel,
        pending,
        onConfirm: async () => {
          setPending(true);
          try {
            await onRevokeOthers?.();
            setConfirm(false);
          } finally {
            setPending(false);
          }
        }
      }
    )
  ] });
}
function ApiKeyManager({ keys, scopes, expiryPresets = [30, 90, 365, null], onCreate, onRevoke, onRotate, labels }) {
  const l = { ...useLaf().t.components.account.apiKeys, ...labels };
  const [form, setForm] = React.useState(false);
  const [name, setName] = React.useState("");
  const [expiry, setExpiry] = React.useState(expiryPresets[0] ?? null);
  const [picked, setPicked] = React.useState([]);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState();
  const [secret, setSecret] = React.useState();
  const [ack, setAck] = React.useState(false);
  const [revoking, setRevoking] = React.useState();
  const nameId = React.useId();
  const expId = React.useId();
  const reveal = (s) => {
    setSecret(s);
    setAck(false);
  };
  const submit = async () => {
    setBusy(true);
    setError(void 0);
    try {
      const r = await onCreate({ name: name.trim(), expiresInDays: expiry, scopes: picked });
      setForm(false);
      setName("");
      setPicked([]);
      reveal(r.secret);
    } catch {
      setError(l.error);
    } finally {
      setBusy(false);
    }
  };
  const rotate = async (id) => {
    try {
      reveal((await onRotate(id)).secret);
    } catch {
      setError(l.error);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "grid gap-3", children: [
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { size: "sm", leftIcon: /* @__PURE__ */ jsx(Plus, {}), onClick: () => setForm(true), children: l.create }) }),
    error && !form && /* @__PURE__ */ jsx(Alert, { tone: "error", children: /* @__PURE__ */ jsx("span", { role: "alert", children: error }) }),
    keys.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-muted", children: l.empty }) : /* @__PURE__ */ jsx("ul", { className: "m-0 grid list-none gap-2 p-0", children: keys.map((k) => /* @__PURE__ */ jsxs("li", { className: "card grid gap-1.5", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsx("span", { className: "text-fg", children: k.name }),
        /* @__PURE__ */ jsx("code", { className: "font-mono text-xs text-muted", children: k.prefix }),
        k.revoked && /* @__PURE__ */ jsx(Badge, { tone: "danger", children: l.revoked }),
        /* @__PURE__ */ jsxs("span", { className: "ms-auto flex gap-1", children: [
          onRotate && !k.revoked && /* @__PURE__ */ jsx(IconButton, { label: `${l.rotate}: ${k.name}`, size: "sm", icon: /* @__PURE__ */ jsx(RefreshCw, { className: "size-4" }), onClick: () => void rotate(k.id) }),
          !k.revoked && /* @__PURE__ */ jsx(IconButton, { label: `${l.revoke}: ${k.name}`, size: "sm", icon: /* @__PURE__ */ jsx(Trash2, { className: "size-4" }), onClick: () => setRevoking(k) })
        ] })
      ] }),
      k.scopes.length > 0 && /* @__PURE__ */ jsx("ul", { className: "m-0 flex list-none flex-wrap gap-1 p-0", "aria-label": l.scopes, children: k.scopes.map((s) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Badge, { plain: true, children: s }) }, s)) }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-x-4 text-xs text-muted", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          l.created,
          " ",
          /* @__PURE__ */ jsx(RelativeTime, { value: k.createdAt })
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          l.expires,
          ": ",
          k.expiresAt ? /* @__PURE__ */ jsx(RelativeTime, { value: k.expiresAt }) : l.never
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          l.lastUsed,
          ": ",
          k.lastUsedAt ? /* @__PURE__ */ jsx(RelativeTime, { value: k.lastUsedAt }) : l.neverUsed
        ] })
      ] })
    ] }, k.id)) }),
    /* @__PURE__ */ jsx(Dialog, { open: form, onOpenChange: setForm, children: /* @__PURE__ */ jsx(
      DialogContent,
      {
        title: l.createTitle,
        footer: /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(DialogClose, { asChild: true, children: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", children: l.cancel }) }),
          /* @__PURE__ */ jsx(Button, { size: "sm", loading: busy, disabled: !name.trim(), onClick: submit, children: l.create })
        ] }),
        children: /* @__PURE__ */ jsxs("div", { className: "grid gap-3", children: [
          /* @__PURE__ */ jsx(Field, { label: l.name, htmlFor: nameId, children: /* @__PURE__ */ jsx(Input, { id: nameId, value: name, onChange: (e) => setName(e.target.value), autoComplete: "off" }) }),
          /* @__PURE__ */ jsxs("div", { className: "grid gap-1", children: [
            /* @__PURE__ */ jsx("label", { className: "form-label", htmlFor: expId, children: l.expiry }),
            /* @__PURE__ */ jsx("select", { id: expId, className: "form-select", value: String(expiry), onChange: (e) => setExpiry(e.target.value === "null" ? null : Number(e.target.value)), children: expiryPresets.map((p) => /* @__PURE__ */ jsx("option", { value: String(p), children: p === null ? l.never : l.days(p) }, String(p))) })
          ] }),
          /* @__PURE__ */ jsxs("fieldset", { className: "m-0 grid gap-1 border-0 p-0", children: [
            /* @__PURE__ */ jsx("legend", { className: "form-label", children: l.scopes }),
            scopes.map((s) => /* @__PURE__ */ jsx(
              Checkbox,
              {
                checked: picked.includes(s.value),
                onChange: (e) => setPicked((p) => e.target.checked ? [...p, s.value] : p.filter((x) => x !== s.value)),
                children: s.label ?? s.value
              },
              s.value
            ))
          ] }),
          error && /* @__PURE__ */ jsx("p", { className: "field-error", role: "alert", children: error })
        ] })
      }
    ) }),
    /* @__PURE__ */ jsx(Dialog, { open: secret !== void 0, onOpenChange: (o) => ack && !o && setSecret(void 0), children: /* @__PURE__ */ jsx(
      DialogContent,
      {
        title: l.secretLabel,
        description: l.secretNotice,
        onInteractOutside: (e) => e.preventDefault(),
        onEscapeKeyDown: (e) => !ack && e.preventDefault(),
        footer: /* @__PURE__ */ jsx(Button, { size: "sm", disabled: !ack, onClick: () => setSecret(void 0), children: l.done }),
        children: secret !== void 0 && /* @__PURE__ */ jsx(SecretDisplay, { value: secret, label: l.secretLabel, acknowledgeLabel: l.acknowledge, acknowledged: ack, onAcknowledge: setAck })
      }
    ) }),
    /* @__PURE__ */ jsx(
      ConfirmDialog,
      {
        open: !!revoking,
        onOpenChange: (o) => !o && setRevoking(void 0),
        title: l.revokeTitle,
        description: l.revokeBody,
        items: revoking ? [revoking.name] : void 0,
        confirmLabel: l.revoke,
        cancelLabel: l.cancel,
        onConfirm: async () => {
          if (revoking) await onRevoke(revoking.id);
          setRevoking(void 0);
        }
      }
    )
  ] });
}
function SecurityFactors({ password, totp, passkeys, recovery, labels }) {
  const l = { ...useLaf().t.components.account.factors, ...labels };
  const [removal, setRemoval] = React.useState();
  const [codes, setCodes] = React.useState();
  const [ack, setAck] = React.useState(false);
  const factorCount = (totp?.enabled ? 1 : 0) + (passkeys?.items.length ?? 0);
  const last = factorCount === 1;
  return /* @__PURE__ */ jsxs("div", { className: "grid gap-4", children: [
    password && /* @__PURE__ */ jsxs("section", { className: "card flex items-center gap-3", "aria-label": l.password, children: [
      /* @__PURE__ */ jsx(KeyRound, { className: "size-5 text-muted", "aria-hidden": true }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx("h3", { className: "m-0 text-sm text-fg", children: l.password }),
        /* @__PURE__ */ jsx("p", { className: "m-0 text-xs text-muted", children: password.changedAt ? /* @__PURE__ */ jsxs(Fragment, { children: [
          l.passwordChanged,
          " ",
          /* @__PURE__ */ jsx(RelativeTime, { value: password.changedAt })
        ] }) : l.passwordNever })
      ] }),
      /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: password.onChange, children: l.changePassword })
    ] }),
    totp && /* @__PURE__ */ jsxs("section", { className: "card flex items-center gap-3", "aria-label": l.totp, children: [
      /* @__PURE__ */ jsx(ShieldCheck, { className: "size-5 text-muted", "aria-hidden": true }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx("h3", { className: "m-0 text-sm text-fg", children: l.totp }),
        /* @__PURE__ */ jsx("p", { className: "m-0 text-xs text-muted", children: totp.enabled ? l.totpOn : l.totpOff })
      ] }),
      totp.enabled ? /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: () => setRemoval({ title: l.totp, run: totp.onDisable }), children: l.disable }) : /* @__PURE__ */ jsx(Button, { size: "sm", onClick: totp.onEnable, children: l.enable })
    ] }),
    passkeys && /* @__PURE__ */ jsxs("section", { className: "card grid gap-2", "aria-label": l.passkeys, children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx(Fingerprint, { className: "size-5 text-muted", "aria-hidden": true }),
        /* @__PURE__ */ jsx("h3", { className: "m-0 flex-1 text-sm text-fg", children: l.passkeys }),
        /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", leftIcon: /* @__PURE__ */ jsx(Plus, {}), onClick: passkeys.onAdd, children: l.addPasskey })
      ] }),
      passkeys.items.length === 0 ? /* @__PURE__ */ jsx("p", { className: "m-0 text-xs text-muted", children: l.noPasskeys }) : /* @__PURE__ */ jsx("ul", { className: "m-0 grid list-none gap-1 p-0", children: passkeys.items.map((p) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsx(InlineEdit, { label: l.renamePasskey, value: p.name, onSave: (v) => passkeys.onRename(p.id, v) }),
          /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted", children: [
            l.created,
            " ",
            /* @__PURE__ */ jsx(RelativeTime, { value: p.createdAt }),
            " \xB7 ",
            l.lastUsed,
            ":",
            " ",
            p.lastUsedAt ? /* @__PURE__ */ jsx(RelativeTime, { value: p.lastUsedAt }) : l.neverUsed
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          IconButton,
          {
            label: `${l.removePasskey}: ${p.name}`,
            size: "sm",
            icon: /* @__PURE__ */ jsx(Trash2, { className: "size-4" }),
            onClick: () => setRemoval({ title: p.name, run: () => passkeys.onRemove(p.id) })
          }
        )
      ] }, p.id)) })
    ] }),
    recovery && /* @__PURE__ */ jsxs("section", { className: "card flex items-center gap-3", "aria-label": l.recovery, children: [
      /* @__PURE__ */ jsx(RefreshCw, { className: "size-5 text-muted", "aria-hidden": true }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx("h3", { className: "m-0 text-sm text-fg", children: l.recovery }),
        /* @__PURE__ */ jsx("p", { className: "m-0 text-xs text-muted", children: l.recoveryRemaining(recovery.remaining) })
      ] }),
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: "secondary",
          size: "sm",
          onClick: async () => {
            setAck(false);
            setCodes(await recovery.onRegenerate());
          },
          children: l.regenerate
        }
      )
    ] }),
    /* @__PURE__ */ jsx(
      ConfirmDialog,
      {
        open: !!removal,
        onOpenChange: (o) => !o && setRemoval(void 0),
        title: l.removeTitle,
        description: last ? `${l.removeBody} ${l.removeLastWarning}` : l.removeBody,
        items: removal ? [removal.title] : void 0,
        confirmLabel: removal?.title === l.totp ? l.disable : l.remove,
        cancelLabel: l.cancel,
        onConfirm: async () => {
          await removal?.run();
          setRemoval(void 0);
        }
      }
    ),
    /* @__PURE__ */ jsx(Dialog, { open: !!codes, onOpenChange: (o) => ack && !o && setCodes(void 0), children: /* @__PURE__ */ jsx(
      DialogContent,
      {
        title: l.recoveryTitle,
        description: l.recoveryNotice,
        onInteractOutside: (e) => e.preventDefault(),
        onEscapeKeyDown: (e) => !ack && e.preventDefault(),
        footer: /* @__PURE__ */ jsx(Button, { size: "sm", disabled: !ack, onClick: () => setCodes(void 0), children: l.done }),
        children: /* @__PURE__ */ jsxs("div", { className: "grid gap-3", children: [
          /* @__PURE__ */ jsx("ul", { className: "m-0 grid list-none grid-cols-2 gap-2 p-0 font-mono text-sm text-fg", children: codes?.map((c) => /* @__PURE__ */ jsx("li", { className: "rounded-sm border border-line bg-muted-bg px-2 py-1", children: c }, c)) }),
          /* @__PURE__ */ jsx(Checkbox, { checked: ack, onChange: (e) => setAck(e.target.checked), children: l.acknowledge })
        ] })
      }
    ) })
  ] });
}
function ReauthDialog({ open, onOpenChange, onReauth, passkey, labels }) {
  const l = { ...useLaf().t.components.account.reauth, ...labels };
  const [method, setMethod] = React.useState(passkey ? "passkey" : "password");
  const [pw, setPw] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState();
  const id = React.useId();
  React.useEffect(() => {
    if (!open) {
      setPw("");
      setError(void 0);
    }
  }, [open]);
  const run = async () => {
    setBusy(true);
    setError(void 0);
    try {
      const ok = await onReauth(method === "password" ? { method, password: pw } : { method });
      if (ok === false) setError(l.failed);
      else onOpenChange(false);
    } catch {
      setError(l.failed);
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsx(
    DialogContent,
    {
      title: l.title,
      description: l.description,
      footer: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(DialogClose, { asChild: true, children: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", children: l.cancel }) }),
        /* @__PURE__ */ jsx(Button, { size: "sm", loading: busy, disabled: method === "password" && !pw, form: `${id}-f`, type: "submit", children: method === "passkey" ? l.usePasskey : l.confirm })
      ] }),
      children: /* @__PURE__ */ jsxs(
        "form",
        {
          id: `${id}-f`,
          className: "grid gap-3",
          onSubmit: (e) => {
            e.preventDefault();
            if (!busy && (method === "passkey" || pw)) void run();
          },
          children: [
            method === "password" ? /* @__PURE__ */ jsx(Field, { label: l.password, htmlFor: `${id}-pw`, error, children: /* @__PURE__ */ jsx(Input, { id: `${id}-pw`, type: "password", autoComplete: "current-password", autoFocus: true, value: pw, invalid: !!error, onChange: (e) => setPw(e.target.value) }) }) : error && /* @__PURE__ */ jsx("p", { className: "field-error", role: "alert", children: error }),
            passkey && /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "justify-self-start border-0 bg-transparent p-0 text-sm text-primary hover:underline",
                onClick: () => {
                  setError(void 0);
                  setMethod(method === "password" ? "passkey" : "password");
                },
                children: method === "password" ? l.usePasskey : l.usePassword
              }
            )
          ]
        }
      )
    }
  ) });
}
function SessionExpiryDialog({ expiresAt, warnBeforeMs = 3e5, onStay, onSignOut, onExpire, labels }) {
  const { format, t: laf } = useLaf();
  const l = { ...laf.components.account.expiry, ...labels };
  const target = new Date(expiresAt).getTime();
  const [now, setNow] = React.useState(() => Date.now());
  const expired = React.useRef(false);
  React.useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(t);
  }, [target]);
  const left = Math.max(0, target - now);
  React.useEffect(() => {
    if (left > 0) expired.current = false;
    else if (!expired.current && now >= target) {
      expired.current = true;
      onExpire?.();
    }
  }, [left, now, target, onExpire]);
  const open = left <= warnBeforeMs;
  const secs = Math.ceil(left / 1e3);
  const mark = secs <= 10 ? 10 : secs <= 60 ? 60 : 0;
  const announcement = open && left > 0 && mark ? l.announce(format.duration(mark * 1e3)) : "";
  return /* @__PURE__ */ jsx(Dialog, { open, onOpenChange: () => void 0, children: /* @__PURE__ */ jsxs(
    DialogContent,
    {
      title: l.title,
      onInteractOutside: (e) => e.preventDefault(),
      onEscapeKeyDown: (e) => e.preventDefault(),
      footer: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: onSignOut, children: l.signOut }),
        /* @__PURE__ */ jsx(Button, { size: "sm", autoFocus: true, onClick: () => void onStay(), children: l.stay })
      ] }),
      children: [
        /* @__PURE__ */ jsx("p", { className: "m-0", children: l.remaining(format.duration(left)) }),
        /* @__PURE__ */ jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", "aria-atomic": "true", children: announcement })
      ]
    }
  ) });
}
export {
  ApiKeyManager,
  ReauthDialog,
  SecurityFactors,
  SessionExpiryDialog,
  SessionList
};
//# sourceMappingURL=account.js.map