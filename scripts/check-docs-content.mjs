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
const currentProductBaseline =
  "codexloom@7aeed3a7184aeb62234162a5a997b796348b999f";
const installationProductBaseline =
  "codexloom@218dc4bf5c95b4c514475e471bc1acf3c0e31ab7";

const expectedPages = new Map([
  [
    "index.md",
    {
      pageId: "docs.index",
      navOrder: 1,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: null,
      next: "install.build-and-run",
      batch1: true,
    },
  ],
  [
    "getting-started/install-and-run.md",
    {
      pageId: "install.build-and-run",
      navOrder: 2,
      sectionCount: 11,
      codeFenceLines: 38,
      verifiedAgainst: installationProductBaseline,
      previous: "docs.index",
      next: "install.troubleshooting",
      batch1: false,
    },
  ],
  [
    "getting-started/troubleshooting.md",
    {
      pageId: "install.troubleshooting",
      navOrder: 3,
      sectionCount: 12,
      codeFenceLines: 30,
      verifiedAgainst: installationProductBaseline,
      previous: "install.build-and-run",
      next: "start.what-is-codexloom",
      batch1: false,
    },
  ],
  [
    "getting-started/what-is-codexloom.md",
    {
      pageId: "start.what-is-codexloom",
      navOrder: 4,
      sectionCount: 8,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "install.troubleshooting",
      next: "start.create-first-agent",
      batch1: true,
    },
  ],
  [
    "getting-started/create-first-agent.md",
    {
      pageId: "start.create-first-agent",
      navOrder: 5,
      sectionCount: 9,
      codeFenceLines: 6,
      verifiedAgainst: currentProductBaseline,
      previous: "start.what-is-codexloom",
      next: "start.first-real-work",
      batch1: true,
    },
  ],
  [
    "getting-started/first-real-work.md",
    {
      pageId: "start.first-real-work",
      navOrder: 6,
      sectionCount: 6,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "start.create-first-agent",
      next: "start.continue-and-review",
      batch1: true,
    },
  ],
  [
    "getting-started/continue-and-review.md",
    {
      pageId: "start.continue-and-review",
      navOrder: 7,
      sectionCount: 8,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "start.first-real-work",
      next: "agents.long-lived-agent",
      batch1: true,
    },
  ],
]);

