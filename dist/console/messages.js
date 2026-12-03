"use client";
import * as React from "react";
import { useLaf } from "../i18n.js";
import { consoleEn } from "../messages/console.en.js";
function useConsoleMessages() {
  const over = useLaf().t.components.console;
  return React.useMemo(() => ({ terminal: { ...consoleEn.terminal, ...over?.terminal }, vnc: { ...consoleEn.vnc, ...over?.vnc } }), [over]);
}
export {
  useConsoleMessages
};
//# sourceMappingURL=messages.js.map