import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, posix, resolve } from "node:path";
import { parse } from "yaml";

const root = resolve(import.meta.dirname, "..");
const docsRoot = resolve(root, "src/content/docs");
const outputRoot = resolve(root, "public/_markdown");
const locales = ["en", "zh-cn"];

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

function splitSource(source, file) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file}: missing YAML frontmatter`);
  return { data: parse(match[1]), body: match[2] };
}

function localizeLinks(markdown, locale) {
  return markdown.replace(/\]\((\/(?!\/)[^)]+)\)/g, (_match, href) => {
    return `](https://docs.codexloom.ai/${locale}${href})`;
  });
}

await rm(outputRoot, { recursive: true, force: true });

let generated = 0;
for (const locale of locales) {
  const localeRoot = resolve(docsRoot, locale);
  for (const relative of await walk(localeRoot)) {
    const file = resolve(localeRoot, relative);
    const source = await readFile(file, "utf8");
    const { data, body } = splitSource(source, file);
    const relativeMarkdownPath =
      data.logical_path === "/"
        ? "index.md"
        : `${data.logical_path.slice(1, -1)}.md`;
    const output = resolve(outputRoot, locale, relativeMarkdownPath);
    const markdown = `# ${data.title}\n\n${localizeLinks(body.trimStart(), locale).trimEnd()}\n`;

    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, markdown, "utf8");
    generated += 1;
  }
}

console.log(`Generated ${generated} copyable Markdown pages.`);
