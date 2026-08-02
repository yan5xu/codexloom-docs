import assert from "node:assert/strict";

import worker, { docsRedirect, markdownCanonical } from "../src/worker.mjs";

const redirectCases = [
  {
    input: "http://docs.codexloom.ai/en/?audit=1",
    status: 308,
    location: "https://docs.codexloom.ai/en/?audit=1",
  },
  {
    input: "http://docs.codexloom.ai/not-a-real-page?audit=1",
    status: 308,
    location: "https://docs.codexloom.ai/not-a-real-page?audit=1",
  },
  {
    input: "http://docs.codexloom.ai/_markdown/en/index.md?audit=1",
    status: 308,
    location: "https://docs.codexloom.ai/_markdown/en/index.md?audit=1",
  },
  {
    input: "https://docs.codexloom.ai/",
    status: 302,
    location: "https://docs.codexloom.ai/en/",
  },
  {
    input: "https://codexloom-docs-preview.example.workers.dev/",
    status: 302,
    location: "https://codexloom-docs-preview.example.workers.dev/en/",
  },
];

for (const { input, status, location } of redirectCases) {
  const response = docsRedirect(new Request(input));
  assert(response, `Expected redirect for ${input}`);
  assert.equal(response.status, status, `Unexpected status for ${input}`);
  assert.equal(
    response.headers.get("location"),
    location,
    `Unexpected location for ${input}`,
  );
}

for (const input of [
  "https://docs.codexloom.ai/en/",
  "https://docs.codexloom.ai/zh-cn/?utm_source=routing-check",
  "https://codexloom-docs-preview.example.workers.dev/en/",
  "https://codexloom-docs-preview.example.workers.dev/zh-cn/?utm_source=routing-check",
]) {
  assert.equal(
    docsRedirect(new Request(input)),
    null,
    `Expected asset passthrough for ${input}`,
  );
}

const markdownCases = [
  ["/_markdown/en/index.md", "https://docs.codexloom.ai/en/"],
  ["/_markdown/zh-cn/index.md", "https://docs.codexloom.ai/zh-cn/"],
  [
    "/_markdown/en/getting-started/install-and-run.md",
    "https://docs.codexloom.ai/en/getting-started/install-and-run/",
  ],
  [
    "/_markdown/zh-cn/getting-started/install-and-run.md",
    "https://docs.codexloom.ai/zh-cn/getting-started/install-and-run/",
  ],
  [
    "/_markdown/en/getting-started/troubleshooting.md",
    "https://docs.codexloom.ai/en/getting-started/troubleshooting/",
  ],
  [
    "/_markdown/zh-cn/getting-started/troubleshooting.md",
    "https://docs.codexloom.ai/zh-cn/getting-started/troubleshooting/",
  ],
  [
    "/_markdown/en/getting-started/what-is-codexloom.md",
    "https://docs.codexloom.ai/en/getting-started/what-is-codexloom/",
  ],
  [
    "/_markdown/zh-cn/getting-started/what-is-codexloom.md",
    "https://docs.codexloom.ai/zh-cn/getting-started/what-is-codexloom/",
  ],
  [
    "/_markdown/en/getting-started/create-first-agent.md",
    "https://docs.codexloom.ai/en/getting-started/create-first-agent/",
  ],
  [
    "/_markdown/zh-cn/getting-started/create-first-agent.md",
    "https://docs.codexloom.ai/zh-cn/getting-started/create-first-agent/",
  ],
  [
    "/_markdown/en/getting-started/first-real-work.md",
    "https://docs.codexloom.ai/en/getting-started/first-real-work/",
  ],
  [
    "/_markdown/zh-cn/getting-started/first-real-work.md",
    "https://docs.codexloom.ai/zh-cn/getting-started/first-real-work/",
  ],
  [
    "/_markdown/en/getting-started/continue-and-review.md",
    "https://docs.codexloom.ai/en/getting-started/continue-and-review/",
  ],
  [
    "/_markdown/zh-cn/getting-started/continue-and-review.md",
    "https://docs.codexloom.ai/zh-cn/getting-started/continue-and-review/",
  ],
];

for (const [path, canonical] of markdownCases) {
  const input = `https://docs.codexloom.ai${path}?copy=1`;
  assert.equal(markdownCanonical(input), canonical);

  let assetRequest;
  const response = await worker.fetch(new Request(input), {
    ASSETS: {
      fetch(request) {
        assetRequest = request;
        return Promise.resolve(
          new Response("# Copyable page", {
            headers: {
              "Content-Type": "text/markdown",
              "X-Asset-Header": "preserved",
            },
          }),
        );
      },
    },
  });

  assert.equal(assetRequest?.url, input);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/markdown");
  assert.equal(response.headers.get("x-asset-header"), "preserved");
  assert.equal(response.headers.get("x-robots-tag"), "noindex, follow");
  assert.equal(response.headers.get("link"), `<${canonical}>; rel="canonical"`);
  assert.equal(await response.text(), "# Copyable page");
}

const headResponse = await worker.fetch(
  new Request("https://docs.codexloom.ai/_markdown/en/index.md", {
    method: "HEAD",
  }),
  {
    ASSETS: {
      fetch() {
        return Promise.resolve(
          new Response(null, {
            headers: { "Content-Type": "text/markdown" },
          }),
        );
      },
    },
  },
);
assert.equal(headResponse.headers.get("x-robots-tag"), "noindex, follow");
assert.equal(
  headResponse.headers.get("link"),
  '<https://docs.codexloom.ai/en/>; rel="canonical"',
);

const unknownMarkdownResponse = await worker.fetch(
  new Request("https://docs.codexloom.ai/_markdown/en/not-a-real-page.md"),
  {
    ASSETS: {
      fetch() {
        return Promise.resolve(new Response("missing", { status: 404 }));
      },
    },
  },
);
assert.equal(unknownMarkdownResponse.status, 404);
assert.equal(
  unknownMarkdownResponse.headers.get("x-robots-tag"),
  "noindex, follow",
);
assert.equal(unknownMarkdownResponse.headers.get("link"), null);

let htmlAssetRequest;
const htmlResponse = await worker.fetch(
  new Request("https://docs.codexloom.ai/en/?utm_source=routing-check"),
  {
    ASSETS: {
      fetch(request) {
        htmlAssetRequest = request;
        return Promise.resolve(
          new Response("asset response", {
            headers: { "Content-Type": "text/html" },
          }),
        );
      },
    },
  },
);

assert.equal(await htmlResponse.text(), "asset response");
assert.equal(
  htmlAssetRequest?.url,
  "https://docs.codexloom.ai/en/?utm_source=routing-check",
);
assert.equal(htmlResponse.headers.get("x-robots-tag"), null);
assert.equal(htmlResponse.headers.get("link"), null);

console.log(
  `Worker routing contract OK: ${redirectCases.length} redirects, 4 passthroughs, ${markdownCases.length} Markdown canonicals, ASSETS binding.`,
);
