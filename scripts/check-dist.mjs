import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import { posix, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const docsRoot = resolve(root, "src/content/docs/en");

async function walk(directory, prefix = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relative = posix.join(prefix, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(resolve(directory, entry.name), relative)));
    } else if (/\.mdx?$/.test(entry.name)) {
      files.push(relative);
    }
  }
  return files.sort();
}

function logicalPathFor(relative) {
  const withoutExtension = relative.replace(/\.mdx?$/, "");
  if (withoutExtension === "index") return "/";
  if (withoutExtension.endsWith("/index")) {
    return "/" + withoutExtension.slice(0, -"/index".length) + "/";
  }
  return "/" + withoutExtension + "/";
}

const pairedRoutes = (await walk(docsRoot)).map(logicalPathFor);

for (const logicalPath of pairedRoutes) {
  const suffix =
    logicalPath === "/" ? "index.html" : logicalPath.slice(1) + "index.html";
  const enPath = resolve(root, "dist/en", suffix);
  const zhPath = resolve(root, "dist/zh-cn", suffix);
  const [en, zh] = await Promise.all([
    readFile(enPath, "utf8"),
    readFile(zhPath, "utf8"),
  ]);
  const enUrl = "https://docs.codexloom.ai/en" + logicalPath;
  const zhUrl = "https://docs.codexloom.ai/zh-cn" + logicalPath;

  assert.match(en, new RegExp('rel="canonical" href="' + enUrl + '"'));
  assert.match(zh, new RegExp('rel="canonical" href="' + zhUrl + '"'));
  assert.match(en, new RegExp('hreflang="zh-CN" href="' + zhUrl + '"'));
  assert.match(zh, new RegExp('hreflang="en" href="' + enUrl + '"'));
  assert.match(en, new RegExp('value="/zh-cn' + logicalPath + '"'));
  assert.match(zh, new RegExp('value="/en' + logicalPath + '"'));

  const sourceRelative =
    logicalPath === "/" ? "index.md" : logicalPath.slice(1, -1) + ".md";
  const source = await readFile(resolve(docsRoot, sourceRelative), "utf8");
  const zhSource = await readFile(
    resolve(root, "src/content/docs/zh-cn", sourceRelative),
    "utf8",
  );
  const enMarkdownUrl = "/_markdown/en/" + sourceRelative;
  const zhMarkdownUrl = "/_markdown/zh-cn/" + sourceRelative;
  const [enMarkdown, zhMarkdown] = await Promise.all([
    readFile(resolve(root, "dist", enMarkdownUrl.slice(1)), "utf8"),
    readFile(resolve(root, "dist", zhMarkdownUrl.slice(1)), "utf8"),
  ]);
  const enTitle = source.match(/^title:\s*(.+)$/m)?.[1];
  const zhTitle = zhSource.match(/^title:\s*(.+)$/m)?.[1];

  assert.match(en, new RegExp('data-markdown-url="' + enMarkdownUrl + '"'));
  assert.match(zh, new RegExp('data-markdown-url="' + zhMarkdownUrl + '"'));
  assert.ok(enMarkdown.startsWith("# " + enTitle + "\n\n"));
  assert.ok(zhMarkdown.startsWith("# " + zhTitle + "\n\n"));
  assert.doesNotMatch(enMarkdown, /^---/);
  assert.doesNotMatch(zhMarkdown, /^---/);
  const sectionIds = [...source.matchAll(/<a\s+id="([a-z0-9-]+)"><\/a>/g)].map(
    (match) => match[1],
  );
  for (const sectionId of sectionIds) {
    assert.match(en, new RegExp('id="' + sectionId + '"'));
    assert.match(zh, new RegExp('id="' + sectionId + '"'));
  }
}

const enHome = await readFile(resolve(root, "dist/en/index.html"), "utf8");
const zhHome = await readFile(resolve(root, "dist/zh-cn/index.html"), "utf8");
assert.match(enHome, /href="\/en\/getting-started\/install-and-run\/"/);
assert.match(zhHome, /href="\/zh-cn\/getting-started\/install-and-run\/"/);
assert.doesNotMatch(enHome, /href="\/getting-started\//);
assert.doesNotMatch(zhHome, /href="\/getting-started\//);

const enMarkdownHome = await readFile(
  resolve(root, "dist/_markdown/en/index.md"),
  "utf8",
);
const zhMarkdownHome = await readFile(
  resolve(root, "dist/_markdown/zh-cn/index.md"),
  "utf8",
);
assert.match(
  enMarkdownHome,
  /https:\/\/docs\.codexloom\.ai\/en\/getting-started\/install-and-run\//,
);
assert.match(
  zhMarkdownHome,
  /https:\/\/docs\.codexloom\.ai\/zh-cn\/getting-started\/install-and-run\//,
);

await access(resolve(root, "dist/pagefind/pagefind.js"));
await access(resolve(root, "dist/sitemap-index.xml"));

console.log(
  "Built docs contract OK: " +
    pairedRoutes.length +
    " reciprocal bilingual routes, Pagefind, sitemap.",
);
