// Post-build for the per-module output in dist/ (see tsup.config.ts).
// - ESM (.js/.d.ts): relative specifiers get an explicit extension so Node can resolve them.
// - CJS (.cjs): relative specifiers point at the .cjs sibling (plain `.js` is ESM in this package).
// - .d.cts: derived from every .d.ts, since tsc only emits the ESM flavour.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const dist = resolve(import.meta.dirname, "..", "dist");

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

// "./x" -> "./x<ext>" or "./x/index<ext>" depending on what exists on disk.
function withExt(file, spec, ext, probe) {
  const target = resolve(dirname(file), spec);
  if (existsSync(target + probe)) return spec + ext;
  if (existsSync(join(target, "index" + probe))) return spec.replace(/\/$/, "") + "/index" + ext;
  throw new Error(`${file}: cannot resolve "${spec}"`);
}

function rewrite(file, code, ext, probe) {
  return code.replace(/(\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*|\bimport\s+)(["'])(\.{1,2}(?:\/[^"']*)?)\2/g, (m, pre, q, spec) => {
    if (/\.(js|cjs|json|css)$/.test(spec)) return m;
    return `${pre}${q}${withExt(file, spec, ext, probe)}${q}`;
  });
}

for (const file of [...walk(dist)]) {
  if (file.endsWith(".map") || file.endsWith(".css") || file.endsWith(".d.cts")) continue;
  const code = readFileSync(file, "utf8");
  if (file.endsWith(".d.ts")) {
    writeFileSync(file, rewrite(file, code, ".js", ".d.ts"));
    writeFileSync(file.replace(/\.d\.ts$/, ".d.cts"), rewrite(file, code, ".cjs", ".d.ts"));
  } else if (file.endsWith(".js")) {
    writeFileSync(file, rewrite(file, code, ".js", ".js"));
  } else if (file.endsWith(".cjs")) {
    writeFileSync(file, rewrite(file, code, ".cjs", ".js"));
  }
}
