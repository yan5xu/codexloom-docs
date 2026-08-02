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
  "codexloom@0d835e419388e71e49a44e79bfb8511d26072912";
const externalProductBaseline =
  "codexloom@0d835e419388e71e49a44e79bfb8511d26072912";
const installationProductBaseline =
  "codexloom@0d835e419388e71e49a44e79bfb8511d26072912";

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
      sectionCount: 6,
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
      sectionCount: 8,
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
      sectionCount: 8,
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
      sectionCount: 9,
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
      sectionCount: 9,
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
    "906336f2a0a3db17809afcce5b741a1522dbb238b895c318fc6e53afe2aee1df",
  ],
  [
    "en/getting-started/install-and-run.md",
    "92c10fc494b40448fce05cf70a4155f339e0cfc588f012d7152a299a7b342a95",
  ],
  [
    "en/getting-started/troubleshooting.md",
    "e2be9c6c056f0b0e065ff924ab9b0d7ca5d88e7b085f9abeeaa8a5bb259fe89d",
  ],
  [
    "en/getting-started/what-is-codexloom.md",
    "415f69b0a81717ecf2d928fc0a46feb8a98f5fb39314602113da75d70a193619",
  ],
  [
    "en/getting-started/create-first-agent.md",
    "4da5761f86cdd75aa43d9f5e6103eb6f151fadb94667c6862795b28ce93c7ecf",
  ],
  [
    "en/getting-started/first-real-work.md",
    "a6e62e8c2f809f3388e7fdcb322c8292e7deabff5e53b2108d9df2cecd76ae02",
  ],
  [
    "en/getting-started/continue-and-review.md",
    "0224175eb124ffc15fff069fac568eb38e606aabcce9208905fdbfb5faee5bb3",
  ],
  [
    "en/agents/long-lived-agent.md",
    "c66e29548feb2dfb9fa606693befd7f4933bc8cdf33d2985a905581d11072d10",
  ],
  [
    "en/agents/profile.md",
    "371e4c46a6070b702a7ac0da458c8e2893058f181606a5b07ca1ace9446e8d60",
  ],
  [
    "en/agents/workspace-and-runtime.md",
    "c115b281764411fd7c631d172efba81479055db7538822df53d8c69c9c6c2eea",
  ],
  [
    "en/agents/thread-and-context.md",
    "9d2a86bea09cd81ea493bf12f9807aeada7bec1a5da0748680f71cf65772a813",
  ],
  [
    "en/agents/durable-knowledge.md",
    "f456c4ef17761c2a39b20b37457335a4ada2861e4c6c2881a5e01901b5476718",
  ],
  [
    "en/agents/model-and-provider.md",
    "29f4b0b543238860a653f9aca7a1891683c1e8266f833ad8aca508a7e3f57172",
  ],
  [
    "en/team/add-a-second-agent.md",
    "eaaf9999159ccfb068629ac3b88111b47e9d5ff7e1a021d7bf59a8a3e88e9368",
  ],
  [
    "en/team/organization-and-collaboration.md",
    "cd572a2e3c146db7730dcfcaee58ce0b05f0c27834c4b57b41aaab55ccaa9a8f",
  ],
  [
    "en/team/first-collaboration.md",
    "e8a46bd9d40e09e1e525f242b5b1185f1039095a0a79797c940bdd7780d51a90",
  ],
  [
    "en/team/messages-and-topics.md",
    "4e0cd64115216c4a640f09c5933750f77cfd2edf620cb7f39e65e21e0e80e33b",
  ],
  [
    "en/team/needs-you.md",
    "93b8a34251fe75066701c6b653ab316f8c4a75f482af7403c7c7952294fca6a5",
  ],
  [
    "en/team/owner-role.md",
    "8a37a7af7dc114873a0ab08f507f5e70f1d7e7ed123354f1ff18be12168f31b0",
  ],
  [
    "en/continuous-work/goals.md",
    "79773d258c9940978eba299af8d566c593fd905ba501c29f1aec34ee485a9382",
  ],
  [
    "en/continuous-work/schedules-and-triggers.md",
    "5b5b6f96b66de9e5b1af17a390789a013d63afdacafe415af4b64d468eab9795",
  ],
  [
    "en/continuous-work/control-and-recovery.md",
    "6c3d883857b435416edf431f0ea24990693eeb37191543bfd2b7c04f3afcd0ff",
  ],
  [
    "en/results/files-and-artifacts.md",
    "b3e331eb85be93c070e7f737c9e68fd83ad035509b024460a40040c8717408ce",
  ],
  [
    "en/results/audit-tools-and-results.md",
    "934c4c0d0d1c1ede40ba53ae224a832778008abcddf7677decc257237354479c",
  ],
  [
    "en/observe/overview.md",
    "c4f30dcff549df9731ee16be73e52bfbccfc84a85c7a3113a9edc6cc889fff40",
  ],
  [
    "en/external/when-to-integrate.md",
    "1934f139e97ef52847867543dc74f8b797c9bca339269ac6a3cf9e3a90009a40",
  ],
  [
    "en/external/conversation-model.md",
    "0a23662ea0834efb97c1fc167a0b5853e63683ff6fc8802f0c529d17c9c2cc99",
  ],
  [
    "en/external/feishu.md",
    "b071a4fa2973cf678830694607ebb85d27f18102e9d4abd17d7a6cb6c1fe53a7",
  ],
  [
    "en/external/slack.md",
    "c3cadb1635bf6a86958500e65dc17c3c4282cd3a32f2aa972be39a54b0d4c16f",
  ],
  [
    "en/external/parall.md",
    "7187606bd81ca7e10da49b0c82d7b4c8aa6f497d6379e467f6e51ae7ac6db64d",
  ],
  [
    "en/operations/security-and-remote.md",
    "9f13d5c841e15333a39627c1454a710f236efa5cde8ca8f6369a5dbd72fbcce2",
  ],
  [
    "en/operations/data-and-backup.md",
    "e8285a4265e018f5adf9584579b1325eec3624dfc1c71a0eea7bcd38fc000a6f",
  ],
  [
    "en/operations/update-and-platform.md",
    "fed5d0a928c3cd3d82c5b4249ff02fa88047f745c5b6fcc12e04e8f04d41f4d9",
  ],
  [
    "en/troubleshooting/index.md",
    "b7ccf170a2136f1efe9abbc1dd88445b15a5f9fcb664edf79a5d4b2dd918ecc4",
  ],
  [
    "en/troubleshooting/agent-and-runtime.md",
    "065784a80b3545891c247b2fa2fd50550f7a7ae6edddc185f42db7fed4f18945",
  ],
  [
    "en/troubleshooting/external.md",
    "880151010c7f358a06f89109ae46582bee9fc1c47f6523f2689c940de8a89cef",
  ],
  [
    "en/reference/glossary.md",
    "d276c0bf00d1685ca720efa26e9b830aef26b811db82886e612e88d98b782542",
  ],
  [
    "en/reference/cli.md",
    "acf4f5de5f628b80d6c14c82a5802d25125d6da6f25df9f142099f163cd45146",
  ],
  [
    "en/reference/current-limitations.md",
    "dc43080ed7335478281edefe11bd15b6d597565dd7e3b2e0eb5d9013c6bc28a3",
  ],
  [
    "en/reference/faq.md",
    "4884e25983693a2af2bba6a088d0199d529879826c550309a35432fa0d0727b3",
  ],
  [
    "zh-cn/index.md",
    "eec0411e0e4bed336c0e39397281fb2c983db6468aee47e47a9d0626c8a74d28",
  ],
  [
    "zh-cn/getting-started/install-and-run.md",
    "badce8115a7df9e3885ba27f87f6c5d64e5da470ad082039a0dea206f73655c4",
  ],
  [
    "zh-cn/getting-started/troubleshooting.md",
    "3347057688a2676509168e99234256f9250f801b4574b01eff4d6d5e56c7af9e",
  ],
  [
    "zh-cn/getting-started/what-is-codexloom.md",
    "e275ea7cfe4a72bbd7a0c799f603355b0d0496b5df253197c60ae772b6cbaf54",
  ],
  [
    "zh-cn/getting-started/create-first-agent.md",
    "2f896f7be8ccd87ad30f5b59e24de2f581cffb87c1f7680aeb5a7ec491769deb",
  ],
  [
    "zh-cn/getting-started/first-real-work.md",
    "6c1fc73691de967bb10c34f074ada2a3b7f33f2d5fd0a623e3d332bbd15f34a0",
  ],
  [
    "zh-cn/getting-started/continue-and-review.md",
    "d5a35d4c199e2b906ba6f72529c82dfb2aaafd42fe4ce87a7306e30700c363c4",
  ],
  [
    "zh-cn/agents/long-lived-agent.md",
    "8d764ec48c160af1897c0ea0ecd462c58372ccb8663a4eadd4e7b04e26a687ef",
  ],
  [
    "zh-cn/agents/profile.md",
    "42ce5b982b93b4743603015cc58362969fb749434dfe27f88122563e77918319",
  ],
  [
    "zh-cn/agents/workspace-and-runtime.md",
    "db3d51559720185b024467ee067d63a60ac516f26d56230fc8a29160eeabf099",
  ],
  [
    "zh-cn/agents/thread-and-context.md",
    "613669481c8ed0db2fdedea53c8dfddc6d6bfed834f777ccae00d0db4f8aad1c",
  ],
  [
    "zh-cn/agents/durable-knowledge.md",
    "326205bd566348411dd562a49e3f245e3d77435d87ef935e8a0179c6f17d7a8b",
  ],
  [
    "zh-cn/agents/model-and-provider.md",
    "dfef2ee49c6f512a94d7ba4f7fa797b879586010e0901d4c010291904c8110df",
  ],
  [
    "zh-cn/team/add-a-second-agent.md",
    "7b8e0210c8557821331adc854cbbb32cb87f5dc4e9867dd6322c086e48400488",
  ],
  [
    "zh-cn/team/organization-and-collaboration.md",
    "dfab2bcefd80698d446a1d91de6f49e80f7973717d23b4437a3e73d4ba36636b",
  ],
  [
    "zh-cn/team/first-collaboration.md",
    "bc35d04bcca7b6891650bc8ce9d1caf563111c7f5677578cead64774b629a1c7",
  ],
  [
    "zh-cn/team/messages-and-topics.md",
    "dd59306294f93ab9c1b9f1c37f60eeaf2237ea109b030044212d119f181f47cd",
  ],
  [
    "zh-cn/team/needs-you.md",
    "2507faa41cd4a90e5e745ecc63c0890d0384ebb9e19412ae18dfc9476d4ffe62",
  ],
  [
    "zh-cn/team/owner-role.md",
    "5eab48d87db4d7f79f3470bf377c9ad29d6eb42b44c349fec405a243e907121f",
  ],
  [
    "zh-cn/continuous-work/goals.md",
    "400d331f52629533cd2669cb8b66fb20dab79a0cb2f5c2cbc8f1db400f13b739",
  ],
  [
    "zh-cn/continuous-work/schedules-and-triggers.md",
    "b8dfdee83a5a49c117ea5a1b70e5ee45ca8794a90d8b6a0f2303781196b414e3",
  ],
  [
    "zh-cn/continuous-work/control-and-recovery.md",
    "8ffbdbe754001cfb26263df60c9617c2e80d776aab67fec4fa53350e9488a13b",
  ],
  [
    "zh-cn/results/files-and-artifacts.md",
    "ba006b8727475bc1c99a177d59cdeaf7123292cc0e8c3c3e3d515e951e8e0cb3",
  ],
  [
    "zh-cn/results/audit-tools-and-results.md",
    "25d30fc02aeacc6616035139d10d0ce4df2c6cf11eef438983364c1612b08c95",
  ],
  [
    "zh-cn/observe/overview.md",
    "9352bab52e5d1f4a5c0b48658e6e8469f81a5bd8a9ccac633edafd7d2166f4e6",
  ],
  [
    "zh-cn/external/when-to-integrate.md",
    "51a7ad1a672d5a71d0dbdb119ba26ec9b4f80e7b528c7f9e70275f97885203cd",
  ],
  [
    "zh-cn/external/conversation-model.md",
    "130a33b4fcb3c9b8dae9f319a687db9b9d75236b8c62ff41f863bd40db5a5cd0",
  ],
  [
    "zh-cn/external/feishu.md",
    "bda9b9cb6912dbdf330d6ea737d79fe46708982f000c20ce8071aac2905a40de",
  ],
  [
    "zh-cn/external/slack.md",
    "98ebcb2201992f7ca945dcfc785f762db934107808803e8561562f5608f72089",
  ],
  [
    "zh-cn/external/parall.md",
    "348dce036d67688e040bef99a779fb0924a4a90047f3abf27b9af226cee11a1a",
  ],
  [
    "zh-cn/operations/security-and-remote.md",
    "f757a58c7f3fd5ffd3145e44e5e72f0b99154059cb33111e9966acbc6fe45272",
  ],
  [
    "zh-cn/operations/data-and-backup.md",
    "e4f28e2b383bc8473edeec001a00e944067d6c5b787771a5ff48c40ad6963117",
  ],
  [
    "zh-cn/operations/update-and-platform.md",
    "c52104b544fa74a05fb03e13fac64fa75306b74fcfc0889493b7fe43c97e9a49",
  ],
  [
    "zh-cn/troubleshooting/index.md",
    "a6de04c6f2c6cd7d1020aa4aa09fb8e9efde783795cef04cee5fca81b84f9ee0",
  ],
  [
    "zh-cn/troubleshooting/agent-and-runtime.md",
    "3fa79d08700d4ce6433da8cb15041ce2e59e4942da637c86c71c65a2bb5dbb4e",
  ],
  [
    "zh-cn/troubleshooting/external.md",
    "49172466750cfaa37ee4838890371d104fea433e69a792b02e8ebb49231a65ed",
  ],
  [
    "zh-cn/reference/glossary.md",
    "5a3c6ffb1e3c5b8e10d9f7d14137bc740a40171c3b0e54f5e1d642ef619dd779",
  ],
  [
    "zh-cn/reference/cli.md",
    "40b356d73051e2ea926891e3bf3e56244263d7957c590c906d88ca28ca2babdf",
  ],
  [
    "zh-cn/reference/current-limitations.md",
    "29cc71cc0275a77e71b086dcd7be91d87c28e1a0fa656dc035c86ba2d9136953",
  ],
  [
    "zh-cn/reference/faq.md",
    "7c24129b38ff5f39ee56a959f03a356709101cb167bea64c718e6c5618f44298",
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
    sectionCount !== 38 ||
    codeFenceLines !== 12
  ) {
    errors.push(
      label +
        ": Batch 1 must contain 5 pages, 38 section ids, and 12 code fence lines",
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
    batch2SectionCount !== 44 ||
    batch2CodeFenceLines !== 18
  ) {
    errors.push(
      label +
        ": Batch 2 must contain 6 pages, 44 section ids, and 18 code fence lines",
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
    batch5aSectionCount !== 38 ||
    batch5aCodeFenceLines !== 24
  ) {
    errors.push(
      label +
        ": Batch 5A must contain 5 pages, 38 section ids, and 24 code fence lines",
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
    batch5cSectionCount !== 25 ||
    batch5cCodeFenceLines !== 22
  ) {
    errors.push(
      label +
        ": Batch 5C must contain 3 pages, 25 section ids, and 22 code fence lines",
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
    " paired logical pages, 2 locales; Batch 1 = 5 pages / 38 section ids / 12 code fence lines; Batch 2 = 6 pages / 44 section ids / 18 code fence lines; Batch 3 = 6 pages / 40 section ids / 12 code fence lines; Batch 4 = 6 pages / 41 section ids / 18 code fence lines; Batch 5A = 5 pages / 38 section ids / 24 code fence lines; Batch 5B = 3 pages / 21 section ids / 18 code fence lines; Batch 5C = 3 pages / 25 section ids / 22 code fence lines; Batch 5D = 4 pages / 43 section ids / 34 code fence lines per locale.",
);
