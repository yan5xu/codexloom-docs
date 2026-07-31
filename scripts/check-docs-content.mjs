import { readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { posix, resolve } from "node:path";
import { parse } from "yaml";

const root = resolve(import.meta.dirname, "..");
const docsRoot = resolve(root, "src/content/docs");
const locales = [
  { directory: "en", frontmatter: "en" },
  { directory: "zh-cn", frontmatter: "zh-CN" },
];
const errors = [];
const frozenHashes = new Map([
  [
    "en/index.md",
    "f29e2df8f8f48b8306ca54cb28a716457760f65ae29f66f5083766f934415b02",
  ],
  [
    "en/getting-started/install-and-run.md",
    "73a2f177b5e3fdb5fe1bfe4474b04a57f1f1a5c07b40df2202826f12932a324a",
  ],
  [
    "en/getting-started/troubleshooting.md",
    "3aed95d45cb430a5afb2f58f99e35602915247cd6181778ef291874f1cc0ac97",
  ],
  [
    "zh-cn/index.md",
    "d71738adf4cb0a011777d1f6326adf64b71ab5e3781358bf96bc2877902f0bca",
  ],
  [
    "zh-cn/getting-started/install-and-run.md",
    "9fc43607e61e7ab861f853ca8befa36329f7694d0ad10627da2f9535e055534a",
  ],
  [
    "zh-cn/getting-started/troubleshooting.md",
    "805eb88835c405f1d3de0ec4fb264dfbc95bc6e999093f167e997bb82dd2ab6b",
  ],
]);
const expectedSectionCounts = new Map([
  ["index.md", 6],
  ["getting-started/install-and-run.md", 11],
  ["getting-started/troubleshooting.md", 12],
]);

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

function readFrontmatter(source, file) {
  const match = source.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) {
    errors.push(file + ": missing YAML frontmatter");
    return {};
  }

  try {
    return parse(match[1]) ?? {};
  } catch (error) {
    errors.push(file + ": invalid YAML (" + error.message + ")");
    return {};
  }
}

function logicalPathFor(relative) {
  const withoutExtension = relative.replace(/\.mdx?$/, "");
  if (withoutExtension === "index") return "/";
  if (withoutExtension.endsWith("/index")) {
    return "/" + withoutExtension.slice(0, -"/index".length) + "/";
  }
  return "/" + withoutExtension + "/";
}

function sectionIdsFor(source) {
  return [...source.matchAll(/<a\s+id="([a-z0-9-]+)"><\/a>/g)].map(
    (match) => match[1],
  );
}

const pagesByLocale = new Map();

for (const locale of locales) {
  const directory = resolve(docsRoot, locale.directory);
  const files = await walk(directory);
  const pages = new Map();

  for (const relative of files) {
    const file = resolve(directory, relative);
    const source = await readFile(file, "utf8");
    const frontmatter = readFrontmatter(source, file);
    const expectedPath = logicalPathFor(relative);
    const key = posix.join(locale.directory, relative);
    const actualHash = createHash("sha256").update(source).digest("hex");
    const expectedHash = frozenHashes.get(key);
    const sectionIds = sectionIdsFor(source);

    if (!expectedHash) {
      errors.push(file + ": not listed in the frozen six-page baseline");
    } else if (actualHash !== expectedHash) {
      errors.push(
        file + ": SHA-256 differs from frozen Artifact (" + actualHash + ")",
      );
    }
    if (sectionIds.length !== new Set(sectionIds).size) {
      errors.push(file + ": duplicate stable section id");
    }
    if (sectionIds.length !== expectedSectionCounts.get(relative)) {
      errors.push(
        file +
          ": expected " +
          expectedSectionCounts.get(relative) +
          " stable section ids, found " +
          sectionIds.length,
      );
    }
    if (/^#\s/m.test(source.replace(/^---\n[\s\S]*?\n---\n/, ""))) {
      errors.push(file + ": body must not contain an H1");
    }

    if (frontmatter.locale !== locale.frontmatter) {
      errors.push(
        file +
          ": locale must be " +
          locale.frontmatter +
          ", found " +
          frontmatter.locale,
      );
    }
    if (frontmatter.logical_path !== expectedPath) {
      errors.push(
        file +
          ": logical_path must be " +
          expectedPath +
          ", found " +
          frontmatter.logical_path,
      );
    }
    if (/(?:\/api\/agents\/|\/Users\/|art_[a-f0-9]{8})/.test(source)) {
      errors.push(file + ": private or temporary source reference found");
    }

    pages.set(relative, { file, frontmatter, sectionIds });
  }

  pagesByLocale.set(locale.directory, pages);
}

const english = pagesByLocale.get("en");
const chinese = pagesByLocale.get("zh-cn");
const allPaths = new Set([...english.keys(), ...chinese.keys()]);

for (const relative of [...allPaths].sort()) {
  const en = english.get(relative);
  const zh = chinese.get(relative);

  if (!en || !zh) {
    errors.push(
      relative + ": missing " + (en ? "zh-cn" : "en") + " locale counterpart",
    );
    continue;
  }

  for (const field of [
    "page_id",
    "logical_path",
    "nav_group",
    "nav_order",
    "doc_type",
    "status",
    "verified_against",
  ]) {
    if (en.frontmatter[field] !== zh.frontmatter[field]) {
      errors.push(
        relative +
          ": " +
          field +
          " differs between locales (" +
          en.frontmatter[field] +
          " vs " +
          zh.frontmatter[field] +
          ")",
      );
    }
  }

  for (const field of [
    "previous_page_id",
    "next_page_id",
    "related_page_ids",
  ]) {
    if (
      JSON.stringify(en.frontmatter[field] ?? null) !==
      JSON.stringify(zh.frontmatter[field] ?? null)
    ) {
      errors.push(relative + ": " + field + " differs between locales");
    }
  }

  const enSections = JSON.stringify(en.sectionIds);
  const zhSections = JSON.stringify(zh.sectionIds);
  if (enSections !== zhSections) {
    errors.push(relative + ": section_ids differ between locales");
  }
}

if (allPaths.size !== 3 || frozenHashes.size !== 6) {
  errors.push("frozen installation baseline must contain 3 paired pages");
}

if (errors.length > 0) {
  console.error(errors.map((error) => "- " + error).join("\n"));
  process.exit(1);
}

console.log(
  "Docs content contract OK: " +
    allPaths.size +
    " paired logical pages, 2 locales.",
);
