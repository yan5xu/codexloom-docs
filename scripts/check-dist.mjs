import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import { posix, resolve } from "node:path";
import { parse } from "yaml";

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

function titleFor(source, file) {
  const match = source.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  assert.ok(match, `${file}: missing YAML frontmatter`);
  return parse(match[1]).title;
}

const sourceFiles = await walk(docsRoot);
const pairedRoutes = sourceFiles.map(logicalPathFor);
const sourceByLogicalPath = new Map(
  sourceFiles.map((relative) => [logicalPathFor(relative), relative]),
);

async function assertInternalLinks(html, file) {
  const localeRoutes = [
    ...html.matchAll(/href="(\/(?:en|zh-cn)\/[^"#?]*)/g),
  ].map((match) => match[1]);

  for (const route of localeRoutes) {
    assert.ok(
      route.endsWith("/"),
      `${file}: internal route lacks trailing slash`,
    );
    await access(resolve(root, "dist", route.slice(1), "index.html"));
  }

  const fragments = [...html.matchAll(/href="#([a-zA-Z0-9_-]+)"/g)].map(
    (match) => match[1],
  );
  for (const fragment of fragments) {
    assert.match(
      html,
      new RegExp(`id="${fragment}"`),
      `${file}: missing same-page anchor #${fragment}`,
    );
  }
}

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
  await assertInternalLinks(en, enPath);
  await assertInternalLinks(zh, zhPath);
  assert.doesNotMatch(
    en,
    /href="\/(?:getting-started|agents|team|continuous-work|results|observe|external|operations|troubleshooting|reference)\//,
  );
  assert.doesNotMatch(
    zh,
    /href="\/(?:getting-started|agents|team|continuous-work|results|observe|external|operations|troubleshooting|reference)\//,
  );

  const sourceRelative = sourceByLogicalPath.get(logicalPath);
  assert.ok(sourceRelative, `missing source mapping for ${logicalPath}`);
  const source = await readFile(resolve(docsRoot, sourceRelative), "utf8");
  const zhSource = await readFile(
    resolve(root, "src/content/docs/zh-cn", sourceRelative),
    "utf8",
  );
  const relativeMarkdownPath =
    logicalPath === "/" ? "index.md" : logicalPath.slice(1, -1) + ".md";
  const enMarkdownUrl = "/_markdown/en/" + relativeMarkdownPath;
  const zhMarkdownUrl = "/_markdown/zh-cn/" + relativeMarkdownPath;
  const [enMarkdown, zhMarkdown] = await Promise.all([
    readFile(resolve(root, "dist", enMarkdownUrl.slice(1)), "utf8"),
    readFile(resolve(root, "dist", zhMarkdownUrl.slice(1)), "utf8"),
  ]);
  const enTitle = titleFor(source, resolve(docsRoot, sourceRelative));
  const zhTitle = titleFor(
    zhSource,
    resolve(root, "src/content/docs/zh-cn", sourceRelative),
  );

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
const pagefindEntry = JSON.parse(
  await readFile(resolve(root, "dist/pagefind/pagefind-entry.json"), "utf8"),
);
assert.equal(pagefindEntry.languages.en.page_count, pairedRoutes.length);
assert.equal(pagefindEntry.languages["zh-cn"].page_count, pairedRoutes.length);
const sitemapIndex = await readFile(
  resolve(root, "dist/sitemap-index.xml"),
  "utf8",
);
const sitemap = await readFile(resolve(root, "dist/sitemap-0.xml"), "utf8");
assert.match(sitemapIndex, /https:\/\/docs\.codexloom\.ai\/sitemap-0\.xml/);
assert.equal(
  [...sitemap.matchAll(/<loc>/g)].length,
  pairedRoutes.length * 2,
  "sitemap must contain exactly one loc per locale route",
);
assert.doesNotMatch(sitemap, /\/_markdown\//);
for (const logicalPath of pairedRoutes) {
  assert.match(
    sitemap,
    new RegExp(
      `<loc>https://docs\\.codexloom\\.ai/en${logicalPath.replaceAll("/", "\\/")}<\\/loc>`,
    ),
  );
  assert.match(
    sitemap,
    new RegExp(
      `<loc>https://docs\\.codexloom\\.ai/zh-cn${logicalPath.replaceAll("/", "\\/")}<\\/loc>`,
    ),
  );
}

console.log(
  "Built docs contract OK: " +
    pairedRoutes.length +
    " reciprocal bilingual routes, Pagefind, sitemap.",
);
