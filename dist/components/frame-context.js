"use client";
import * as React from "react";
import { useLafDefaults } from "../i18n.js";
import { uiEn } from "../messages/ui.en.js";
const lafDefaults = { ui: uiEn };
function useAppFrameLabels(labels) {
  const ui = useLafDefaults(lafDefaults).t.components.ui.appFrame;
  return React.useMemo(() => ({ ...ui, ...labels }), [ui, labels]);
}
const NARROW_QUERY = "(max-width: 859px)";
function useMediaQuery(query) {
  return React.useSyncExternalStore(
    (cb) => {
      if (typeof window === "undefined" || !window.matchMedia) return () => {
      };
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => typeof window !== "undefined" && !!window.matchMedia ? window.matchMedia(query).matches : false,
    () => false
  );
}
function readStored(key) {
  if (!key || typeof localStorage === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeStored(key, value) {
  if (!key || typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch {
  }
}
const noop = () => {
};
const AppFrameContext = React.createContext({
  active: false,
  isMobile: false,
  sidebarOpen: true,
  setSidebarOpen: noop,
  toggleSidebar: noop,
  rail: false,
  sidebarId: "",
  mainId: "",
  navigated: noop
});
function useAppFrame() {
  return React.useContext(AppFrameContext);
}
export {
  AppFrameContext,
  NARROW_QUERY,
  readStored,
  useAppFrame,
  useAppFrameLabels,
  useMediaQuery,
  writeStored
};
//# sourceMappingURL=frame-context.js.map