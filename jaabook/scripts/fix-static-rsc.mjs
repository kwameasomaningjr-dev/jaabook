import crypto from "node:crypto";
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

/**
 * Compute SHA-256 hashes for all inline <script> blocks emitted by Next.js
 * static export in `out/` and update `vercel.json` `script-src` to use them
 * instead of `'unsafe-inline'`.
 */
function collectHtmlFiles(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(fullPath, results);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(fullPath);
    }
  }
  return results;
}

const inlineScriptHashes = new Set();
const scriptTagRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
for (const htmlFile of collectHtmlFiles(outDir)) {
  const html = fs.readFileSync(htmlFile, "utf8");
  let match;
  while ((match = scriptTagRe.exec(html)) !== null) {
    const attrs = match[1] || "";
    const body = match[2] || "";
    if (/\bsrc\s*=/i.test(attrs) || !body.trim()) continue;
    const hash = crypto.createHash("sha256").update(body, "utf8").digest("base64");
    inlineScriptHashes.add(`'sha256-${hash}'`);
  }
}

const vercelPath = path.resolve(import.meta.dirname, "..", "vercel.json");
if (fs.existsSync(vercelPath) && inlineScriptHashes.size > 0) {
  const vercel = JSON.parse(fs.readFileSync(vercelPath, "utf8"));
  const sortedHashes = [...inlineScriptHashes].sort().join(" ");
  const scriptSrcValue = `script-src 'self' ${sortedHashes}`;

  for (const rule of vercel.headers ?? []) {
    for (const h of rule.headers ?? []) {
      if (h.key === "Content-Security-Policy") {
        h.value = h.value.replace(/script-src[^;]+/, scriptSrcValue);
      }
    }
  }
  fs.writeFileSync(vercelPath, JSON.stringify(vercel, null, 2) + "\n", "utf8");
  console.log(`Updated vercel.json CSP with ${inlineScriptHashes.size} script-src SHA-256 hashes.`);
}
