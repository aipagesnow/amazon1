#!/usr/bin/env node
/**
 * Writes the lastmod table for Lock Desk's sitemaps: YYYY-MM-DD (Europe/London) each URL
 * last changed in the repo, taken from git history, never from the build clock.
 * Same pattern as bestdashcamuk / bestdehumidifieruk (scripts/gen-lastmod.mjs).
 *   - Static pages: last commit that changed that page's own page.tsx.
 *   - Copy held in shared content modules (src/content/*.ts): last commit that changed
 *     that page's own exported constants or keyed entries (parsed with the TypeScript
 *     AST, comments and formatting ignored), not the whole shared file.
 *   - Reviews: last commit that changed that review's own entry in reviewCopy,
 *     catalogueHooks, REVIEW_GUIDES or the thickening overrides, its product data in
 *     data/products.json, or its own page file.
 *   - Hubs (/, /best, /reviews) also follow the product data they list.
 *   - /sitemap (HTML) also follows the list of pages and labels it prints.
 * Shared layout, header, footer and templates are ignored.
 * Uncommitted edits count as today. Vercel clones are shallow, so run this
 * locally and commit the output:  node scripts/gen-lastmod.mjs
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";

const OPTS = { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 };
const git = (...args) => execFileSync("git", args, OPTS);
const londonDate = (epoch) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(epoch * 1000));

const OUT = "src/lib/lastmod.ts";
const now = Math.floor(Date.now() / 1000);
const dirty = new Set(
  git("status", "--porcelain").split("\n").filter(Boolean).map((l) => l.slice(3).trim().replace(/^.* -> /, ""))
);
const printer = ts.createPrinter({ removeComments: true, newLine: ts.NewLineKind.LineFeed });

function unwrap(n) {
  while (n && (ts.isAsExpression(n) || ts.isSatisfiesExpression(n) || ts.isParenthesizedExpression(n) || ts.isTypeAssertionExpression?.(n))) n = n.expression;
  return n;
}
const keyText = (name) => (name ? (name.text ?? name.getText?.() ?? "") : "");
const slugOf = (el) => {
  const o = unwrap(el);
  if (!o || !ts.isObjectLiteralExpression(o)) return "";
  for (const p of o.properties) if (ts.isPropertyAssignment(p) && keyText(p.name) === "slug") return unwrap(p.initializer).text ?? "";
  return "";
};

/** Map of "unit" -> normalised source text for one version of one file. */
function unitsOf(path, text) {
  const units = new Map();
  if (path.endsWith(".json")) {
    const data = JSON.parse(text);
    const stable = (v) => JSON.stringify(v, (_k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);
    if (Array.isArray(data)) for (const p of data) units.set("asin:" + p.asin, stable(p));
    return units;
  }
  const sf = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const print = (n) => printer.printNode(ts.EmitHint.Unspecified, n, sf).replace(/\s+/g, " ").trim();
  if (path.startsWith("src/app/")) {
    // Whole page file, minus import lines (moving an import is not a content change).
    units.set("file", sf.statements.filter((s) => !ts.isImportDeclaration(s)).map(print).join("\n"));
    return units;
  }
  for (const st of sf.statements) {
    if (ts.isVariableStatement(st)) {
      for (const d of st.declarationList.declarations) {
        const name = d.name.text;
        const init = unwrap(d.initializer);
        units.set(name, d.initializer ? print(d.initializer) : "");
        if (init && ts.isObjectLiteralExpression(init)) {
          for (const p of init.properties) if (p.name) units.set(name + "[" + keyText(p.name) + "]", print(p));
        }
        if (init && ts.isArrayLiteralExpression(init)) {
          for (const el of init.elements) { const s = slugOf(el); if (s) units.set(name + "[" + s + "]", print(el)); }
        }
      }
    } else if (ts.isFunctionDeclaration(st) && st.name) {
      units.set(st.name.text, print(st));
    }
  }
  if (path === "src/lib/sitemaps.ts") {
    // The HTML sitemap prints the page list and labels; ignore the XML/lastmod code.
    units.set("html-sitemap", ["reviewsPaths", "guidesPaths", "corePaths", "LABELS"].map((k) => units.get(k) ?? "").join("\n"));
  }
  return units;
}

const readVersion = (sha, path) => {
  try { return sha === null ? (existsSync(path) ? readFileSync(path, "utf8") : null) : git("show", sha + ":" + path); } catch { return null; }
};

const fileCache = new Map();
/** Versions of a file, newest first: [{ date, units }] */
function versionsOf(path) {
  if (fileCache.has(path)) return fileCache.get(path);
  const versions = [];
  if (dirty.has(path)) { const t = readVersion(null, path); if (t !== null) versions.push({ date: londonDate(now), text: t }); }
  for (const line of git("log", "--format=%H %ct", "--", path).trim().split("\n").filter(Boolean)) {
    const [sha, ct] = line.split(" ");
    const t = readVersion(sha, path);
    if (t !== null) versions.push({ date: londonDate(Number(ct)), text: t });
  }
  const parsed = versions.map((v) => ({ date: v.date, units: unitsOf(path, v.text) }));
  fileCache.set(path, parsed);
  return parsed;
}

const unitDateCache = new Map();
/** Date a unit last changed (or appeared). "" if it does not exist now. */
function unitDate(path, unit) {
  const k = path + "#" + unit;
  if (unitDateCache.has(k)) return unitDateCache.get(k);
  const vs = versionsOf(path);
  let result = "";
  if (vs.length && vs[0].units.has(unit)) {
    result = vs[vs.length - 1].date;
    for (let i = 0; i < vs.length - 1; i++) {
      if (vs[i].units.get(unit) !== vs[i + 1].units.get(unit)) { result = vs[i].date; break; }
    }
    // If the unit vanished and came back, the loop above still finds the newest difference.
  }
  unitDateCache.set(k, result);
  return result;
}

const latest = (...xs) => xs.filter(Boolean).sort().pop() || "";
const C = (f) => "src/content/" + f;
const P = (p) => "src/app" + (p === "/" ? "" : p) + "/page.tsx";
const u = (path, ...units) => units.map((x) => unitDate(path, x));

const products = JSON.parse(readFileSync("data/products.json", "utf8"));
const slugByAsin = {};
{
  const src = readFileSync("src/lib/products.ts", "utf8");
  const block = src.match(/SLUG_BY_ASIN[^{]*\{([\s\S]*?)\}/)[1];
  for (const m of block.matchAll(/(\w+):\s*"([^"]+)"/g)) slugByAsin[m[1]] = m[2];
}
const asinBySlug = Object.fromEntries(Object.entries(slugByAsin).map(([a, s]) => [s, a]));
const productDateBySlug = (slug) => unitDate("data/products.json", "asin:" + asinBySlug[slug]);
const reviewSlugs = [...readFileSync("src/lib/products.ts", "utf8").match(/REVIEW_SLUGS = \[([\s\S]*?)\]/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const bestOfAsins = [...readFileSync("src/lib/products.ts", "utf8").match(/BEST_OF_ASINS = \[([\s\S]*?)\]/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);

const sitemapSrc = readFileSync("src/lib/sitemaps.ts", "utf8");
const pathsOf = (fn) => [...sitemapSrc.match(new RegExp("export function " + fn + "\\(\\): string\\[\\] \\{([\\s\\S]*?)\\n\\}"))[1].matchAll(/"(\/[^"]*)"/g)].map((m) => m[1]);
const reviewPaths = ["/reviews", ...reviewSlugs.map((s) => "/reviews/" + s)];
const guidePaths = pathsOf("guidesPaths");
const corePaths = ["/", ...pathsOf("corePaths").filter((p) => p !== "/")];
const allPaths = [...reviewPaths, ...guidePaths, ...corePaths];

const reviewDate = (slug) => latest(
  ...u(C("editorial.ts"), "reviewCopy[" + slug + "]", "catalogueHooks[" + slug + "]"),
  unitDate(C("review-guides.ts"), "REVIEW_GUIDES[" + slug + "]"),
  ...u(C("thickening.ts"), "REVIEW_META_OVERRIDES[" + slug + "]", "REVIEW_TITLE_OVERRIDES[" + slug + "]", "REVIEW_DIRECT_ANSWERS[" + slug + "]", "REVIEW_RELATED_WELLS[" + slug + "]"),
  productDateBySlug(slug),
  existsSync(P("/reviews/" + slug)) ? unitDate(P("/reviews/" + slug), "file") : ""
);

const GAP = {
  "/guide/bike-lock-types": ["gap-pages.ts", "TYPES_"],
  "/best/compact-bike-locks-small-flats": ["gap-pages.ts", "COMPACT_"],
  "/guide/shackle-size-lock-security": ["gap-pages.ts", "SHACKLE_"],
  "/guide/cable-locks": ["gap-pages-nov.ts", "CABLE_"],
  "/guide/ground-anchors-flats-car-parks": ["gap-pages-nov.ts", "ANCHOR_"],
  "/for/delivery-riders": ["gap-pages-nov.ts", "DELIVERY_"],
  "/guide/bolt-cutter-resistant-locks": ["gap-pages-bolt.ts", "BOLT_"],
};
function gapDate(path) {
  const [file, prefix] = GAP[path];
  const vs = versionsOf(C(file));
  const names = vs.length ? [...vs[0].units.keys()].filter((k) => k.startsWith(prefix) && !k.includes("[")) : [];
  return latest(unitDate(P(path), "file"), unitDate(C("gap-pages.ts"), "DESK_LINE"), ...names.map((n) => unitDate(C(file), n)));
}

const bestOfDates = bestOfAsins.map((a) => unitDate("data/products.json", "asin:" + a));
const allProductDates = products.map((p) => unitDate("data/products.json", "asin:" + p.asin));
const allReviewDates = reviewSlugs.map(reviewDate);

function dateFor(path) {
  if (path.startsWith("/reviews/")) return reviewDate(path.slice("/reviews/".length));
  if (GAP[path]) return gapDate(path);
  const m = path.match(/^\/(vs|for)\/(.+)$/);
  if (m) {
    const [, kind, slug] = m;
    const entry = unitDate(C("pages.ts"), (kind === "vs" ? "PAIRS" : "CASES") + "[" + slug + "]");
    const extra = kind === "vs"
      ? unitDate(C("thickening.ts"), "VS_AFTER_EXTRA[" + slug + "]")
      : latest(...u(C("thickening.ts"), ...({ commuting: ["COMMUTE_META", "COMMUTE_BODY_EXTRA"], insurance: ["INSURANCE_META", "INSURANCE_BODY_EXTRA"], "anti-grinder": ["ANTI_GRINDER_META", "ANTI_GRINDER_BODY_EXTRA"] }[slug] ?? ["__none__"])));
    return latest(entry, extra);
  }
  switch (path) {
    case "/": return latest(unitDate(P("/"), "file"), ...u(C("pages.ts"), "HOME_LEDE", "HOME_BRIEFING", "HOME_COMMUTE", "HOME_INSURANCE", "HOME_PICK"), ...u(C("thickening.ts"), "HOME_META", "HOME_NEXT", "HOME_FAQS"), ...bestOfDates);
    case "/best": return latest(unitDate(P("/best"), "file"), ...u(C("pages.ts"), "BEST_LEDE", "BEST_INTRO", "BEST_PICKS", "BEST_WEIGHT", "BEST_VERDICTS"), ...u(C("thickening.ts"), "BEST_META", "BEST_INTRO_EXTRA", "BEST_FAQS"), ...bestOfDates);
    case "/reviews": return latest(unitDate(P("/reviews"), "file"), ...u(C("pages.ts"), "REVIEWS_LEDE", "REVIEWS_INTRO", "REVIEW_GROUPS"), ...u(C("thickening.ts"), "REVIEWS_META", "REVIEWS_INTRO_EXTRA"), ...allReviewDates);
    case "/guide": return latest(unitDate(P("/guide"), "file"), ...u(C("pages.ts"), "GUIDE_META", "GUIDE_LEDE", "GUIDE_INTRO", "GUIDE_START", "GUIDE_SECTIONS", "GUIDE_CHOOSER_INTRO", "GUIDE_CHOOSER", "GUIDE_FAQS"), unitDate(C("thickening.ts"), "GUIDE_FAQ_EXTRA"));
    case "/method": return latest(unitDate(P("/method"), "file"), ...u(C("pages.ts"), "METHOD_META", "METHOD_INTRO", "METHOD_USE", "METHOD_SHAPE", "METHOD_WONT", "METHOD_WHY"));
    case "/alternatives/kryptonite-new-york-fahgettaboudit-mini": return latest(...u(C("pages.ts"), "ALT_HERO", "ALT_TITLE", "ALT_META", "ALT_LEDE", "ALT_BODY", "ALT_FAQS"), ...u(C("thickening.ts"), "ALT_META", "ALT_BODY_EXTRA"));
    case "/sitemap": return latest(unitDate(P("/sitemap"), "file"), unitDate("src/lib/sitemaps.ts", "html-sitemap"));
    default: return unitDate(P(path), "file");
  }
}

const map = {};
for (const path of allPaths) map[path] = dateFor(path);
const missing = Object.entries(map).filter(([, d]) => !d);
if (missing.length) throw new Error("no lastmod for: " + missing.map(([p]) => p).join(", "));

if (process.argv.includes("--explain")) {
  for (const [p, d] of Object.entries(map)) console.log(d, p);
}

const entries = Object.keys(map).sort().map((k) => "  " + JSON.stringify(k) + ": " + JSON.stringify(map[k]) + ",").join("\n");
writeFileSync(
  OUT,
  "// Generated by scripts/gen-lastmod.mjs from git history. Do not edit by hand.\n" +
    "// Each date is when that page's own content last changed (Europe/London), not the build time.\n" +
    "export const lastmod: Record<string, string> = {\n" + entries + "\n};\n\n" +
    "/** YYYY-MM-DD the page at this path last changed, or undefined if unknown. */\n" +
    "export function lastmodFor(path: string): string | undefined {\n  return lastmod[path === \"\" ? \"/\" : path];\n}\n"
);
console.log("wrote " + Object.keys(map).length + " dates to " + OUT);
