import { consoleEn } from "../messages/console.en.js";
type Msgs = typeof consoleEn;
/** English defaults overlaid with `t.components.console` (when the locale provides it), merged per label set. */
export declare function useConsoleMessages(): Msgs;
export {};
