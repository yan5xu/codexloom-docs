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
  "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8";
const externalProductBaseline =
  "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8";
const installationProductBaseline =
  "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8";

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
      sectionCount: 13,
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
      sectionCount: 10,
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
  [
    "agents/long-lived-agent.md",
    {
      pageId: "agents.long-lived-agent",
      navOrder: 8,
      sectionCount: 6,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "start.continue-and-review",
      next: "agents.profile",
      batch2: true,
    },
  ],
  [
    "agents/profile.md",
    {
      pageId: "agents.profile",
      navOrder: 9,
      sectionCount: 8,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.long-lived-agent",
      next: "agents.workspace-and-runtime",
      batch2: true,
    },
  ],
  [
    "agents/workspace-and-runtime.md",
    {
      pageId: "agents.workspace-and-runtime",
      navOrder: 10,
      sectionCount: 8,
      codeFenceLines: 6,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.profile",
      next: "agents.thread-and-context",
      batch2: true,
    },
  ],
  [
    "agents/thread-and-context.md",
    {
      pageId: "agents.thread-and-context",
      navOrder: 11,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.workspace-and-runtime",
      next: "agents.durable-knowledge",
      batch2: true,
    },
  ],
  [
    "agents/durable-knowledge.md",
    {
      pageId: "agents.durable-knowledge",
      navOrder: 12,
      sectionCount: 8,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.thread-and-context",
      next: "agents.model-provider",
      batch2: true,
    },
  ],
  [
    "agents/model-and-provider.md",
    {
      pageId: "agents.model-provider",
      navOrder: 13,
      sectionCount: 9,
      codeFenceLines: 4,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.durable-knowledge",
      next: "team.add-second-agent",
      batch2: true,
    },
  ],
  [
    "team/add-a-second-agent.md",
    {
      pageId: "team.add-second-agent",
      navOrder: 14,
      sectionCount: 6,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.model-provider",
      next: "team.organization-and-collaboration",
      batch3: true,
    },
  ],
  [
    "team/organization-and-collaboration.md",
    {
      pageId: "team.organization-and-collaboration",
      navOrder: 15,
      sectionCount: 6,
      codeFenceLines: 6,
      verifiedAgainst: currentProductBaseline,
      previous: "team.add-second-agent",
      next: "team.first-collaboration",
      batch3: true,
    },
  ],
  [
    "team/first-collaboration.md",
    {
      pageId: "team.first-collaboration",
      navOrder: 16,
      sectionCount: 6,
      codeFenceLines: 4,
      verifiedAgainst: currentProductBaseline,
      previous: "team.organization-and-collaboration",
      next: "team.messages-and-topics",
      batch3: true,
    },
  ],
  [
    "team/messages-and-topics.md",
    {
      pageId: "team.messages-and-topics",
      navOrder: 17,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "team.first-collaboration",
      next: "team.needs-you",
      batch3: true,
    },
  ],
  [
    "team/needs-you.md",
    {
      pageId: "team.needs-you",
      navOrder: 18,
      sectionCount: 9,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "team.messages-and-topics",
      next: "team.owner-role",
      batch3: true,
    },
  ],
  [
    "team/owner-role.md",
    {
      pageId: "team.owner-role",
      navOrder: 19,
      sectionCount: 6,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "team.needs-you",
      next: "continuous-work.goals",
      batch3: true,
    },
  ],
  [
    "continuous-work/goals.md",
    {
      pageId: "continuous-work.goals",
      navGroup: "continuous-work",
      navOrder: 20,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "team.owner-role",
      next: "continuous-work.schedules-and-triggers",
      batch4: true,
    },
  ],
  [
    "continuous-work/schedules-and-triggers.md",
    {
      pageId: "continuous-work.schedules-and-triggers",
      navGroup: "continuous-work",
      navOrder: 21,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "continuous-work.goals",
      next: "continuous-work.control-and-recovery",
      batch4: true,
    },
  ],
  [
    "continuous-work/control-and-recovery.md",
    {
      pageId: "continuous-work.control-and-recovery",
      navGroup: "continuous-work",
      navOrder: 22,
      sectionCount: 7,
      codeFenceLines: 6,
      verifiedAgainst: currentProductBaseline,
      previous: "continuous-work.schedules-and-triggers",
      next: "results.files-and-artifacts",
      batch4: true,
    },
  ],
  [
    "results/files-and-artifacts.md",
    {
      pageId: "results.files-and-artifacts",
      navGroup: "results",
      navOrder: 23,
      sectionCount: 7,
      codeFenceLines: 4,
      verifiedAgainst: currentProductBaseline,
      previous: "continuous-work.control-and-recovery",
      next: "results.audit-work",
      batch4: true,
    },
  ],
  [
    "results/audit-tools-and-results.md",
    {
      pageId: "results.audit-work",
      navGroup: "results",
      navOrder: 24,
      sectionCount: 7,
      codeFenceLines: 4,
      verifiedAgainst: currentProductBaseline,
      previous: "results.files-and-artifacts",
      next: "observe.overview",
      batch4: true,
    },
  ],
  [
    "observe/overview.md",
    {
      pageId: "observe.overview",
      navGroup: "observe",
      navOrder: 25,
      sectionCount: 6,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "results.audit-work",
      next: "external.when-to-integrate",
      batch4: true,
    },
  ],
  [
    "external/when-to-integrate.md",
    {
      pageId: "external.when-to-integrate",
      navGroup: "external",
      navOrder: 26,
      sectionCount: 7,
      codeFenceLines: 0,
      verifiedAgainst: externalProductBaseline,
      previous: "observe.overview",
      next: "external.conversation-model",
      batch5a: true,
    },
  ],
  [
    "external/conversation-model.md",
    {
      pageId: "external.conversation-model",
      navGroup: "external",
      navOrder: 27,
      sectionCount: 9,
      codeFenceLines: 8,
      verifiedAgainst: externalProductBaseline,
      previous: "external.when-to-integrate",
      next: "external.feishu",
      batch5a: true,
    },
  ],
  [
    "external/feishu.md",
    {
      pageId: "external.feishu",
      navGroup: "external",
      navOrder: 28,
      sectionCount: 8,
      codeFenceLines: 4,
      verifiedAgainst: externalProductBaseline,
      previous: "external.conversation-model",
      next: "external.slack",
      batch5a: true,
    },
  ],
  [
    "external/slack.md",
    {
      pageId: "external.slack",
      navGroup: "external",
      navOrder: 29,
      sectionCount: 7,
      codeFenceLines: 4,
      verifiedAgainst: externalProductBaseline,
      previous: "external.feishu",
      next: "external.parall",
      batch5a: true,
    },
  ],
  [
    "external/parall.md",
    {
      pageId: "external.parall",
      navGroup: "external",
      navOrder: 30,
      sectionCount: 8,
      codeFenceLines: 8,
      verifiedAgainst: externalProductBaseline,
      previous: "external.slack",
      next: "operations.security-and-remote",
      batch5a: true,
    },
  ],
  [
    "operations/security-and-remote.md",
    {
      pageId: "operations.security-and-remote",
      navGroup: "operations",
      navOrder: 31,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: externalProductBaseline,
      previous: "external.parall",
      next: "operations.data-and-backup",
      batch5b: true,
    },
  ],
  [
    "operations/data-and-backup.md",
    {
      pageId: "operations.data-and-backup",
      navGroup: "operations",
      navOrder: 32,
      sectionCount: 7,
      codeFenceLines: 10,
      verifiedAgainst: externalProductBaseline,
      previous: "operations.security-and-remote",
      next: "operations.update-and-platform",
      batch5b: true,
    },
  ],
  [
    "operations/update-and-platform.md",
    {
      pageId: "operations.update-and-platform",
      navGroup: "operations",
      navOrder: 33,
      sectionCount: 7,
      codeFenceLines: 6,
      verifiedAgainst: externalProductBaseline,
      previous: "operations.data-and-backup",
      next: "troubleshooting.index",
      batch5b: true,
    },
  ],
  [
    "troubleshooting/index.md",
    {
      pageId: "troubleshooting.index",
      navGroup: "troubleshooting",
      navOrder: 34,
      sectionCount: 7,
      codeFenceLines: 4,
      verifiedAgainst: externalProductBaseline,
      previous: "operations.update-and-platform",
      next: "troubleshooting.agent-runtime",
      batch5c: true,
    },
  ],
  [
    "troubleshooting/agent-and-runtime.md",
    {
      pageId: "troubleshooting.agent-runtime",
      navGroup: "troubleshooting",
      navOrder: 35,
      sectionCount: 10,
      codeFenceLines: 10,
      verifiedAgainst: externalProductBaseline,
      previous: "troubleshooting.index",
      next: "troubleshooting.external",
      batch5c: true,
    },
  ],
  [
    "troubleshooting/external.md",
    {
      pageId: "troubleshooting.external",
      navGroup: "troubleshooting",
      navOrder: 36,
      sectionCount: 10,
      codeFenceLines: 8,
      verifiedAgainst: externalProductBaseline,
      previous: "troubleshooting.agent-runtime",
      next: "reference.glossary",
      batch5c: true,
    },
  ],
  [
    "reference/glossary.md",
    {
      pageId: "reference.glossary",
      navGroup: "reference",
      navOrder: 37,
      sectionCount: 7,
      codeFenceLines: 0,
      verifiedAgainst: externalProductBaseline,
      previous: "troubleshooting.external",
      next: "reference.cli",
      batch5d: true,
    },
  ],
  [
    "reference/cli.md",
    {
      pageId: "reference.cli",
      navGroup: "reference",
      navOrder: 38,
      sectionCount: 11,
      codeFenceLines: 28,
      verifiedAgainst: externalProductBaseline,
      previous: "reference.glossary",
      next: "reference.current-limitations",
      batch5d: true,
    },
  ],
  [
    "reference/current-limitations.md",
    {
      pageId: "reference.current-limitations",
      navGroup: "reference",
      navOrder: 39,
      sectionCount: 10,
      codeFenceLines: 0,
      verifiedAgainst: externalProductBaseline,
      previous: "reference.cli",
      next: "reference.faq",
      batch5d: true,
    },
  ],
  [
    "reference/faq.md",
    {
      pageId: "reference.faq",
      navGroup: "reference",
      navOrder: 40,
      sectionCount: 15,
      codeFenceLines: 6,
      verifiedAgainst: externalProductBaseline,
      previous: "reference.current-limitations",
      next: null,
      batch5d: true,
    },
  ],
]);

