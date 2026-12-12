/**
 * Navigation audit: crawls the running site starting from `/`, follows every
 * internal link, and verifies:
 *   - every internal path returns HTTP 200
 *   - every `#anchor` target id exists on its page
 *   - both specialization CV PDFs download (200 + PDF content type)
 *
 * Usage: start the production server first (`npm run start`), then:
 *   node scripts/check-navigation.mjs [baseUrl]
 */
const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");

const seedPaths = [
  "/",
  "/development",
  "/networking",
  "/projects",
  "/credentials",
  "/contact",
];

const pageCache = new Map(); // path -> html
const failures = [];
const visited = new Set();
const queue = [...seedPaths];
let externalCount = 0;
let mailtoCount = 0;

async function fetchPage(path) {
  if (!pageCache.has(path)) {
    const res = await fetch(`${BASE}${path}`);
    const html = await res.text();
    pageCache.set(path, { status: res.status, html, type: res.headers.get("content-type") ?? "" });
  }
  return pageCache.get(path);
}

function normalize(href, currentPath) {
  if (href.startsWith("mailto:") || href.startsWith("tel:")) return { kind: "mailto" };
  if (/^https?:\/\//.test(href)) return { kind: "external" };
  const [rawPath, hash] = href.split("#");
  const path = rawPath === "" ? currentPath : rawPath.startsWith("/") ? rawPath : new URL(rawPath, `${BASE}${currentPath}`).pathname;
  return { kind: "internal", path: path === "" ? "/" : path, hash: hash || null };
}

while (queue.length > 0) {
  const path = queue.shift();
  if (visited.has(path)) continue;
  visited.add(path);

  const page = await fetchPage(path);
  if (page.status !== 200) {
    failures.push(`HTTP ${page.status}, ${path}`);
    continue;
  }
  if (!page.type.includes("text/html")) continue;

  const hrefs = [...page.html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    const link = normalize(href, path);
    if (link.kind === "external") { externalCount++; continue; }
    if (link.kind === "mailto") { mailtoCount++; continue; }

    const target = await fetchPage(link.path);
    if (target.status !== 200) {
      failures.push(`Broken link ${href} on ${path} → HTTP ${target.status}`);
      continue;
    }
    if (link.hash && target.type.includes("text/html")) {
      const idPattern = new RegExp(`id="${link.hash.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`);
      if (!idPattern.test(target.html)) {
        failures.push(`Missing anchor #${link.hash} on ${link.path} (linked from ${path})`);
      }
    }
    if (!visited.has(link.path)) queue.push(link.path);
  }
}

// Résumé downloads get an explicit content check
for (const pdf of ["/Kenji_Decena_Development_CV.pdf", "/Kenji_Decena_Networking_CV.pdf"]) {
  const page = await fetchPage(pdf);
  if (page.status !== 200 || !page.type.includes("pdf")) {
    failures.push(`CV download failed: ${pdf} (HTTP ${page.status}, type ${page.type})`);
  }
}

console.log(`Base URL: ${BASE}`);
console.log(`Pages crawled (${visited.size}): ${[...visited].sort().join(", ")}`);
console.log(`External links skipped: ${externalCount}, mailto links skipped: ${mailtoCount}`);
if (failures.length > 0) {
  console.log(`\nFAILURES (${failures.length}):`);
  failures.forEach((f) => console.log(`  ✗ ${f}`));
  process.exit(1);
}
console.log("\n✓ All internal links, anchors, and CV downloads verified.");
