import fs from "node:fs";
import path from "node:path";

/**
 * Workaround for Next.js 16 static export on Windows:
 * `next build` uses `path.relative()` before `convertSegmentPathToStaticExportFilename()`,
 * leaving backslashes (`\`) unreplaced by `.` and writing nested `__next.*\` directories
 * instead of flat `__next.*.*.txt` files expected by Next.js client `<Link>` prefetching.
 *
 * This script flattens any nested `__next.*` directories inside `out/` into dot-delimited
 * `.txt` files so static hosts serve RSC prefetch payloads without 404s. It is a no-op
 * on POSIX systems where Next.js already emits flat filenames.
 */
const outDir = path.resolve(import.meta.dirname, "..", "out");

function collectTxtFiles(dir, prefixParts, results) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectTxtFiles(fullPath, [...prefixParts, entry.name], results);
    } else if (entry.isFile() && entry.name.endsWith(".txt")) {
      results.push({ fullPath, parts: [...prefixParts, entry.name] });
    }
  }
}

function walkRouteDirs(dir) {
  if (!fs.existsSync(dir)) return;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(dir, entry.name);

    if (entry.name.startsWith("__next.")) {
      const nestedFiles = [];
      collectTxtFiles(fullPath, [entry.name], nestedFiles);
      for (const file of nestedFiles) {
        const flatDest = path.join(dir, file.parts.join("."));
        fs.copyFileSync(file.fullPath, flatDest);
      }
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      walkRouteDirs(fullPath);
    }
  }
}

walkRouteDirs(outDir);