const frozenHashes = new Map([
  [
    "en/index.md",
    "ca1784df45b6dbaf2e02942eedb3c17ad684a40382fc62ac777f47d37393853b",
  ],
  [
    "en/getting-started/install-and-run.md",
    "82dd3d76a6e9f9f79da034f2e509a50e605691b62287cd3ccfa8c0e822a2412c",
  ],
  [
    "en/getting-started/troubleshooting.md",
    "ccaf2441ac1703101728bdfcf2eb1e5520e24ad76b21c1fb7072ddde86394e9e",
  ],
  [
    "en/getting-started/what-is-codexloom.md",
    "e42bb8f10b4dcf942a7f1155ab46662134d6fe6c0dbb450869a7eb5c2c09af76",
  ],
  [
    "en/getting-started/create-first-agent.md",
    "da5949429005c7821aa9ded65437f7723ae346adf1960a8e8dd1ff592d221081",
  ],
  [
    "en/getting-started/first-real-work.md",
    "eb1ea5eb5a3c9ff20505d3df331f9e685573f9fe6ebb6bc915f506657dfc4739",
  ],
  [
    "en/getting-started/continue-and-review.md",
    "597d1a282d6caccbb93f7d4f2190965a326ee225054e1eae1e78fbe7d6abfc23",
  ],
  [
    "en/agents/long-lived-agent.md",
    "c62af86ecde35683d7531f8beb637ff4bbb453c289a6a73b97902db7d151fbc8",
  ],
  [
    "en/agents/profile.md",
    "754c9376b4617d1b006495232bf29105c713a5af6eed53238b290d0176d63ab8",
  ],
  [
    "en/agents/workspace-and-runtime.md",
    "859445e88311eb6b1193d9195e26e24ca469c8b26f2cd8efd3bc385014e242b7",
  ],
  [
    "en/agents/thread-and-context.md",
    "cb6a0f1b36f0d579c549299a222804314bed0031fa4e244e6110e94e44127edf",
  ],
  [
    "en/agents/durable-knowledge.md",
    "21419fe210df5a7fa6ef53fa9ac5af098770311af49fcc1bf9cf79975c963117",
  ],
  [
    "en/agents/model-and-provider.md",
    "554d8d8994799543db752bba81115f3c788882d0d12528e3acf0732f206ac26b",
  ],
  [
    "en/team/add-a-second-agent.md",
    "bc71121dd76434bebb13cdcde9c666c6fa450853a31a3d2cef272aa2c48a8e95",
  ],
  [
    "en/team/organization-and-collaboration.md",
    "7395138c963103ea116dd141efc3e15efe22cbfa993fc411f9a4e536bd538dfc",
  ],
  [
    "en/team/first-collaboration.md",
    "dd00893856cc1835d15bffe4f6e141fa8c935f5b40ea33b69fab7ae51ab8c181",
  ],
  [
    "en/team/messages-and-topics.md",
    "1c44dea5297448aa094b5e9e3786c3d52f5275100e02276fd5e507b5cfa2d8df",
  ],
  [
    "en/team/needs-you.md",
    "1c51f37c5f6ad14d581906c2eb48dacab8452b4b9c3eeb8a642a111f950a9f43",
  ],
  [
    "en/team/owner-role.md",
    "4fcb26c309356836b095f5a9222930784d31dc6862a4783a827c079df89beea9",
  ],
  [
    "en/continuous-work/goals.md",
    "3eb6bc2aba80a3a194ec4dd5938660fb35d53a4eb3de9757fc3fb9a63525c2e3",
  ],
  [
    "en/continuous-work/schedules-and-triggers.md",
    "52c247ffaee790be6f7ca624e23a8408e8228e66fd6dc71361fcc849baf0b56d",
  ],
  [
    "en/continuous-work/control-and-recovery.md",
    "29bf921c98795ee07e2de45f395888401be7be54117b51cea2060824aa565b7d",
  ],
  [
    "en/results/files-and-artifacts.md",
    "d59fd555e4b476d2ff79cfc1928afd35bfa8c3cd54d3aded0326313df2b20fc9",
  ],
  [
    "en/results/audit-tools-and-results.md",
    "2807636d95a2d52917ceaaa714ba0ea5e45727259f5f5ebd22d2140580868480",
  ],
  [
    "en/observe/overview.md",
    "45691a53ff100064b4b8e5d1e59b6418142d75048450777a0e414867fc1b81c8",
  ],
  [
    "en/external/when-to-integrate.md",
    "959650ad14661e529cc2931775ea4441dad3665df7fc2a724de4bac148246f86",
  ],
  [
    "en/external/conversation-model.md",
    "9b3ceaa24cc11c1aa1bb77c4aa128600113c6f876ac69259a7a527be309df68a",
  ],
  [
    "en/external/feishu.md",
    "f1c2a990e823062296b50c3124969f0d75ea39c259a17f6449695bfff3f688ca",
  ],
  [
    "en/external/slack.md",
    "6af5227f74d9f6b4bdb0f62b5a576918164b2b2504e64e8820260165b78faa10",
  ],
  [
    "en/external/parall.md",
    "b67c4223042f96d345ea35d6614ca4d3f3b0c50ebc6323c60d59846e5de26074",
  ],
  [
    "en/operations/security-and-remote.md",
    "36c7ea2321d75376f83c80f12eb367c20d05cb5cfb84367acba870dcceb0b4f8",
  ],
  [
    "en/operations/data-and-backup.md",
    "c5dd5ad83a275f368f3fd8a6b195dabc0ca61f3b91a6ffbc1d48a6a5af3aaecc",
  ],
  [
    "en/operations/update-and-platform.md",
    "fe4cf73ce8c90439d3caab7f002f6d41160d9a538f4e5d99b59546386196db48",
  ],
  [
    "en/troubleshooting/index.md",
    "ce0069e994bc49b6ea7563dbd33e1659e473e5b3aa578854ad6b5b29df50c591",
  ],
  [
    "en/troubleshooting/agent-and-runtime.md",
    "ff3dacb836ea407ab0ddfdc53bb0437d27316968e7740038e9fb544005498bb0",
  ],
  [
    "en/troubleshooting/external.md",
    "b4fecc3f1b201f6663e6f3f6f1d6f2a0c06f5b512b69467bf320455a778169a2",
  ],
  [
    "en/reference/glossary.md",
    "53f9ba98c955090a31ac8f88ea1b91a9ecfdc08bd78917b3e3ec18210c72fe51",
  ],
  [
    "en/reference/cli.md",
    "ebb3b6b267b7d398354fddb397a6d007d2052c616692f3d5b0b46c51797dc2c0",
  ],
  [
    "en/reference/current-limitations.md",
    "0ecdaf0ccc02e1e1ebae7b0871094c70fd4b8e81562fa254153e1a37ec8482e9",
  ],
  [
    "en/reference/faq.md",
    "457398895ac265bae6987f71f6ef8ba9f998df30881dcbb805982b85fd30530e",
  ],
  [
    "zh-cn/index.md",
    "411e8b44f37eae64bd5065ba9aa2a94fce9c44ed05bc2fc1904860365a0aea43",
  ],
  [
    "zh-cn/getting-started/install-and-run.md",
    "41558321409d6fd863cb2bb90213893bff994a4c389a2f0ff11269d2bd0d5393",
  ],
  [
    "zh-cn/getting-started/troubleshooting.md",
    "b047cd1e3ddc9d101f9c83c7e093c1abc852213bf7ab79aa87928dd918c362d5",
  ],
  [
    "zh-cn/getting-started/what-is-codexloom.md",
    "36252f1261628b7ce0aacdc53a4862e552b842c19bf021ab18403b70708b475e",
  ],
  [
    "zh-cn/getting-started/create-first-agent.md",
    "dbaf801b5da7cb4d50f52c344a2a4c9482b90e3930fc8c63b0e3322d5f7a78b7",
  ],
  [
    "zh-cn/getting-started/first-real-work.md",
    "874940cfb3b2d996236b5af6d4916b1beaaf0a74c4df1efa501924a34af96200",
  ],
  [
    "zh-cn/getting-started/continue-and-review.md",
    "9ece2bded1bf56a3b0e3dd761b0d8b1711a862e89a2dd043301503522c9432ba",
  ],
  [
    "zh-cn/agents/long-lived-agent.md",
    "dd8f5eab042d6cfd3ebd96b8054734d22b3794dd0f1ca5119e3c89c36ba4b82f",
  ],
  [
    "zh-cn/agents/profile.md",
    "a6a6d8e400b286a4f39d001044f5ad0a6d0a19847e01afaa07bc52f9ba772b9a",
  ],
  [
    "zh-cn/agents/workspace-and-runtime.md",
    "5cbf00a82ea98f3c6ed7c0e1784ce138b747a38d5ea9388e847140bb12537f88",
  ],
  [
    "zh-cn/agents/thread-and-context.md",
    "d1cde4b6245a6067ee29fea1d903da8b1cdb86f48b3cf65f71cfd0dd493ce1b7",
  ],
  [
    "zh-cn/agents/durable-knowledge.md",
    "245d7d9ef1fe5e0cd374732ac193031f5458ebce309d099b599397eeac1c636b",
  ],
  [
    "zh-cn/agents/model-and-provider.md",
    "223eb8704c19a8d62607ad43c604cfc740e18f954964619a04c11ab14bcf54e2",
  ],
  [
    "zh-cn/team/add-a-second-agent.md",
    "91ae557ea3093c75de992b1ee4479258173605b25d07b9dbd45b4da9dcd00957",
  ],
  [
    "zh-cn/team/organization-and-collaboration.md",
    "535240cc1f736e39d148ecf24253fcf4e045454fbcdc8d8a2df39abe75a345f6",
  ],
  [
    "zh-cn/team/first-collaboration.md",
    "f8204c2df9a9912db372afc27def3c5b26b2a5b4007519ca041e2936ca12a283",
  ],
  [
    "zh-cn/team/messages-and-topics.md",
    "cd4eb0e4f56473f6047672e059801ce53653dffebc18e4d90ad3853348f3d843",
  ],
  [
    "zh-cn/team/needs-you.md",
    "1745c49913c022b45fce11c646953843a25708dd8c7859cb94143ad40c4069df",
  ],
  [
    "zh-cn/team/owner-role.md",
    "bd77671f73a06b5cfe7dbcd9cb3e65ef5f6827ef23920c88f4f57e85ceb7b6b5",
  ],
  [
    "zh-cn/continuous-work/goals.md",
    "68c8c6fa593e22b44410caec54fecd3bae104b3c6b5c17292f5f279246251c2a",
  ],
  [
    "zh-cn/continuous-work/schedules-and-triggers.md",
    "c78e701e4e998c6ec9d0e946cb2bec665eaed623e48b7f4e35e0932698e7788f",
  ],
  [
    "zh-cn/continuous-work/control-and-recovery.md",
    "eaeb6d456e8732ce080fb848a1223ba0c81035c1283b25d0ff8d7e5c7f74337e",
  ],
  [
    "zh-cn/results/files-and-artifacts.md",
    "039b737ce3aabeca9bc188918cf7de1c88146c39200e31528ba6a1ea03e78a8b",
  ],
  [
    "zh-cn/results/audit-tools-and-results.md",
    "14c28bf47c8ea7d0129066aca958a64ad7d9a2db405c97d2818d2b4baabe8af3",
  ],
  [
    "zh-cn/observe/overview.md",
    "aec8d9568d193c3a7e3d69c87a20fbec1bfbf6956aca623e041d1ebb800ed173",
  ],
  [
    "zh-cn/external/when-to-integrate.md",
    "93479864a587e5bff093143f02223e19890475668636a9dfdac53b1fb13d6af4",
  ],
  [
    "zh-cn/external/conversation-model.md",
    "6b72c3a4ce3e4c90550c26fa4fa24896b7fca4920ea6ac67d5386a5c30ef8792",
  ],
  [
    "zh-cn/external/feishu.md",
    "9dc4e07d1cb37f8acbfdc7e7d575def8f24cbe02e5e1a141c80c2eb180b2e405",
  ],
  [
    "zh-cn/external/slack.md",
    "660ad7256729215a682e77a34d7e82c4b10f16748e7e78b7b11de251b1a122b3",
  ],
  [
    "zh-cn/external/parall.md",
    "8f8ea9f59ff4897588137dc7f4de8a428e04989fdc45295f63e65af6e2c566c8",
  ],
  [
    "zh-cn/operations/security-and-remote.md",
    "d9cbdf73a576d08d272effb105164757cf9e1331a69574f4bd2783f7fff37220",
  ],
  [
    "zh-cn/operations/data-and-backup.md",
    "b112818e210f5c8d04224c67ceeef0f42725316bf47e2aef71878ea00642932f",
  ],
  [
    "zh-cn/operations/update-and-platform.md",
    "9cf97cffb734aeba454d8870537bc363e32e8a6d5f08b20be430adc2d4b50e76",
  ],
  [
    "zh-cn/troubleshooting/index.md",
    "7d7813c54bcb63ef333f3761e8e76764166daf02919d411b6b64b1e9e2b38c37",
  ],
  [
    "zh-cn/troubleshooting/agent-and-runtime.md",
    "a2ccfeeb20f2a96501be08e0cd2ad1fc956c699f4ab0ae0b52823c8e9beabb75",
  ],
  [
    "zh-cn/troubleshooting/external.md",
    "15bd42fb0c36ba95e3ab40eb29ef80d2925eafd1738c0beb918235ec9deac867",
  ],
  [
    "zh-cn/reference/glossary.md",
    "0feb179353dfbfb8ee33a971c58def6a4c82f706d13a905c954037e49f15be42",
  ],
  [
    "zh-cn/reference/cli.md",
    "9d9aa3d7025fa00cb97db440ccd869dc9f246725c9fdcfeb1440012acb302847",
  ],
  [
    "zh-cn/reference/current-limitations.md",
    "8ed0fd476963b04d725731aba3677fd38df288f209b2bdf75e00b4b03464f065",
  ],
  [
    "zh-cn/reference/faq.md",
    "70386ba6b2f2023a0b68e37b77aab8bbe402e3c9d89de81a17e464fd8bbe372b",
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
      errors.push(file + ": not listed in the frozen forty-page baseline");
    } else {
      if (actualHash !== expectedHash) {
        errors.push(
          file + ": SHA-256 differs from frozen baseline (" + actualHash + ")",
        );
      }
      if (frontmatter.page_id !== expectedPage.pageId) {
        errors.push(file + ": page_id differs from frozen page map");
      }
      const expectedNavGroup =
        expectedPage.navGroup ??
        (expectedPage.batch3
          ? "team"
          : expectedPage.batch2
            ? "agents"
            : "getting-started");
      if (frontmatter.nav_group !== expectedNavGroup) {
        errors.push(file + ": nav_group must be " + expectedNavGroup);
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
    sectionCount !== 39 ||
    codeFenceLines !== 12
  ) {
    errors.push(
      label +
        ": Batch 1 must contain 5 pages, 39 section ids, and 12 code fence lines",
    );
  }

  const batch2Pages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch2,
  );
  const batch2SectionCount = batch2Pages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch2CodeFenceLines = batch2Pages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch2Pages.length !== 6 ||
    batch2SectionCount !== 46 ||
    batch2CodeFenceLines !== 18
  ) {
    errors.push(
      label +
        ": Batch 2 must contain 6 pages, 46 section ids, and 18 code fence lines",
    );
  }

  const batch3Pages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch3,
  );
  const batch3SectionCount = batch3Pages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch3CodeFenceLines = batch3Pages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch3Pages.length !== 6 ||
    batch3SectionCount !== 40 ||
    batch3CodeFenceLines !== 12
  ) {
    errors.push(
      label +
        ": Batch 3 must contain 6 pages, 40 section ids, and 12 code fence lines",
    );
  }

  const batch4Pages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch4,
  );
  const batch4SectionCount = batch4Pages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch4CodeFenceLines = batch4Pages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch4Pages.length !== 6 ||
    batch4SectionCount !== 41 ||
    batch4CodeFenceLines !== 18
  ) {
    errors.push(
      label +
        ": Batch 4 must contain 6 pages, 41 section ids, and 18 code fence lines",
    );
  }

  const batch5aPages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch5a,
  );
  const batch5aSectionCount = batch5aPages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch5aCodeFenceLines = batch5aPages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch5aPages.length !== 5 ||
    batch5aSectionCount !== 39 ||
    batch5aCodeFenceLines !== 24
  ) {
    errors.push(
      label +
        ": Batch 5A must contain 5 pages, 39 section ids, and 24 code fence lines",
    );
  }

  const batch5bPages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch5b,
  );
  const batch5bSectionCount = batch5bPages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch5bCodeFenceLines = batch5bPages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch5bPages.length !== 3 ||
    batch5bSectionCount !== 21 ||
    batch5bCodeFenceLines !== 18
  ) {
    errors.push(
      label +
        ": Batch 5B must contain 3 pages, 21 section ids, and 18 code fence lines",
    );
  }

  const batch5cPages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch5c,
  );
  const batch5cSectionCount = batch5cPages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch5cCodeFenceLines = batch5cPages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch5cPages.length !== 3 ||
    batch5cSectionCount !== 27 ||
    batch5cCodeFenceLines !== 22
  ) {
    errors.push(
      label +
        ": Batch 5C must contain 3 pages, 27 section ids, and 22 code fence lines",
    );
  }

  const batch5dPages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch5d,
  );
  const batch5dSectionCount = batch5dPages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch5dCodeFenceLines = batch5dPages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch5dPages.length !== 4 ||
    batch5dSectionCount !== 43 ||
    batch5dCodeFenceLines !== 34
  ) {
    errors.push(
      label +
        ": Batch 5D must contain 4 pages, 43 section ids, and 34 code fence lines",
    );
  }
}

if (
  allPaths.size !== expectedPages.size ||
  frozenHashes.size !== expectedPages.size * locales.length
) {
  errors.push("frozen combined baseline must contain 40 paired pages");
}

if (errors.length > 0) {
  console.error(errors.map((error) => "- " + error).join("\n"));
  process.exit(1);
}

console.log(
  "Docs content contract OK: " +
    allPaths.size +
    " paired logical pages, 2 locales; Batch 1 = 5 pages / 39 section ids / 12 code fence lines; Batch 2 = 6 pages / 46 section ids / 18 code fence lines; Batch 3 = 6 pages / 40 section ids / 12 code fence lines; Batch 4 = 6 pages / 41 section ids / 18 code fence lines; Batch 5A = 5 pages / 39 section ids / 24 code fence lines; Batch 5B = 3 pages / 21 section ids / 18 code fence lines; Batch 5C = 3 pages / 27 section ids / 22 code fence lines; Batch 5D = 4 pages / 43 section ids / 34 code fence lines per locale.",
);
