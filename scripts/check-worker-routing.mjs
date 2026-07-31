import assert from "node:assert/strict";

import worker, { docsRedirect } from "../src/worker.mjs";

const redirectCases = [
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
  "https://codexloom-docs-preview.example.workers.dev/en/",
  "https://codexloom-docs-preview.example.workers.dev/zh-cn/?utm_source=routing-check",
]) {
  assert.equal(
    docsRedirect(new Request(input)),
    null,
    `Expected asset passthrough for ${input}`,
  );
}

let assetRequest;
const assetResponse = await worker.fetch(
  new Request(
    "https://codexloom-docs-preview.example.workers.dev/en/?utm_source=routing-check",
  ),
  {
    ASSETS: {
      fetch(request) {
        assetRequest = request;
        return Promise.resolve(new Response("asset response"));
      },
    },
  },
);

assert.equal(await assetResponse.text(), "asset response");
assert.equal(
  assetRequest?.url,
  "https://codexloom-docs-preview.example.workers.dev/en/?utm_source=routing-check",
);

console.log(
  `Worker routing contract OK: ${redirectCases.length} redirect, 2 passthroughs, ASSETS binding.`,
);
