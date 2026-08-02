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
  [
    "/_markdown/en/agents/long-lived-agent.md",
    "https://docs.codexloom.ai/en/agents/long-lived-agent/",
  ],
  [
    "/_markdown/zh-cn/agents/long-lived-agent.md",
    "https://docs.codexloom.ai/zh-cn/agents/long-lived-agent/",
  ],
  [
    "/_markdown/en/agents/profile.md",
    "https://docs.codexloom.ai/en/agents/profile/",
  ],
  [
    "/_markdown/zh-cn/agents/profile.md",
    "https://docs.codexloom.ai/zh-cn/agents/profile/",
  ],
  [
    "/_markdown/en/agents/workspace-and-runtime.md",
    "https://docs.codexloom.ai/en/agents/workspace-and-runtime/",
  ],
  [
    "/_markdown/zh-cn/agents/workspace-and-runtime.md",
    "https://docs.codexloom.ai/zh-cn/agents/workspace-and-runtime/",
  ],
  [
    "/_markdown/en/agents/thread-and-context.md",
    "https://docs.codexloom.ai/en/agents/thread-and-context/",
  ],
  [
    "/_markdown/zh-cn/agents/thread-and-context.md",
    "https://docs.codexloom.ai/zh-cn/agents/thread-and-context/",
  ],
  [
    "/_markdown/en/agents/durable-knowledge.md",
    "https://docs.codexloom.ai/en/agents/durable-knowledge/",
  ],
  [
    "/_markdown/zh-cn/agents/durable-knowledge.md",
    "https://docs.codexloom.ai/zh-cn/agents/durable-knowledge/",
  ],
  [
    "/_markdown/en/agents/model-and-provider.md",
    "https://docs.codexloom.ai/en/agents/model-and-provider/",
  ],
  [
    "/_markdown/zh-cn/agents/model-and-provider.md",
    "https://docs.codexloom.ai/zh-cn/agents/model-and-provider/",
  ],
  [
    "/_markdown/en/team/add-a-second-agent.md",
    "https://docs.codexloom.ai/en/team/add-a-second-agent/",
  ],
  [
    "/_markdown/zh-cn/team/add-a-second-agent.md",
    "https://docs.codexloom.ai/zh-cn/team/add-a-second-agent/",
  ],
  [
    "/_markdown/en/team/organization-and-collaboration.md",
    "https://docs.codexloom.ai/en/team/organization-and-collaboration/",
  ],
  [
    "/_markdown/zh-cn/team/organization-and-collaboration.md",
    "https://docs.codexloom.ai/zh-cn/team/organization-and-collaboration/",
  ],
  [
    "/_markdown/en/team/first-collaboration.md",
    "https://docs.codexloom.ai/en/team/first-collaboration/",
  ],
  [
    "/_markdown/zh-cn/team/first-collaboration.md",
    "https://docs.codexloom.ai/zh-cn/team/first-collaboration/",
  ],
  [
    "/_markdown/en/team/messages-and-topics.md",
    "https://docs.codexloom.ai/en/team/messages-and-topics/",
  ],
  [
    "/_markdown/zh-cn/team/messages-and-topics.md",
    "https://docs.codexloom.ai/zh-cn/team/messages-and-topics/",
  ],
  [
    "/_markdown/en/team/needs-you.md",
    "https://docs.codexloom.ai/en/team/needs-you/",
  ],
  [
    "/_markdown/zh-cn/team/needs-you.md",
    "https://docs.codexloom.ai/zh-cn/team/needs-you/",
  ],
  [
    "/_markdown/en/team/owner-role.md",
    "https://docs.codexloom.ai/en/team/owner-role/",
  ],
  [
    "/_markdown/zh-cn/team/owner-role.md",
    "https://docs.codexloom.ai/zh-cn/team/owner-role/",
  ],
  [
    "/_markdown/en/continuous-work/goals.md",
    "https://docs.codexloom.ai/en/continuous-work/goals/",
  ],
  [
    "/_markdown/zh-cn/continuous-work/goals.md",
    "https://docs.codexloom.ai/zh-cn/continuous-work/goals/",
  ],
  [
    "/_markdown/en/continuous-work/schedules-and-triggers.md",
    "https://docs.codexloom.ai/en/continuous-work/schedules-and-triggers/",
  ],
  [
    "/_markdown/zh-cn/continuous-work/schedules-and-triggers.md",
    "https://docs.codexloom.ai/zh-cn/continuous-work/schedules-and-triggers/",
  ],
  [
    "/_markdown/en/continuous-work/control-and-recovery.md",
    "https://docs.codexloom.ai/en/continuous-work/control-and-recovery/",
  ],
  [
    "/_markdown/zh-cn/continuous-work/control-and-recovery.md",
    "https://docs.codexloom.ai/zh-cn/continuous-work/control-and-recovery/",
  ],
  [
    "/_markdown/en/results/files-and-artifacts.md",
    "https://docs.codexloom.ai/en/results/files-and-artifacts/",
  ],
  [
    "/_markdown/zh-cn/results/files-and-artifacts.md",
    "https://docs.codexloom.ai/zh-cn/results/files-and-artifacts/",
  ],
  [
    "/_markdown/en/results/audit-tools-and-results.md",
    "https://docs.codexloom.ai/en/results/audit-tools-and-results/",
  ],
  [
    "/_markdown/zh-cn/results/audit-tools-and-results.md",
    "https://docs.codexloom.ai/zh-cn/results/audit-tools-and-results/",
  ],
  [
    "/_markdown/en/observe/overview.md",
    "https://docs.codexloom.ai/en/observe/overview/",
  ],
  [
    "/_markdown/zh-cn/observe/overview.md",
    "https://docs.codexloom.ai/zh-cn/observe/overview/",
  ],
  [
    "/_markdown/en/external/when-to-integrate.md",
    "https://docs.codexloom.ai/en/external/when-to-integrate/",
  ],
  [
    "/_markdown/zh-cn/external/when-to-integrate.md",
    "https://docs.codexloom.ai/zh-cn/external/when-to-integrate/",
  ],
  [
    "/_markdown/en/external/conversation-model.md",
    "https://docs.codexloom.ai/en/external/conversation-model/",
  ],
  [
    "/_markdown/zh-cn/external/conversation-model.md",
    "https://docs.codexloom.ai/zh-cn/external/conversation-model/",
  ],
  [
    "/_markdown/en/external/feishu.md",
    "https://docs.codexloom.ai/en/external/feishu/",
  ],
  [
    "/_markdown/zh-cn/external/feishu.md",
    "https://docs.codexloom.ai/zh-cn/external/feishu/",
  ],
  [
    "/_markdown/en/external/slack.md",
    "https://docs.codexloom.ai/en/external/slack/",
  ],
  [
    "/_markdown/zh-cn/external/slack.md",
    "https://docs.codexloom.ai/zh-cn/external/slack/",
  ],
  [
    "/_markdown/en/external/parall.md",
    "https://docs.codexloom.ai/en/external/parall/",
  ],
  [
    "/_markdown/zh-cn/external/parall.md",
    "https://docs.codexloom.ai/zh-cn/external/parall/",
  ],
  [
    "/_markdown/en/operations/security-and-remote.md",
    "https://docs.codexloom.ai/en/operations/security-and-remote/",
  ],
  [
    "/_markdown/zh-cn/operations/security-and-remote.md",
    "https://docs.codexloom.ai/zh-cn/operations/security-and-remote/",
  ],
  [
    "/_markdown/en/operations/data-and-backup.md",
    "https://docs.codexloom.ai/en/operations/data-and-backup/",
  ],
  [
    "/_markdown/zh-cn/operations/data-and-backup.md",
    "https://docs.codexloom.ai/zh-cn/operations/data-and-backup/",
  ],
  [
    "/_markdown/en/operations/update-and-platform.md",
    "https://docs.codexloom.ai/en/operations/update-and-platform/",
  ],
  [
    "/_markdown/zh-cn/operations/update-and-platform.md",
    "https://docs.codexloom.ai/zh-cn/operations/update-and-platform/",
  ],
  [
    "/_markdown/en/troubleshooting.md",
    "https://docs.codexloom.ai/en/troubleshooting/",
  ],
  [
    "/_markdown/zh-cn/troubleshooting.md",
    "https://docs.codexloom.ai/zh-cn/troubleshooting/",
  ],
  [
    "/_markdown/en/troubleshooting/agent-and-runtime.md",
    "https://docs.codexloom.ai/en/troubleshooting/agent-and-runtime/",
  ],
  [
    "/_markdown/zh-cn/troubleshooting/agent-and-runtime.md",
    "https://docs.codexloom.ai/zh-cn/troubleshooting/agent-and-runtime/",
  ],
  [
    "/_markdown/en/troubleshooting/external.md",
    "https://docs.codexloom.ai/en/troubleshooting/external/",
  ],
  [
    "/_markdown/zh-cn/troubleshooting/external.md",
    "https://docs.codexloom.ai/zh-cn/troubleshooting/external/",
  ],
  [
    "/_markdown/en/reference/glossary.md",
    "https://docs.codexloom.ai/en/reference/glossary/",
  ],
  [
    "/_markdown/zh-cn/reference/glossary.md",
    "https://docs.codexloom.ai/zh-cn/reference/glossary/",
  ],
  [
    "/_markdown/en/reference/cli.md",
    "https://docs.codexloom.ai/en/reference/cli/",
  ],
  [
    "/_markdown/zh-cn/reference/cli.md",
    "https://docs.codexloom.ai/zh-cn/reference/cli/",
  ],
  [
    "/_markdown/en/reference/current-limitations.md",
    "https://docs.codexloom.ai/en/reference/current-limitations/",
  ],
  [
    "/_markdown/zh-cn/reference/current-limitations.md",
    "https://docs.codexloom.ai/zh-cn/reference/current-limitations/",
  ],
  [
    "/_markdown/en/reference/faq.md",
    "https://docs.codexloom.ai/en/reference/faq/",
  ],
  [
    "/_markdown/zh-cn/reference/faq.md",
    "https://docs.codexloom.ai/zh-cn/reference/faq/",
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
