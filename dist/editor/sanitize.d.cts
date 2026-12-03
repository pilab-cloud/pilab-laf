import { type Options as Schema } from "rehype-sanitize";
/** Link schemes kept by the renderer; `mention:` / `issue:` are internal references resolved by `resolveLink`. */
export declare const SAFE_HREF_PROTOCOLS: string[];
export declare const SAFE_SRC_PROTOCOLS: string[];
/**
 * Strict rehype-sanitize schema (ADR-5). Raw HTML is never parsed (no rehype-raw), so this is
 * defence in depth: anything that is not on the list below is dropped.
 */
export declare const markdownSchema: Schema;
/** URL filter applied by the renderer after sanitising (relative URLs pass). */
export declare function safeUrl(url: string, allowed?: readonly string[]): string;
