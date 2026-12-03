import { defineConfig } from "tsup";

// One output file per source module (bundle: false) so the module-level "use client"
// directives in lib/ survive; a bundle drops them or hoists one over unrelated modules.
// Declarations come from tsc (tsconfig.build.json); scripts/postbuild.mjs fixes import
// specifiers and derives the .d.cts files. The CSS is built separately (`bun run css`).
export default defineConfig({
  entry: ["lib/**/*.{ts,tsx}", "!lib/**/*.d.ts"],
  format: ["esm", "cjs"],
  bundle: false,
  dts: false,
  sourcemap: true,
  splitting: false,
  clean: true, // dist/ is wiped, so the CSS must be rebuilt afterwards
  onSuccess: "tsc -p tsconfig.build.json && node scripts/postbuild.mjs",
});