const frozenHashes = new Map([
  [
    "en/index.md",
    "1c5eaf880e805f6d146ca5fe5b3b258c0ce6514821ed0c3ddd40998a2487fb22",
  ],
  [
    "en/getting-started/install-and-run.md",
    "ab382e73dcc33f28a431943681e7f86f47d385b00a1b332f849f88ff73018107",
  ],
  [
    "en/getting-started/troubleshooting.md",
    "69ddf14fdbb7dbaa746b2c2fe0a9d3ca0ac8ee346ff03ac2d425849b1a7b26a8",
  ],
  [
    "en/getting-started/what-is-codexloom.md",
    "95662f10961d8e59c192d1b82dedec713cd90ef41d975b194d139874e22d8b8e",
  ],
  [
    "en/getting-started/create-first-agent.md",
    "9b519ec30c815972a6c0ef02ac56436b6e4a6ed7ac34df8df2ac2ef4465b61e1",
  ],
  [
    "en/getting-started/first-real-work.md",
    "c55bc54efc3a80b4bd9cf5c605b8c81e5952a38cf28a33e2056912b1e567225e",
  ],
  [
    "en/getting-started/continue-and-review.md",
    "2ad8b67f3d317515c1609460b99552c240038ed66493baa9b3ec5b2ae2a0f842",
  ],
  [
    "zh-cn/index.md",
    "74c21c7b844a8d73836c88b0f078e5b494400a485d10a98c811b7f9b864f6945",
  ],
  [
    "zh-cn/getting-started/install-and-run.md",
    "edc7833c71450acf436951c4113b6fe31bf800ead611a082f655be0761ba61b1",
  ],
  [
    "zh-cn/getting-started/troubleshooting.md",
    "86189cf01c0e2ef92d6af3a3bb93487fb020265d3d2cc39b2e4322d39d42f4a9",
  ],
  [
    "zh-cn/getting-started/what-is-codexloom.md",
    "d6fead1156b9c90289ff654b41b4d1622084397626f081527faf5f5be9c8be1c",
  ],
  [
    "zh-cn/getting-started/create-first-agent.md",
    "3c3e7f3010a91e2436f4ba468f47cab19018b9d297634945a0c41e8720bcf4ae",
  ],
  [
    "zh-cn/getting-started/first-real-work.md",
    "9e2132a1c6042882f5467925274c9df974fcf5f8f7ee2502f02b887db39449a4",
  ],
  [
    "zh-cn/getting-started/continue-and-review.md",
    "d8e4af59441207309697d40a6ad3b3d4374dfa168c42bf48de3673b2d1794201",
  ],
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

function codeFenceLinesFor(source) {
  const marker = String.fromCharCode(96).repeat(3);
  return source.split("\n").filter((line) => line.startsWith(marker)).length;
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
    const expectedPage = expectedPages.get(relative);
    const sectionIds = sectionIdsFor(source);
    const codeFenceLines = codeFenceLinesFor(source);

    if (!expectedPage || !expectedHash) {
      errors.push(file + ": not listed in the frozen seven-page baseline");
    } else {
      if (actualHash !== expectedHash) {
        errors.push(
          file + ": SHA-256 differs from frozen baseline (" + actualHash + ")",
        );
      }
      if (frontmatter.page_id !== expectedPage.pageId) {
        errors.push(file + ": page_id differs from frozen page map");
      }
      if (frontmatter.nav_group !== "getting-started") {
        errors.push(file + ": nav_group must be getting-started");
      }
      if (frontmatter.nav_order !== expectedPage.navOrder) {
        errors.push(file + ": nav_order differs from frozen page map");
      }
      if (frontmatter.status !== "experimental") {
        errors.push(file + ": status must be experimental");
      }
      if (frontmatter.verified_against !== expectedPage.verifiedAgainst) {
        errors.push(file + ": verified_against differs from frozen page map");
      }
      if ((frontmatter.previous_page_id ?? null) !== expectedPage.previous) {
        errors.push(file + ": previous_page_id differs from frozen page map");
      }
      if ((frontmatter.next_page_id ?? null) !== expectedPage.next) {
        errors.push(file + ": next_page_id differs from frozen page map");
      }
      if (sectionIds.length !== expectedPage.sectionCount) {
        errors.push(
          file +
            ": expected " +
            expectedPage.sectionCount +
            " stable section ids, found " +
            sectionIds.length,
        );
      }
      if (codeFenceLines !== expectedPage.codeFenceLines) {
        errors.push(
          file +
            ": expected " +
            expectedPage.codeFenceLines +
            " code fence lines, found " +
            codeFenceLines,
        );
      }
    }

    if (sectionIds.length !== new Set(sectionIds).size) {
      errors.push(file + ": duplicate stable section id");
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
    pages.set(relative, { file, frontmatter, sectionIds, codeFenceLines });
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
      errors.push(relative + ": " + field + " differs between locales");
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
  if (JSON.stringify(en.sectionIds) !== JSON.stringify(zh.sectionIds)) {
    errors.push(relative + ": section_ids differ between locales");
  }
  if (en.codeFenceLines !== zh.codeFenceLines) {
    errors.push(relative + ": code fence counts differ between locales");
  }
}

for (const relative of expectedPages.keys()) {
  if (!english.has(relative) || !chinese.has(relative)) {
    errors.push(relative + ": frozen page missing from one or both locales");
  }
}

for (const [label, pages] of [
  ["en", english],
  ["zh-cn", chinese],
]) {
  const batch1Pages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch1,
  );
  const sectionCount = batch1Pages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const codeFenceLines = batch1Pages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch1Pages.length !== 5 ||
    sectionCount !== 38 ||
    codeFenceLines !== 12
  ) {
    errors.push(
      label +
        ": Batch 1 must contain 5 pages, 38 section ids, and 12 code fence lines",
    );
  }
}

if (
  allPaths.size !== expectedPages.size ||
  frozenHashes.size !== expectedPages.size * locales.length
) {
  errors.push("frozen combined baseline must contain 7 paired pages");
}

if (errors.length > 0) {
  console.error(errors.map((error) => "- " + error).join("\n"));
  process.exit(1);
}

console.log(
  "Docs content contract OK: " +
    allPaths.size +
    " paired logical pages, 2 locales; Batch 1 = 5 pages / 38 section ids / 12 code fence lines per locale.",
);
